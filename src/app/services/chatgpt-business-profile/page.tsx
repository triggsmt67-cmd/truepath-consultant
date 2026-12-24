import { serviceLinks } from "@/lib/site-links";
import { MountainSky, Ridgeline, Road } from "@/components/Landscape";
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DrawerButton from "@/components/DrawerButton";
import { ReviewInvite, ServiceLabel } from "@/components/ServiceSections";
import PageSchema from "@/components/PageSchema";

const url = "https://truepath406.com/services/chatgpt-business-profile";
const title = "ChatGPT Business Profile Setup Help | True Path Digital";
const description = "Can’t find your listing or got stuck verifying it? Trevor Riggs will check your ChatGPT Business Hub options with you before you pay for setup.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: "/downloads/chatgpt-business-profile-guide-cover.png", width: 1200, height: 630, alt: "Business facts sheet covering services, coverage, contact, and the next step" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/downloads/chatgpt-business-profile-guide-cover.png"] },
};

const serviceSchema = {
  "@type": "Service", "@id": `${url}#service`,
  name: serviceLinks.chatgpt.name, url,
  provider: { "@id": "https://truepath406.com/#business" },
  serviceType: "ChatGPT Business Hub listing review and profile setup",
  description,
  areaServed: [{ "@type": "State", name: "Montana" }],
};

