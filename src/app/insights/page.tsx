import { MountainHeading, Ridgeline, Road } from "@/components/Landscape";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "@/components/SiteLink";
import { googleTools } from "@/lib/site-links";
import { ArrowRight } from "lucide-react";
import ArticleFinder from "./ArticleFinder";
import { ReviewInvite } from "@/components/ServiceSections";
import { getAllPosts } from "@/lib/wordpress";
import PageSchema from "@/components/PageSchema";
import { origin, organization } from "@/lib/site-identity";
import type { Metadata } from "next";

const description = "Check your Google Business Profile, compare reviews and make a review QR code for free. Read practical guides to missed calls, service websites and estimates.";

export const metadata: Metadata = {
  title: "Free Marketing Tools & Guides for Service Businesses",
  description,
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Free Marketing Tools & Guides for Service Businesses",
    description: "Practical marketing insights and conversion advice for trade contractors and owner-operators.",
    url: "https://truepath406.com/insights",
    type: "website",
    images: [{ url: "/images/decision-partner-final.jpg", width: 1024, height: 768, alt: "True Path Digital marketing insights for service businesses" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Marketing Tools & Guides for Service Businesses | True Path Digital",
    description: "Practical marketing insights and conversion advice for trade contractors.",
    images: ["/images/decision-partner-final.jpg"],
  },
};

function cleanExcerpt(htmlExcerpt: string): string {
  if (!htmlExcerpt) return "";
  return htmlExcerpt
    .replace(/<[^>]+>/g, "")
    .replace(/&hellip;/g, "...")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/Continue reading.*/g, "")
    .trim();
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

export default async function InsightsPage() {
  const posts = await getAllPosts();

  const blog = {
    "@type": "Blog",
    "@id": origin + "/insights#blog",
    name: "True Path Digital Articles & Tools",
    url: origin + "/insights",
    description,
    publisher: { "@id": organization["@id"] },
    blogPost: posts.map(({ slug }) => ({ "@id": origin + "/insights/" + slug + "#article" })),
  };

  return (
    <>
      <PageSchema path="/insights" name={blog.name} description={description} type="CollectionPage" entity={blog} />
      <div className="noise-overlay" />
      <Header overHero />
      <main className="montana">
        <MountainHeading label="Articles & tools" title={<>From the first search <em>to the booked job.</em></>}>
          <p>Practical guides for service business owners on getting found, answering leads, and following up on estimates.</p>
          <Link href="/checkup" className="group mt-5 inline-flex min-h-11 items-center gap-3 text-base font-medium text-primary underline underline-offset-4">
            Take the free marketing checkup
            <ArrowRight size={16} aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
          </Link>
        </MountainHeading>
        <section id="tools" aria-labelledby="tools-heading" className="stretch paper scroll-mt-24 py-12">
          <h2 id="tools-heading" className="font-serif text-4xl tracking-tight">Free tools for Google Maps and reviews</h2>
          <ul className="mt-7 grid gap-7 md:grid-cols-3">
            {googleTools.map(({ href, label, task }) => (
              <li key={href} className="border-t border-muted-border pt-4">
                <Link href={href} className="inline-flex items-center gap-2 min-h-11 text-primary font-medium underline underline-offset-4">
                  {label} <ArrowRight size={16} aria-hidden className="shrink-0" />
                </Link>
                <p className="mt-2 text-muted-text leading-relaxed">{task}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="stretch paper mist pt-10" aria-label="Article library">
          <Road bend="river" />
          {posts.length ? (
            <ArticleFinder articles={posts.map(post => ({
              title: post.title,
              slug: post.slug,
              date: formatDate(post.date),
              excerpt: cleanExcerpt(post.excerpt),
              image: post.featuredImage?.node?.sourceUrl || undefined,
              alt: post.featuredImage?.node?.altText || undefined,
            }))} />
          ) : <p className="text-muted-text">No articles published yet.</p>}
          <Ridgeline horizon="dusk" />
        </section>
        <ReviewInvite title="Want a second opinion on your marketing?" action="Request a 15-minute call">
          Bring a missed call, an open estimate or a report you’re trying to make sense of. I’ll email you to set up a time.
        </ReviewInvite>
      </main>
      <Footer compact />
    </>
  );
}
