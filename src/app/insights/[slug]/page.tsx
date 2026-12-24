import { articleIllustration, articleImageSizes, publicArticleImage } from "@/lib/article-image";
import { articleNextStep } from "@/lib/inquiry-topics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { ReviewInvite } from "@/components/ServiceSections";
import { MountainSky, RangeLabel, Ridgeline, Road } from "@/components/Landscape";
import Link from "@/components/SiteLink";
import { profileAuditLink, qrLink, reviewLink } from "@/lib/site-links";
import Image from "next/image";
import { getPostBySlug, getAllPosts, getPostSeoTitle } from "@/lib/wordpress";
import { articleInvitation, sanitizeWordPressHtml } from "@/lib/wordpress-content";
import { guideLabels, relatedArticles } from "@/lib/related-articles";
import PageSchema from "@/components/PageSchema";
import { founder, organization, origin } from "@/lib/site-identity";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

const DEFAULT_META_DESCRIPTION =
  "Read this field note from True Path Digital.";

const searchTitleBySlug: Record<string, string> = {
  "businesses-in-chatgpt-for-service-businesses":
    "ChatGPT Business Hub: How to Claim Your Business",
  "service-business-website":
    "Service Business Websites: Make the Next Step Obvious",
  "the-leak-every-home-service-business-should-measure":
    "Missed Calls Are Lost Jobs for Home Service Businesses",
  "marketing-attention-is-the-scarce-resource-and-that-changes-everything":
    "Marketing Attention Is the Scarce Resource",
  "marketing-tactics-business-owners-can-safely-ignore-in-2026":
    "5 Marketing Tactics to Stop Using in 2026",
  "ai-search-visibility-why-local-businesses-are-disappearing":
    "Why AI Search Ignores Local Businesses It Can’t Trust",
  "the-digital-inversion-why-your-business-is-vanishing-from-ai-search":
    "Why Your Business Is Vanishing From AI Search",
};

