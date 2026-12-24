import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { MountainHeading, Ridgeline, Road } from "@/components/Landscape";
import { ReviewInvite } from "@/components/ServiceSections";
import HashScrollHandler from "@/components/HashScrollHandler";
import { origin } from "@/lib/site-identity";
import PageSchema from "@/components/PageSchema";
import { serviceLinks } from "@/lib/site-links";
import { ArrowRight } from "lucide-react";
import Link from "@/components/SiteLink";

const CASE_STUDIES = [
  {
    id: "01",
    service: serviceLinks.website,
    next: "How I design websites for service businesses",
    slug: "great-falls-heating-air",
    client: "Great Falls Heating and Air",
    industry: "Residential Heating & Cooling",
    url: "https://www.greatfallsheatingandair.com/",
    sections: [
      { heading: "One site for two kinds of calls", text: "Great Falls Heating and Air needed to serve two homeowners on the same site. One had no heat. The other was planning a new system." },
      { heading: "A phone number or a buying guide?", text: "The first homeowner needs a phone number right away. The second wants to know when a repair still makes sense, how well a new system handles the cold, and which rebates might apply." },
      { heading: "Service requests up front", text: "We put the phone and service request options up front, introduced the owner, and added heating, cooling, and heat pump guides. We linked the Montana rebate guide to its sources, connected requests to email, and set up tracking for successful submissions." },
    ],
    result: "A live, mobile-friendly website that explains the services, answers homeowner questions, and gives customers a clear path to call or request work.",
    image: "/images/great-falls-heating-air.webp"
  },
  {
    id: "02",
    service: serviceLinks.profile,
    next: "How I review a Google Business Profile",
    slug: "benchmark-automotive-service",
    client: "Benchmark Automotive Service",
    industry: "Automotive Repair",
    url: "https://www.benchmarkmissoula.com",
    sections: [
      { heading: "A new shop was hard to find", text: "Benchmark was a new Missoula repair shop with incomplete categories and business details on Google. Its website needed to explain the repair work and give customers a clear way to contact the shop." },
      { heading: "Drivers search by symptom", text: "Someone looking for help with a car problem needed more than the shop’s name. The Google listing and the page it linked to needed to make the services, location, and next step clear." },
      { heading: "Clearer listings and repair pages", text: "I corrected the Google Business Profile’s categories and business details, cleaned up its local listings, and rebuilt the website around the shop’s repair services. The service pages explain what the shop can check and how to call or request an appointment." },
    ],
    result: "Benchmark now receives calls every day.",
    image: "/images/benchmark-automotive.webp"
  },
  {
    id: "03",
    service: serviceLinks.website,
    next: "How I plan a website rebuild",
    slug: "united-formulas",
    client: "United Formulas",
    industry: "Chemical Manufacturing",
    url: "https://www.unitedformulas.com",
    sections: [
      { heading: "Customers needed to reorder", text: "United Formulas sold directly to businesses, but customers had no simple way to find products, place orders, or return to the website when it was time to reorder." },
      { heading: "No way to buy online", text: "The website wasn't built around how customers actually purchased. Product information was difficult to navigate, online ordering wasn't available, and customers had no quick way to get answers about the products." },
      { heading: "Ordering and product help in one place", text: "We built a complete e-commerce website that made products easier to find, purchase, and reorder. We also added an AI-powered assistant connected to the company's product database, giving customers accurate answers while helping the sales team guide buying decisions." },
    ],
    result: "Approximately 200% increase in customer retention, with the website now serving as an everyday sales tool for the United Formulas team.",
    image: "/images/united-formulas.webp"
  },
  {
    id: "04",
    service: serviceLinks.profile,
    next: "How I check your local listings",
    slug: "accurate-auto-repair",
    client: "Accurate Auto Repair",
    industry: "Auto Repair",
    url: "https://www.accurateautorepair.net",
    sections: [
      { heading: "Calls went to old numbers", text: "Accurate Auto Repair's online information hadn't been updated in nearly 20 years. Customers were finding the wrong address and phone numbers, causing confusion and missed calls." },
      { heading: "The same errors on several maps", text: "Outdated business information had spread across Google Maps, Bing, Yelp, and other major directories. The company also lacked a modern website that could turn local searches into calls." },
      { heading: "One address and number across listings", text: "We corrected and unified their information across the major online listings. Then we built a fast, industry-specific website that made the shop easy to find, understand, and contact from any device." },
    ],
    result: "Accurate Auto Repair now has a consistent, credible online presence that is generating 30% more calls.",
    image: "/images/accurate-auto-repair.webp"
  }
];