export default function ChatGPTBusinessProfilePage() {
  return <>
    <PageSchema path={serviceLinks.chatgpt.href} name={serviceSchema.name} description={serviceSchema.description}
      parent={{ href: "/services", name: "Services" }} entity={serviceSchema} />
    <Header overHero />
    <main className="montana">
      <section className="stretch pt-32 md:pt-40">
        <MountainSky />
        <Road bend="river" />
        <div className="max-w-[1280px] mx-auto">
          <ServiceLabel>Profile setup · Lolo, Montana</ServiceLabel>
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-start">
            <div>
              <h1 className="font-serif text-[clamp(2.55rem,4.75vw,4.5rem)] leading-[1.04] tracking-tight font-medium text-balance">Can you claim your <em className="font-normal text-primary">ChatGPT Business Profile?</em></h1>
              <p className="text-lg leading-relaxed text-muted-text mt-6 max-w-xl">You look up your business in ChatGPT Business Hub and the only shop that comes up is the one across town. Before you pay somebody to set up a profile, let’s see what you can actually claim.</p>
              <div className="mt-8"><DrawerButton>Check my listing with Trevor</DrawerButton></div>
              <p className="mt-4 text-sm leading-relaxed text-muted-text">Request a 15-minute call. I’ll email you to set up a time.</p>
            </div>
            <aside aria-labelledby="facts-heading" className="paper shadow-2xl p-6 md:p-9 lg:-mt-6 lg:rotate-1">
              <p className="text-xs uppercase tracking-widest text-muted-text mb-5">Example · Plumbing in Lolo</p>
              <h2 id="facts-heading" className="font-serif text-3xl md:text-4xl leading-tight mb-7">Would you drive to Lolo for this job?</h2>
              <dl className="divide-y divide-muted-border text-sm">
                {[
                  ["Job", "Replace a water heater"],
                  ["Website", "“Serving Western Montana”"],
                  ["Owner", "We take replacement jobs in Lolo."],
                  ["First fix", "Put Lolo on the water heater page beside the number to call."],
                ].map(([term, text]) => <div key={term} className="grid grid-cols-[4.5rem_1fr] gap-4 py-4"><dt className="text-muted-text">{term}</dt><dd>{text}</dd></div>)}
              </dl>
              <p className="text-muted-text text-sm leading-relaxed mt-6">If you only go that far for replacements, say so. It saves you and the homeowner a phone call.</p>
              <p className="text-sm mt-4"><a className="underline underline-offset-4 hover:text-primary" href="/downloads/chatgpt-business-fact-sheet.csv" download>Download the blank business fact sheet (CSV)</a></p>
            </aside>
          </div>
        </div>
        <Ridgeline horizon="mist" />
      </section>

      <section aria-labelledby="availability-heading" className="stretch paper mist pb-0">
        <Road bend="pass" />
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-[.8fr_1.6fr] gap-8 md:gap-16">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-4">ChatGPT Business Hub</p>
            <h2 id="availability-heading" className="font-serif text-3xl font-medium">What if you can’t find your business?</h2>
            <p className="text-sm text-muted-text mt-4">Guidance checked December 12, 2026.</p>
          </div>
          <div className="text-muted-text leading-relaxed space-y-5">
            <p>I’d start with the name your customers use. If you find a close match, check the town, website and phone number. I’d hate to see you spend an afternoon trying to verify somebody else’s shop.</p>
            <p>If your listing is missing, we’ll see if <a className="underline underline-offset-4 hover:text-primary" href="https://chatgpt.com/business-hub/">Business Hub</a> lets you add it. If there’s nothing you can claim or add, I’ll tell you. I wouldn’t pay for profile setup at that point.</p>
            <h3 className="font-serif text-2xl font-medium text-foreground">Can ChatGPT still find you?</h3>
            <p>It can. I asked ChatGPT, “Who replaces water heaters in Lolo, Montana?” One plumber’s website explained the work on one page and listed Lolo on another. A second company answered both questions on the same page.</p>
            <p>I checked the pages it cited. I don’t know whether either company had claimed a profile, and one search won’t tell me why ChatGPT picked them. It did give me something I could check for your business.</p>
            <Link className="inline-block underline underline-offset-4 hover:text-primary" href="/insights/businesses-in-chatgpt-for-service-businesses">See the Lolo search and try it with your business</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="deliverables-heading" className="stretch paper mist">
        <Road bend="river" />
        <div className="max-w-[1280px] mx-auto">
          <h2 id="deliverables-heading" className="font-serif text-[clamp(2rem,3.5vw,3.25rem)] leading-tight font-medium max-w-2xl mb-10">What would you pay me to do?</h2>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-9">
            <div className="border-t border-muted-border pt-5">
              <h3 className="font-serif text-2xl font-medium mb-3">Go through the listing with you</h3>
              <p className="leading-relaxed text-muted-text">We’ll agree on the work and the price first. I’ll draft the description using the jobs you want and the towns you actually serve. You’ll check it before anything goes in.</p>
              <p className="mt-4 leading-relaxed text-muted-text">If you can claim the listing, I’ll walk you through it. You keep the account and handle verification yourself. I’ll write down what we submitted and anything still waiting on approval.</p>
            </div>
            <div className="border-t border-muted-border pt-5">
              <h3 className="font-serif text-2xl font-medium mb-3">Find out where the wrong information came from</h3>
              <p className="leading-relaxed text-muted-text">Say ChatGPT gives out a number you quit using two years ago. I’d open the page it linked to and see if that number is still there. You’ll get the link and a note about what needs fixing.</p>
              <p className="mt-4 leading-relaxed text-muted-text">You can hand that list to whoever looks after your site. If you’d like me to make the repairs, I’ll quote them separately.</p>
            </div>
          </div>
          <p className="max-w-3xl text-muted-text leading-relaxed mt-10">I run True Path Digital in Lolo. I’m independent of OpenAI. Only the owner or an authorized representative can manage a listing. OpenAI decides whether to approve it, and nobody can promise you a recommendation. See <a href="https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt" className="underline underline-offset-4 hover:text-primary">OpenAI’s setup instructions</a> and <a href="https://openai.com/policies/businesses-in-chatgpt/" className="underline underline-offset-4 hover:text-primary">business policy</a>.</p>
        </div>
      </section>
      <section className="stretch twilight">
        <Road bend="pass" />
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-12 md:gap-20">
          <div>
            <h2 className="font-serif text-3xl font-medium mb-4">Do I need a Business Agent?</h2>
            <p className="text-muted-text leading-relaxed">You can claim an eligible profile without setting up an agent. An agent answers questions on your behalf and has its own eligibility requirements. I’d get the business information right first.</p>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-medium mb-4">Where else is that old number?</h2>
            <p className="text-muted-text leading-relaxed mb-5">I’d check the <Link href="/services/google-profile" className="underline underline-offset-4 hover:text-primary">number on Google Maps</Link> and call it from another phone. If it rings in the right place but nobody gets the message, let’s look at <Link href="/services/lead-response" className="underline underline-offset-4 hover:text-primary">who calls back</Link>.</p>
            <a href="mailto:trevor@truepath406.com" className="underline underline-offset-4 hover:text-primary">trevor@truepath406.com</a>
          </div>
        </div>
      </section>
      <ReviewInvite title="Where did you get stuck?" action="Check my listing with Trevor">
        Tell me what you searched for and what came up. Leave out passwords and verification codes. I’ll email you to set up a 15-minute call.
      </ReviewInvite>
    </main>
    <Footer compact />
  </>;
}
