import { origin, organization } from "@/lib/site-identity";
import { auditServiceSchema } from "@/lib/marketing-audit";
import PageSchema from "@/components/PageSchema";
import { RangeLabel, Ridgeline, Road } from "@/components/Landscape";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/SiteLink";
import { serviceLinks } from "@/lib/site-links";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import styles from "./directory.module.css";

const title = "Marketing Services for Local Service Businesses";
const description = "Explore Google Business Profile help, website repairs and builds, lead follow-up systems, and ChatGPT Business Profile setup with Trevor Riggs.";
const images = ["/images/hero-carpenter.jpg"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", type: "website", images },
  twitter: { title, description, card: "summary_large_image", images },
};

const services = [
  {
    ...serviceLinks.profile,
    scene: "google",
    image: "/images/google-profile.webp",
    description: "Help nearby customers find you on Google Maps and see what you do, where you work, and how to reach you.",
  },
  {
    ...serviceLinks.website,
    scene: "website",
    image: "/images/website-builds.webp",
    description: "Fix confusing pages, simplify estimate requests, or build a new site around the jobs you want.",
  },
  {
    ...serviceLinks.response,
    scene: "response",
    image: "/images/lead-response.webp",
    description: "Set up a routine for returning missed calls, answering inquiries, and following up on open estimates.",
  },
  {
    ...serviceLinks.chatgpt,
    scene: "profile",
    image: "/images/decision-partner-final.jpg",
    description: "Check your eligibility, prepare accurate business details, and get help with the setup available to you.",
  },
];

const serviceCatalog = {
  "@type": "OfferCatalog",
  "@id": origin + "/services#catalog",
  name: title,
  numberOfItems: services.length + 1,
  itemListElement: [
    ...services.map(({ name, href, description }) => ({
      "@type": "Offer",
      url: origin + href,
      itemOffered: {
        "@type": "Service",
        "@id": origin + href + "#service",
        url: origin + href,
        name,
        description,
        provider: { "@id": organization["@id"] },
      },
    })),
    { ...auditServiceSchema.offers, itemOffered: {
      "@type": "Service", "@id": auditServiceSchema["@id"], name: auditServiceSchema.name, url: auditServiceSchema.url,
      provider: auditServiceSchema.provider,
    } },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <PageSchema path="/services" type="CollectionPage" name={title} description={description} entity={serviceCatalog} image={images[0]} />
      <Header overHero />
      <main className="montana">
        <section className={`stretch ${styles.directory}`}>
          <Road bend="pass" />
          <div className={styles.scene}>
            <div className={styles.media}>
              <Image
                src="/images/hero-carpenter.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="absolute -z-20 object-cover object-top"
                loading="eager"
                fetchPriority="high"
              />
              {services.map(({ image, scene }) => (
                <Image
                  key={scene}
                  data-scene={scene}
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={styles.preview}
                />
              ))}
            </div>
            <RangeLabel>Marketing services</RangeLabel>
            <h1 className="font-serif text-[clamp(2.8rem,5.1vw,4.75rem)] leading-[1.02] font-medium tracking-tight">
              Make it easier <em className="block font-normal text-primary">to hire you.</em>
            </h1>
          </div>
          <div className="self-center">
            <ul className="divide-y divide-muted-border border-y border-muted-border">
              {services.map(({ href, name, description, scene }) => (
                <li key={href}>
                  <Link href={href} data-scene={scene} className="group block py-6 xl:py-7">
                    <h2 className="flex items-center justify-between gap-4 font-serif text-balance text-[clamp(1.625rem,2.5vw,2.375rem)] leading-tight tracking-tight transition-colors group-hover:text-primary">
                      {name}
                      <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-primary motion-safe:transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1" />
                    </h2>
                    <p className="mt-2 max-w-xl leading-relaxed text-pretty text-muted-text md:pr-8 lg:text-lg">{description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Ridgeline horizon="mist" />
        </section>
        <section className="stretch paper mist flex flex-wrap items-center justify-between gap-7">
          <Road bend="end" />
          <div>
            <h2 className="font-serif text-4xl tracking-tight md:text-5xl">More leads or better follow-up?</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-text">I’ll follow the steps from local search to a booking request, make two small fixes we agree on and give you a written 90-day plan.</p>
            <p className="mt-5 max-w-xl text-muted-text">Already paying an agency?{" "}
              <Link href="/checkup" className="underline underline-offset-4 hover:text-primary">Try the free seven-question checkup</Link>.
            </p>
          </div>
          <Link href="/marketing-audit" className="action-button">
            See the ${auditServiceSchema.offers.price} marketing audit <ArrowRight aria-hidden="true" size={17} />
          </Link>
          <Ridgeline horizon="pine" />
        </section>
      </main>
      <Footer compact />
    </>
  );
}
