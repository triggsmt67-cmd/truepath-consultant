import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollImage from "@/components/ScrollImage";
import Button from "@/components/Button";
import HashScrollHandler from "@/components/HashScrollHandler";
import { MotionArticle, MotionDiv } from "@/components/MotionPrimitives";
import { serializeJsonLd } from "@/lib/json-ld";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const CASE_STUDIES = [
  {
    id: "01",
    slug: "great-falls-heating-air",
    client: "Great Falls Heating and Air",
    industry: "Residential Heating & Cooling",
    url: "https://www.greatfallsheatingandair.com/",
    symptom: "Great Falls Heating and Air needed a website that helped homeowners understand their options and take the next step, whether they needed an urgent furnace repair or were planning a new heating and cooling system.",
    diagnosis: "Those customers need different information. Someone without heat needs a clear way to call. Someone comparing equipment needs answers about repair, replacement, cold-weather performance, and rebates before requesting an estimate.",
    cure: "We built a website organized around heating, cooling, and heat pumps, with detailed service guides, practical FAQs, and a source-backed Montana rebate guide. We introduced the owner and his experience, made phone and service-request options easy to find, connected request forms to email, and set up tracking for successful submissions.",
    result: "A live, mobile-friendly website that explains the services, answers homeowner questions, and gives customers a clear path to call or request work.",
    image: "/images/great-falls-heating-air.webp"
  },
  {
    id: "02",
    slug: "benchmark-automotive-service",
    client: "Benchmark Automotive Service",
    industry: "Automotive Repair",
    url: "https://www.benchmarkmissoula.com",
    symptom: "Benchmark was a new Missoula repair shop with incomplete categories and business details on Google. Its website needed to explain the repair work and give customers a clear way to contact the shop.",
    diagnosis: "Someone looking for help with a car problem needed more than the shop’s name. The Google listing and the page it linked to needed to make the services, location, and next step clear.",
    cure: "I corrected the Google Business Profile’s categories and business details, cleaned up its local listings, and rebuilt the website around the shop’s repair services. The service pages explain what the shop can check and how to call or request an appointment.",
    result: "Benchmark now receives calls every day.",
    image: "/images/benchmark-automotive.webp"
  },
  {
    id: "03",
    slug: "united-formulas",
    client: "United Formulas",
    industry: "Chemical Manufacturing",
    url: "https://www.unitedformulas.com",
    symptom: "United Formulas sold directly to businesses, but customers had no simple way to find products, place orders, or return to the website when it was time to reorder.",
    diagnosis: "The website wasn't built around how customers actually purchased. Product information was difficult to navigate, online ordering wasn't available, and customers had no quick way to get answers about the products.",
    cure: "We built a complete e-commerce website that made products easier to find, purchase, and reorder. We also added an AI-powered assistant connected to the company's product database, giving customers accurate answers while helping the sales team guide buying decisions.",
    result: "Approximately 200% increase in customer retention, with the website now serving as an everyday sales tool for the United Formulas team.",
    image: "/images/united-formulas.webp"
  },
  {
    id: "04",
    slug: "accurate-auto-repair",
    client: "Accurate Auto Repair",
    industry: "Auto Repair",
    url: "https://www.accurateautorepair.net",
    symptom: "Accurate Auto Repair's online information hadn't been updated in nearly 20 years. Customers were finding the wrong address and phone numbers, causing confusion and missed calls.",
    diagnosis: "Outdated business information had spread across Google Maps, Bing, Yelp, and other major directories. The company also lacked a modern website that could turn local searches into calls.",
    cure: "We corrected and unified their information across the major online listings. Then we built a fast, industry-specific website that made the shop easy to find, understand, and contact from any device.",
    result: "Accurate Auto Repair now has a consistent, credible online presence that is generating 30% more calls.",
    image: "/images/accurate-auto-repair.webp"
  }
];

const workCollectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://truepath406.com/work#webpage",
  url: "https://truepath406.com/work",
  name: "True Path Digital Case Studies",
  description: "Case studies showing how True Path Digital finds and repairs marketing, website, local visibility, and lead-flow problems.",
  inLanguage: "en-US",
  isPartOf: {
    "@id": "https://truepath406.com/#website",
  },
  about: {
    "@id": "https://truepath406.com/#business",
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: CASE_STUDIES.length,
    itemListElement: CASE_STUDIES.map((study, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://truepath406.com/work#${study.slug}`,
      name: study.client,
      item: {
        "@type": "CreativeWork",
        "@id": `https://truepath406.com/work#${study.slug}-case-study`,
        name: `${study.client} case study`,
        url: `https://truepath406.com/work#${study.slug}`,
        description: study.result,
        image: `https://truepath406.com${study.image}`,
        creator: {
          "@id": "https://truepath406.com/#business",
        },
      },
    })),
  },
};

function BenchmarkEvidence() {
  return (
    <section aria-labelledby="benchmark-evidence-heading" className="mt-16 border-t border-muted-border pt-12">
      <div className="max-w-3xl">
        <p className="text-sm text-muted-text mb-4">Project work and report review: Trevor Riggs, True Path Digital · December 9, 2026</p>
        <h4 id="benchmark-evidence-heading" className="font-serif text-3xl md:text-4xl font-medium leading-tight">What the reports show</h4>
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
          <h4 className="font-serif text-2xl font-medium mb-4">Website activity in Google Search</h4>
          <p className="text-muted-text leading-relaxed">From September 8 through December 7, 2026, Google Search Console recorded <strong className="font-medium text-foreground">3,379 impressions and 63 clicks</strong> to Benchmark’s website in Web (text) results.</p>
          <p className="mt-4 text-muted-text leading-relaxed">Google’s separate Generative AI features report recorded 273 impressions and 1 click over that same period. These are Google Search figures, separate from the ChatGPT observation.</p>
          <p className="mt-4 text-sm text-muted-text leading-relaxed">Source: Benchmark’s Google Search Console, reviewed December 9, 2026. These figures are not added to the Google Profile totals.</p>
        </div>
        <div>
          <h4 className="font-serif text-2xl font-medium mb-4">One observed ChatGPT recommendation</h4>
          <p className="text-muted-text leading-relaxed">In a response I reviewed on December 9, 2026, ChatGPT recommended Benchmark as a “diagnostic-first alternative” for this question:</p>
          <blockquote className="mt-4 border-l-2 border-primary pl-5 text-foreground leading-relaxed">“Who’s the best mechanic in Missoula to help me with my electrical repair?”</blockquote>
          <p className="mt-4 text-muted-text leading-relaxed">The response described Benchmark as a fit for electrical faults, unexplained battery drains, and intermittent problems. This is one observed response, not a lasting ranking or a promise of future recommendations.</p>
        </div>
      </div>

      <div className="mt-12 max-w-3xl">
        <h4 className="font-serif text-2xl font-medium mb-4">A service page built around the customer’s problem</h4>
        <p className="text-muted-text leading-relaxed">Look at Benchmark’s <a href="https://www.benchmarkmissoula.com/services/electrical-diagnostics" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">electrical diagnostics page</a>. It starts with symptoms such as a battery that keeps going dead, explains what the shop may check, and gives the customer a way to call or request an appointment. They don’t have to identify a failed part before asking for help.</p>
        <p className="mt-4 text-sm text-muted-text leading-relaxed">The reports cover different periods and measures. They document activity; they do not measure a before-and-after increase caused by the project or establish which changes led to the ChatGPT recommendation.</p>
        <Link href="/services/google-profile" className="inline-block mt-6 underline underline-offset-4 text-foreground hover:text-primary">How I review a Google Business Profile</Link>
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(workCollectionSchema) }}
      />
      <div className="noise-overlay" />
      <Header />
      <HashScrollHandler />
      <main className="flex-1 w-full overflow-hidden pt-32 relative z-10">
        
        {/* Hero Section */}
        <section className="px-6 md:px-12 pt-16 pb-24">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="mx-auto w-full max-w-[1400px]"
          >
            <h2 className="text-sm font-medium uppercase tracking-widest text-primary mb-8 flex items-center gap-3">
              <span className="w-8 h-px bg-primary"></span> Our Work
            </h2>
            <h1 className="max-w-4xl font-serif font-medium text-[clamp(3.5rem,6vw,5rem)] leading-[1.05] tracking-tight">
              Recent projects for <br />
              <span className="text-muted-text">local service businesses.</span>
            </h1>
          </MotionDiv>
        </section>

        {/* Case Studies Gallery */}
        <section className="px-6 md:px-12 pb-32 md:pb-48">
          <div className="mx-auto w-full max-w-[1400px]">
            {CASE_STUDIES.map((study, i) => (
              <MotionArticle
                key={study.id}
                id={study.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 80, damping: 20, delay: i * 0.1 }}
                className="group relative scroll-mt-32 border-t border-muted-border py-24 first:border-t-0 transition-colors duration-500 hover:bg-surface-alt -mx-6 px-6 md:-mx-12 md:px-12 rounded-3xl lg:rounded-none lg:mx-0 lg:px-6"
              >
                <div className="grid gap-16 md:grid-cols-12 md:gap-8">
                  
                  {/* Left Column: Metadata & Result */}
                  <div className="md:col-span-5 lg:col-span-4 flex flex-col">
                    <span className="text-sm font-medium text-primary mb-4 opacity-50">{study.id}</span>
                    <h3 className="font-serif text-[clamp(2rem,4vw,3rem)] font-medium leading-tight mb-2 transition-colors duration-300 group-hover:text-primary">
                      {study.client}
                    </h3>
                    <p className="text-sm font-medium uppercase tracking-widest text-muted-text mb-12">
                      {study.industry}
                    </p>

                    {/* Premium Scroll Image Insert */}
                    {study.url ? (
                      <a href={study.url} target="_blank" rel="noopener noreferrer" className="block group/img">
                        <ScrollImage 
                          src={study.image} 
                          alt={`${study.client} website preview`}
                          containerClassName="w-full max-w-lg aspect-[16/9] mb-12 transition-shadow duration-300 group-hover/img:shadow-xl group-hover/img:shadow-primary/10"
                        />
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted-text mt-[-0.5rem] mb-4 transition-colors duration-300 group-hover/img:text-primary">
                          Visit live site <ArrowRight className="w-3 h-3" />
                        </span>
                      </a>
                    ) : (
                      <ScrollImage 
                        src={study.image} 
                        alt={`${study.client} website preview`}
                        containerClassName="w-full max-w-lg aspect-[16/9] mb-12"
                      />
                    )}

                    <div className="mt-auto">
                      <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">The Result</p>
                      <p className="font-serif text-[clamp(1.5rem,2.5vw,2rem)] leading-snug text-foreground">
                        {study.result}
                      </p>
                      {study.slug === "benchmark-automotive-service" && (
                        <p className="mt-4 text-sm text-muted-text leading-relaxed">Based on my work with the shop. Not every call starts with the Google Maps call button; the figures below measure the actions Google records.</p>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Editorial Narrative */}
                  <div className="md:col-span-7 lg:col-span-7 lg:col-start-6 flex flex-col justify-center gap-12">
                    
                    <div>
                      <h4 className="text-sm font-medium uppercase tracking-widest text-foreground mb-4">Symptom</h4>
                      <p className="text-lg leading-[1.65] text-muted-text border-l-2 border-primary/20 pl-6 transition-colors duration-300 group-hover:border-primary/50">
                        {study.symptom}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium uppercase tracking-widest text-foreground mb-4">Diagnosis</h4>
                      <p className="text-lg leading-[1.65] text-muted-text border-l-2 border-primary/20 pl-6 transition-colors duration-300 group-hover:border-primary/50">
                        {study.diagnosis}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium uppercase tracking-widest text-foreground mb-4">Cure</h4>
                      <p className="text-lg leading-[1.65] text-foreground border-l-2 border-primary pl-6">
                        {study.cure}
                      </p>
                    </div>

                  </div>

                </div>
                {study.slug === "benchmark-automotive-service" && <BenchmarkEvidence />}
              </MotionArticle>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-muted-border px-6 py-32 md:px-12 md:py-48 bg-foreground text-background">
          <MotionDiv
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="mx-auto flex w-full max-w-4xl flex-col items-center text-center"
          >
            <h2 className="font-serif font-medium text-[clamp(3rem,6vw,5rem)] leading-[1.05] tracking-tight">
              Let’s talk about where you’re losing jobs.
            </h2>
            <div className="mt-16">
              <Button href="/#contact" variant="light">
                Request a 15-Minute Call
              </Button>
            </div>
          </MotionDiv>
        </section>

      </main>
      <Footer />
    </>
  );
}
