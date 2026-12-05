import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import DrawerButton from "@/components/DrawerButton";
import Link from "next/link";
import Image from "next/image";
import { getPostBySlug, getAllPosts, getPostSeoTitle } from "@/lib/wordpress";
import { sanitizeWordPressHtml } from "@/lib/wordpress-content";
import { serializeJsonLd } from "@/lib/json-ld";
import { ArrowLeft, Calendar, Zap } from "lucide-react";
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

  const seoTitle = await getPostSeoTitle(post.slug);
  const cleanDescription = createMetaDescription(post.excerpt);

  const imageUrl = post.featuredImage?.node?.sourceUrl;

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
      authors: ["Trevor Riggs"],
      ...(imageUrl ? { images: [{ url: imageUrl, width: 1200, height: 630, alt: post.title }] } : {})
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: cleanDescription,
      ...(imageUrl ? { images: [imageUrl] } : {})
    }
  };
}

function formatDate(dateString: string): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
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
  const quickAnswer = aiData?.ai_quick_answer;
  const faqs = parseFaqs(aiData?.ai_faqs);
  const takeaways = aiData?.ai_takeaways
    ? aiData.ai_takeaways
        .split(/\r?\n/)
        .map((line) => line.replace(/^-\s*/, "").trim())
        .filter(Boolean)
    : [];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `https://truepath406.com/insights/${post.slug}#article`,
    headline: post.title,
    description: cleanDescription,
    url: `https://truepath406.com/insights/${post.slug}`,
    inLanguage: "en-US",
    datePublished: post.date,
    dateModified: post.modified || post.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://truepath406.com/insights/${post.slug}`,
      url: `https://truepath406.com/insights/${post.slug}`,
    },
    isPartOf: {
      "@id": "https://truepath406.com/insights#blog",
    },
    author: {
      "@id": "https://truepath406.com/#trevor-riggs",
    },
    publisher: {
      "@id": "https://truepath406.com/#business",
    },
    ...(imageUrl ? { image: [imageUrl] } : {}),
    ...(takeaways.length > 0 ? { abstract: takeaways.join(". ") + "." } : {}),
    ...(quickAnswer ? {
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["[data-ai-speakable='quick-answer']", "[data-ai-speakable='takeaways']"],
      },
    } : {}),
  };

  // BreadcrumbList structured data
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://truepath406.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Insights",
        "item": "https://truepath406.com/insights"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://truepath406.com/insights/${post.slug}`
      }
    ]
  };

  // FAQPage structured data for SEO
  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
      )}
      <div className="noise-overlay" style={{ width: "100%" }} />
      <Header />
      <main className="flex-1 w-full overflow-hidden pt-32 relative z-10" data-ai-content="article" data-ai-slug={post.slug}>
        
        {/* Article Header */}
        <section className="px-6 py-12 md:px-12 md:py-16 border-b border-muted-border bg-background">
          <div className="mx-auto w-full max-w-4xl">
            <Link 
              href="/insights" 
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:opacity-80 transition-opacity mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Insights
            </Link>
            
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-text uppercase tracking-widest font-medium mb-6">
              <Calendar className="w-4 h-4 text-primary" />
              <span>Published {formatDate(post.date)}</span>
              <span aria-hidden="true" className="text-muted-border">/</span>
              <span>
                By{" "}
                <Link
                  href="/#credibility"
                  rel="author"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Trevor Riggs
                </Link>
                {" "}· Founder
              </span>
            </div>

            <h1 className="font-serif font-medium text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.1] tracking-tight text-foreground">
              {post.title}
            </h1>
          </div>
        </section>

        {/* Article Body */}
        <section className="px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto w-full max-w-3xl">
            
            {post.featuredImage?.node?.sourceUrl && (
              <div className="mb-12 relative aspect-video overflow-hidden border border-muted-border bg-surface-alt">
                <Image 
                  src={post.featuredImage.node.sourceUrl} 
                  alt={post.featuredImage.node.altText || post.title}
                  title={post.featuredImage.node.altText || post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Quick Answer Card */}
            {quickAnswer && (
              <div className="mb-12 border border-muted-border bg-surface-alt p-6 md:p-8" data-ai-speakable="quick-answer">
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Quick Answer
                </h2>
                <div className="text-lg text-foreground font-medium leading-relaxed space-y-4">
                  {quickAnswer.split(/\r?\n\r?\n/).map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Key Takeaways */}
            {takeaways.length > 0 && (
              <div className="mb-12 border-l-4 border-primary bg-surface-alt p-6 md:p-8" data-ai-speakable="takeaways">
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.855z"/></svg>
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
              className="article-content text-foreground text-lg leading-relaxed space-y-6"
              data-ai-main-content="true"
              dangerouslySetInnerHTML={{
                __html: sanitizeWordPressHtml(
                  post.content || "",
                  post.slug,
                  post.title,
                ),
              }}
            />

            {/* FAQ Section */}
            {faqs.length > 0 && (
              <section className="mt-20 pt-16 border-t border-muted-border">
                <h2 className="font-serif text-3xl font-medium text-foreground mb-8 tracking-tight">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  {faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="border border-muted-border bg-surface-alt p-6 md:p-8"
                    >
                      <h3 className="text-xl font-semibold text-foreground mb-3">
                        {faq.question}
                      </h3>
                      <p className="text-lg text-muted-text leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Author Bio */}
            <section
              aria-labelledby="author-bio-heading"
              className="mt-20 border-y border-muted-border py-10"
            >
              <div className="flex items-start gap-6 md:gap-8">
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
                    Trevor is the founder of True Path Digital. He helps
                    owner-operated service businesses find the gaps between
                    visibility, customer trust, lead response, and booked work.
                  </p>
                </div>
              </div>
            </section>

            {/* End of Article Conversion Box */}
            <div className="mt-20 border-2 border-primary/30 bg-surface-alt p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
              
              <div className="text-xs font-medium uppercase tracking-widest text-primary mb-3">
                Get Help With Your Marketing
              </div>
              
              <h3 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-4 leading-tight">
                Tired of losing jobs to missed calls and cold estimates?
              </h3>
              
              <p className="text-muted-text text-base leading-relaxed mb-8 max-w-xl">
                Request a short call to talk through what’s happening in your business, or see what’s included in the Under the Hood Audit.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <DrawerButton variant="primary">Request a 15-Minute Call</DrawerButton>
                <Button href="/#audit" variant="secondary">See What the $750 Audit Covers</Button>
              </div>
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