function createMetaDescription(excerpt?: string | null): string {
  const plainText = excerpt
    ? excerpt
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&#8217;|&rsquo;/gi, "’")
        .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/gi, '"')
        .replace(/Continue reading[\s\S]*/gi, "")
        .replace(/\s+/g, " ")
        .trim()
    : DEFAULT_META_DESCRIPTION;

  if (plainText.length <= 155) return plainText;

  const shortened = plainText.slice(0, 152);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 110 ? lastSpace : 152).trim()}…`;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const seoTitle = post.searchTitle || await getPostSeoTitle(post.slug);
  const cleanDescription = createMetaDescription(post.excerpt);

  const imageUrl = publicArticleImage(post.featuredImage?.node?.sourceUrl);

  return {
    title: {
      absolute: seoTitle || searchTitleBySlug[post.slug] || post.title,
    },
    description: cleanDescription,
    authors: [{ name: "Trevor Riggs", url: "https://truepath406.com/#credibility" }],
    alternates: {
      canonical: `/insights/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: cleanDescription,
      type: "article",
      url: `https://truepath406.com/insights/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.modified || post.date,
      authors: [founder.url],
      images: [{ url: imageUrl, alt: post.featuredImage?.node?.altText || post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: cleanDescription,
      images: [imageUrl],
    }
  };
}

function formatDate(dateString: string): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

interface ParsedFaq {
  question: string;
  answer: string;
}

function parseFaqs(rawFaqs: string | null | undefined): ParsedFaq[] {
  if (!rawFaqs) return [];

  const faqs: ParsedFaq[] = [];
  // Split on "Q:" to get individual Q&A blocks
  const blocks = rawFaqs.split(/\nQ:\s*/);

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    // Each block is: "question text\nA: answer text"
    // Handle the first block which may start with "Q:" already stripped
    const content = trimmed.startsWith("Q:") ? trimmed.slice(2).trim() : trimmed;
    const parts = content.split(/\nA:\s*/);

    if (parts.length >= 2) {
      const question = parts[0].replace(/\r/g, "").trim();
      const answer = parts.slice(1).join("\nA: ").replace(/\r/g, "").trim();
      if (question && answer) {
        faqs.push({ question, answer });
      }
    }
  }

  return faqs;
}

export default async function SingleInsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const cleanDescription = createMetaDescription(post.excerpt);

  const imageUrl = post.featuredImage?.node?.sourceUrl;

  // Extract AI Overviews ACF data
  const aiData = post.aiOverviews?.ai_overviews;
  const quickAnswer = aiData?.ai_quick_answer?.trim();
  const faqs = parseFaqs(aiData?.ai_faqs);
  const takeaways = aiData?.ai_takeaways
    ? aiData.ai_takeaways
        .split(/\r?\n/)
        .map((line) => line.replace(/^-\s*/, "").trim())
        .filter(Boolean)
    : [];

  const words = (post.content || "").replace(/<[^>]*>/g, " ").trim().split(/\s+/).length;
  const articleHtml = sanitizeWordPressHtml(post.content || "", post.slug, post.title, articleIllustration);
  const nextStep = articleNextStep(post.slug);
  const suggestions = relatedArticles[post.slug] ?? [];
  const nextReads = suggestions.filter(
    (slug) => slug !== post.slug && !articleHtml.includes(`href="/insights/${slug}"`),
  );
  const minutes = Math.max(1, Math.round(words / 220));
  const path = "/insights/" + post.slug;
  const url = origin + path;
  const image = publicArticleImage(imageUrl);
  const selectors = [
    ...(quickAnswer ? ["[data-ai-speakable='quick-answer']"] : []),
    ...(takeaways.length ? ["[data-ai-speakable='takeaways']"] : []),
  ];
  const article = {
    "@type": "BlogPosting",
    "@id": url + "#article",
    headline: post.title,
    description: cleanDescription,
    url,
    inLanguage: "en-US",
    datePublished: post.date,
    dateModified: post.modified || post.date,
    mainEntityOfPage: { "@id": url + "#webpage" },
    isPartOf: { "@type": "Blog", "@id": origin + "/insights#blog", url: origin + "/insights" },
    author: { "@id": founder["@id"] },
    publisher: { "@id": organization["@id"] },
    image: [image],
    abstract: quickAnswer || takeaways.join(" ") || undefined,
    speakable: selectors.length ? {
      "@type": "SpeakableSpecification",
      cssSelector: selectors,
    } : undefined,
  };

  return (
    <>
      <PageSchema path={path} name={post.title} description={cleanDescription} entity={article}
        image={image} modified={article.dateModified} parent={{ href: "/insights", name: "Articles" }}
        questions={faqs.map(({ question, answer }) => ({ name: question, acceptedAnswer: { text: answer } }))} />
      <div className="noise-overlay" style={{ width: "100%" }} />
      <Header overHero />
      <main className="montana" data-ai-content="article" data-ai-slug={post.slug}>
        <section className="stretch twilight pt-30 md:pt-40">
          {!imageUrl && <MountainSky />}
          <Road bend="pass" />
          <div className={imageUrl ? "grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-[var(--column-gap)]" : "max-w-3xl"}>
            <div className="min-w-0">
              <RangeLabel>
                <Link href="/insights" className="group inline-flex items-center gap-2 hover:text-primary">
                  <ArrowLeft aria-hidden="true" size={16} className="motion-safe:transition-transform group-hover:-translate-x-1" />
                  All articles
                </Link>
              </RangeLabel>
              <h1 className={`font-serif leading-[1.08] font-medium tracking-tight text-balance [overflow-wrap:anywhere] ${post.title.length > 74 ? "text-[clamp(2.1rem,3.6vw,3.75rem)]" : "text-[clamp(2.35rem,4.3vw,4.4rem)]"}`}>
                {post.title}
              </h1>
              <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-text">
                <a href="#author-bio" rel="author" className="font-medium text-primary hover:underline underline-offset-4">Trevor Riggs</a>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.modified && post.modified.slice(0, 10) > post.date.slice(0, 10) && (
                  <time dateTime={post.modified}>Updated {formatDate(post.modified)}</time>
                )}
                <span>{minutes} min read</span>
              </p>
            </div>
            {imageUrl && (
              <div className="relative aspect-video overflow-hidden bg-surface shadow-2xl">
                <Image
                  src={imageUrl}
                  alt={post.featuredImage?.node?.altText || post.title}
                  fill
                  sizes={articleImageSizes}
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <Ridgeline horizon="mist" />
        </section>
        <section className="paper mist stretch pt-12 md:pt-16">
          <Road bend="valley" />
          <article className="mx-auto w-full max-w-3xl">
            {quickAnswer && (
              <div className="mb-10 border-b border-muted-border pb-9" data-ai-speakable="quick-answer">
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-3 flex items-center gap-2">
                  Quick Answer
                </h2>
                <div className="font-serif text-[clamp(1.45rem,2vw,1.875rem)] leading-snug tracking-tight text-pretty space-y-4">
                  {quickAnswer.split(/\r?\n\r?\n/).map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Key Takeaways */}
            {takeaways.length > 0 && (
              <div className="mb-12 border-l-2 border-primary pl-6 md:pl-8" data-ai-speakable="takeaways">
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4 flex items-center gap-2">
                  Key Takeaways
                </h2>
                <ul className="space-y-3">
                  {takeaways.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-foreground leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div 
              className="article-content text-foreground text-[1.075rem] md:text-lg leading-[1.8] space-y-6"
              data-ai-main-content="true"
              dangerouslySetInnerHTML={{ __html: articleHtml }}
            />

            {post.slug === "google-profile-is-killing-your-local-visibility" && (
              <p className="mt-8 border-l-2 border-primary pl-5 text-lg leading-relaxed">
                <Link href={profileAuditLink.href} className="text-primary underline underline-offset-4">Check your Google Business Profile</Link> for the service you want customers to find. Run a business in Missoula? <Link href="/missoula" className="text-primary underline underline-offset-4">See how I work with local owners</Link> to compare what shows up on Google with what actually gets booked.
              </p>
            )}
            {post.slug === "reviews-feel-awkward-when-theres-no-process" && (
              <p className="mt-8 border-l-2 border-primary pl-5 text-lg leading-relaxed">
                Ready to send that first request? <Link href={qrLink.href} className="text-primary underline underline-offset-4">Create a Google review link and QR code</Link> for your next invoice. Then <Link href={reviewLink.href} className="text-primary underline underline-offset-4">compare your recent reviews with local competitors</Link>.
              </p>
            )}
            {post.slug === "local-service-business-google-visibility" && (
              <p className="mt-8 border-l-2 border-primary pl-5 text-lg leading-relaxed">
                How recent are your reviews? <Link href={reviewLink.href} className="text-primary underline underline-offset-4">Compare Google reviews with local competitors</Link> and see which jobs your customers mention. Free, no email required.
              </p>
            )}
            {/* FAQ Section */}
            {faqs.length > 0 && (
              <section className="mt-14 pt-10 border-t border-muted-border">
                <h2 className="font-serif text-3xl font-medium text-foreground mb-8 tracking-tight">
                  Common questions
                </h2>
                <div className="border-t border-muted-border">
                  {faqs.map((faq, i) => (
                    <details key={i} className="group border-b border-muted-border py-5">
                      <summary className="cursor-pointer text-lg font-medium marker:text-primary group-open:text-primary">{faq.question}</summary>
                      <p className="mt-3 leading-relaxed text-muted-text">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {nextReads.length > 0 && (
              <nav aria-labelledby="related-reading" className="mt-12 border-t border-muted-border pt-8">
                <h2 id="related-reading" className="font-serif text-3xl font-medium tracking-tight mb-3">
                  Related reading
                </h2>
                <ul className="divide-y divide-muted-border">
                  {nextReads.map((slug) => (
                    <li key={slug}>
                      <Link href={`/insights/${slug}`} className="group flex items-center justify-between gap-6 py-4 font-medium text-primary hover:underline underline-offset-4">
                        {guideLabels[slug]}
                        <ArrowRight aria-hidden="true" className="size-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Author Bio */}
            <section
              id="author-bio"
              aria-labelledby="author-bio-heading"
              className="mt-12 scroll-mt-24 border-t border-muted-border pt-8"
            >
              <div className="flex flex-col sm:flex-row items-start gap-5 md:gap-8">
                <Image
                  src="/images/trevor-riggs-author.webp"
                  alt="Trevor Riggs, founder of True Path Digital"
                  width={96}
                  height={96}
                  sizes="96px"
                  className="h-20 w-20 md:h-24 md:w-24 shrink-0 rounded-full object-cover ring-1 ring-muted-border"
                />
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
                    About the author
                  </p>
                  <h2
                    id="author-bio-heading"
                    className="font-serif text-2xl font-medium text-foreground"
                  >
                    Trevor Riggs
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-muted-text">
                    Trevor runs True Path Digital in Lolo, Montana. He helps service business owners figure out why calls and estimates aren’t turning into booked work.
                    {" "}<Link href="/#credibility" className="text-primary underline underline-offset-4">See how Trevor works</Link>
                  </p>
                </div>
              </div>
            </section>

          </article>
          <Ridgeline horizon="dusk" />
        </section>
        <ReviewInvite
          title={articleInvitation(post.slug)}
          action="Request a 15-Minute Call"
          showByline={false}
          secondary={<Button href={nextStep.href} variant="secondary">{nextStep.name}</Button>}
        >
          Tell me what you’ve tried. I’ll email you to set up a 15-minute call, and we’ll work through one example together.
        </ReviewInvite>
      </main>
      <Footer compact />
    </>
  );
}