const workList = {
  "@type": "ItemList",
  "@id": origin + "/work#projects",
  numberOfItems: CASE_STUDIES.length,
  itemListElement: CASE_STUDIES.map((study, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      "@id": origin + "/work#" + study.slug + "-case-study",
      name: study.client + " case study",
      url: origin + "/work#" + study.slug,
      description: study.result,
      image: origin + study.image,
      creator: { "@id": origin + "/#trevor-riggs" },
      about: {
        "@type": "Service",
        "@id": origin + study.service.href + "#service",
        url: origin + study.service.href,
        name: study.service.name,
      },
    },
  })),
};

function BenchmarkEvidence() {
  return (
    <section aria-labelledby="benchmark-evidence-heading" className="mt-16 border-t border-muted-border pt-12">
      <div className="max-w-3xl">
        <p className="text-sm text-muted-text mb-4">Project work and report review: Trevor Riggs, True Path Digital · December 9, 2026</p>
        <h3 id="benchmark-evidence-heading" className="font-serif text-3xl md:text-4xl font-medium leading-tight">What customers clicked on Benchmark’s Google profile</h3>
        <p className="mt-4 text-muted-text leading-relaxed">Benchmark’s Google Business Profile recorded these actions from September 1 through November 30, 2026.</p>
      </div>

      <dl className="mt-8 grid gap-6 sm:grid-cols-3">
        {[
          { value: "99", label: "Call-button clicks" },
          { value: "55", label: "Website clicks" },
          { value: "160", label: "Direction requests" },
        ].map((metric) => (
          <div key={metric.label} className="border-t border-primary/30 pt-5 flex flex-col">
            <dt className="text-sm text-muted-text mt-2">{metric.label}</dt>
            <dd className="order-first font-serif text-5xl md:text-6xl leading-none text-foreground">{metric.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 max-w-3xl space-y-4 text-muted-text leading-relaxed">
        <p className="text-sm">Source: Benchmark’s Google Business Profile Performance. A <a href="https://support.google.com/business/answer/9918094" className="underline underline-offset-4 hover:text-primary">call-button click</a> is a click on the profile’s phone button, not a completed call or a booked job. It does not count every call the shop receives.</p>
        <p>The profile also appeared for service searches including “mechanic,” “oil change service,” and “auto repair missoula.” Customers could find it for repair needs as well as the business name.</p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="font-serif text-2xl font-medium mb-4">How often Benchmark appeared in Google Search</h3>
          <p className="text-muted-text leading-relaxed">From September 8 through December 7, 2026, Google Search Console recorded <strong className="font-medium text-foreground">3,379 impressions and 63 clicks</strong> to Benchmark’s website in Web (text) results.</p>
          <p className="mt-4 text-muted-text leading-relaxed">Google’s separate Generative AI features report recorded 273 impressions and 1 click over that same period. These are Google Search figures, separate from the ChatGPT observation.</p>
          <p className="mt-4 text-sm text-muted-text leading-relaxed">Source: Benchmark’s Google Search Console, reviewed December 9, 2026. These figures are not added to the Google Profile totals.</p>
        </div>
        <div>
          <h3 className="font-serif text-2xl font-medium mb-4">When ChatGPT suggested Benchmark for an electrical problem</h3>
          <p className="text-muted-text leading-relaxed">In a response I reviewed on December 9, 2026, ChatGPT recommended Benchmark as a “diagnostic-first alternative” for this question:</p>
          <blockquote className="mt-4 border-l-2 border-primary pl-5 text-foreground leading-relaxed">“Who’s the best mechanic in Missoula to help me with my electrical repair?”</blockquote>
          <p className="mt-4 text-muted-text leading-relaxed">The response described Benchmark as a fit for electrical faults, unexplained battery drains, and intermittent problems. This is one observed response, not a lasting ranking or a promise of future recommendations.</p>
        </div>
      </div>

      <div className="mt-12 max-w-3xl">
        <h3 className="font-serif text-2xl font-medium mb-4">“Why does my battery keep dying?”</h3>
        <p className="text-muted-text leading-relaxed">Look at Benchmark’s <a href="https://www.benchmarkmissoula.com/services/electrical-diagnostics" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">electrical diagnostics page</a>. It starts with symptoms such as a battery that keeps going dead, explains what the shop may check, and gives the customer a way to call or request an appointment. They don’t have to identify a failed part before asking for help.</p>
        <p className="mt-4 text-sm text-muted-text leading-relaxed">The reports cover different periods and measures. They document activity; they do not measure a before-and-after increase caused by the project or establish which changes led to the ChatGPT recommendation.</p>
        <Link href="/missoula#inquiries" className="inline-block mt-5 text-primary underline underline-offset-4">See how many of your last ten inquiries turned into the work you wanted</Link>
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageSchema path="/work" type="CollectionPage" name="Client case studies"
        description="Four projects showing how customers find a local business, request service or place an order." entity={workList} />
      <div className="noise-overlay" />
      <Header overHero />
      <HashScrollHandler />
      <main className="montana">
        <MountainHeading label="My work" title={<>An easier way to <em>call, book or order.</em></>}>
          Four projects, from an auto repair shop in Missoula to a heating and cooling company in Great Falls.
        </MountainHeading>
        <section className="paper mist stretch pt-10" aria-label="Client projects">
          <Road bend="river" />
          <nav aria-label="Jump to a project" className="grid gap-x-7 sm:grid-cols-2 lg:grid-cols-4">
            {CASE_STUDIES.map(study => (
              <a key={study.slug} href={`#${study.slug}`} className="group flex items-center justify-between gap-4 border-b border-muted-border py-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary md:text-base">
                {study.client}
                <ArrowRight aria-hidden="true" size={17} className="shrink-0 rotate-90 text-primary transition-transform group-hover:translate-y-1" />
              </a>
            ))}
          </nav>
          {CASE_STUDIES.map((study, index) => (
            <article key={study.id} id={study.slug} className="scroll-mt-20 border-b border-muted-border py-[var(--breathing-room)] last-of-type:border-0 last-of-type:pb-0">
              <div className="grid items-center gap-y-10 gap-x-[var(--column-gap)] lg:grid-cols-2">
                <div>
                  <p className="mb-5 flex items-center gap-4 text-xs font-medium uppercase tracking-widest text-primary">
                    {study.id}<span className="h-px w-8 bg-current" />{study.industry}
                  </p>
                  <h2 className="mb-6 font-serif text-[clamp(2.35rem,4.45vw,4.5rem)] leading-[1.06] tracking-tight text-balance">
                    {study.client}
                  </h2>
                  <h3 className="sr-only">The result</h3>
                  <p className="font-serif text-2xl leading-snug text-pretty text-primary md:text-3xl">{study.result}</p>
                  {study.slug === "benchmark-automotive-service" && (
                    <p className="mt-4 text-sm leading-relaxed text-muted-text">This is my observation from working with the shop. The Google figures below count button clicks and requests, which only tell part of the story.</p>
                  )}
                </div>
                <a href={study.url} target="_blank" rel="noopener noreferrer" className={`group block ${index % 2 ? "lg:-order-1" : ""}`}>
                  <div className="relative aspect-video shadow-[0_1rem_2.5rem_#12282020] transition-transform motion-safe:group-hover:-translate-y-1">
                    <Image src={study.image} alt={`${study.client} website preview`} fill sizes="(min-width: 1440px) 560px, (min-width: 1024px) 42vw, 84vw" className="object-cover object-top" />
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:underline underline-offset-4">
                    Visit live site <ArrowRight size={16} aria-hidden="true" className="-rotate-45" />
                  </span>
                </a>
              </div>
              <div className="mt-10 grid gap-7 lg:mt-16 lg:grid-cols-3 lg:gap-12">
                {study.sections.map(({ heading, text }) => (
                  <div key={heading}>
                    <h3 className="mb-3 font-serif text-2xl tracking-tight md:text-3xl">{heading}</h3>
                    <p className="leading-relaxed text-muted-text">{text}</p>
                  </div>
                ))}
              </div>
              {study.slug === "benchmark-automotive-service" && <BenchmarkEvidence />}
              <Link href={study.service.href} className="group mt-8 inline-flex items-center gap-3 font-medium text-primary underline underline-offset-4">
                {study.next}<ArrowRight size={16} className="shrink-0 motion-safe:transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </article>
          ))}
          <Ridgeline horizon="dusk" />
        </section>
        <ReviewInvite title="What should be easier for your customers?" action="Request a 15-minute call">
          Tell me which project caught your eye and what’s happening with your calls or estimates. I’ll email you to set up a time.
        </ReviewInvite>
      </main>
      <Footer compact />
    </>
  );
}
