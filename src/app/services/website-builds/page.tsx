import { serviceLinks } from "@/lib/site-links";
import { Ridgeline, Road } from "@/components/Landscape";
import Image from "next/image";
import Link from "@/components/SiteLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ServiceHero, ReviewInvite, Questions } from "@/components/ServiceSections";
import PageSchema from "@/components/PageSchema";

const faqs = [
  {
    "@type": "Question",
    "name": "What should I ask a web designer to put in the quote?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Pick one job you want more of. Say it’s furnace replacements. Ask the designer to put three things in the quote: where the customer starts on their phone, what they see after sending a request, and who at your shop gets it. Before you sign off on the finished site, send a test request from your phone and have that person confirm it came through. If it’s a request, don’t tell the customer they’re booked."
    }
  },
  {
    "@type": "Question",
    "name": "What does a website project cost, and how long does it take?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "I can’t price a website from the number of pages. A five-page site that has to talk to your dispatch software can take more work than a bigger site with a phone number and a form. Once I’ve seen what you have, I’ll spell out the price, timing, software costs and who looks after it."
    }
  },
  {
    "@type": "Question",
    "name": "Will I need to write the copy or supply professional photos?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Tell me about a job you’d like to do again. What did the customer ask when they called? What did you have to explain before they hired you? I can write from that. You check the facts. I’d take a clear phone photo of your crew on that job over a stock photo any day."
    }
  },
  {
    "@type": "Question",
    "name": "Will I own the website and be able to edit it?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Your domain and business accounts should stay in your name. Tell me what you’d like to change yourself, even if it’s just your holiday hours. We’ll agree on editing access, ownership of the files and copy, hosting, licenses and support before I start."
    }
  },
  {
    "@type": "Question",
    "name": "Can you connect the site to my booking or CRM software?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "A link to your calendar is pretty straightforward. Putting a job on the right crew’s schedule is a different question. I’ll check what your current plan allows, then we’ll test a request all the way through to the office."
    }
  },
  {
    "@type": "Question",
    "name": "Will a new website improve my Google rankings?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "I wouldn’t buy a new website on that promise. I’d open Search Console first and look at which pages already bring people in. If we change an address, we’ll make sure the old link still takes them to the right place. Then we can compare searches and inquiries after launch."
    }
  },
  {
    "@type": "Question",
    "name": "How many pages should the site have?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Would you give a homeowner asking about furnace repair the same answer you’d give somebody pricing a replacement? If the questions and the next steps are different, each may deserve a page. Changing the town name in the same paragraph doesn’t give anybody a better answer."
    }
  }
];
const serviceSchema = {
  "@type": "Service",
  "@id": "https://truepath406.com/services/website-builds#service",
  name: serviceLinks.website.name,
  "url": "https://truepath406.com/services/website-builds",
  "provider": {
    "@id": "https://truepath406.com/#business"
  },
  image: "https://truepath406.com/images/website-builds.webp",
  "serviceType": "Website strategy, design, and conversion repair",
  "category": "Website consulting and development",
  "description": "Website strategy, focused repairs, and custom builds for owner-operated service businesses in Missoula and across Montana.",
  "areaServed": [
    {
      "@type": "City",
      "name": "Missoula"
    },
    {
      "@type": "State",
      "name": "Montana"
    }
  ],
  "audience": {
    "@type": "Audience",
    "audienceType": "Owner-operated local service businesses"
  }
};

const options = [
  {
    name: "Repair",
    when: "Your form says “Book Now.” I pick Tuesday at 10. Your dispatcher gets an email asking if Tuesday at 10 will work.",
    work: "I’d change the button to “Request an appointment” and say when the office will call to confirm. I wouldn’t replace the website over that.",
  },
  {
    name: "Restructure",
    when: "You’ve already answered the questions I have about a repair. Trouble is, I have to find your FAQ page to see the trip charge and go to your contact page to see if you come to Lolo.",
    work: "Put those answers on the repair page, right beside the number I’m about to call.",
  },
  {
    name: "Rebuild",
    when: "Say you’ve been paying somebody to patch the same booking problem every time your software changes.",
    work: "I’d compare the cost of keeping that going with the cost of replacing it. If a rebuild makes sense, I’ll show you which pages and links we need to keep.",
  },
];

export default function WebsiteBuildsPage() {
  return (
    <>
      <PageSchema path={serviceLinks.website.href} name={serviceSchema.name} description={serviceSchema.description}
        parent={{ href: "/services", name: "Services" }} entity={serviceSchema} image={serviceSchema.image} questions={faqs} />
      <div className="noise-overlay" style={{ width: "100%" }} />
      <Header overHero />
      <main className="montana">
        <ServiceHero
          category="Website design & repair"
          title={<>Web design for <em>Missoula service businesses.</em></>}
          image="/images/website-builds.webp"
          alt="Reviewing a service business website on a laptop in a workshop"
          action="Request a website review"
          note={<>15 minutes with Trevor Riggs. <a href="#website-decision">Repair or rebuild?</a></>}
        >
          Before I quote you a new website, I’d like to see what happens when somebody tries to hire you on the one you have. If a repair will do it, I’ll show you what I’d keep.
        </ServiceHero>

        <section id="website-decision" aria-labelledby="decision-heading" className="paper mist stretch scroll-mt-24">
          <Road bend="pass" />
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-medium mb-5">Your website options</p>
              <h2 id="decision-heading" className="font-serif text-[clamp(2rem,3.5vw,3.25rem)] leading-tight font-medium mb-6">Does your website need a fix or a rebuild?</h2>
              <p className="text-muted-text text-lg leading-relaxed mb-8">A page can be old and still do its job. What bothers me is a service page that says “quality heating and cooling solutions” three different ways and still won’t tell a homeowner whether the shop fixes the kind of furnace they have.</p>
              <dl className="divide-y divide-muted-border border-y border-muted-border">
                {options.map((option) => (
                  <div key={option.name} className="py-7">
                    <dt className="flex flex-wrap items-baseline gap-x-5 gap-y-1 mb-3"><span className="font-serif text-3xl font-medium">{option.name}</span></dt>
                    <dd className="text-muted-text leading-relaxed"><p>{option.when}</p><p className="mt-2 text-foreground">{option.work}</p></dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="max-w-xl w-full mx-auto lg:pt-9">
              <Image src="/downloads/website-repair-or-rebuild-map.png" alt="Repair a single problem, reorganize pages that bury the answers, or consider rebuilding when the software gets in the way." width={1080} height={960} sizes="(max-width: 1023px) 90vw, 45vw" className="w-full h-auto" />
              <figcaption className="mt-5 text-sm leading-relaxed text-muted-text"><a href="/downloads/website-repair-or-rebuild-map.png" className="underline underline-offset-4 hover:text-primary">Save the map</a> or <a href="/downloads/website-repair-or-rebuild-map.svg" className="underline underline-offset-4 hover:text-primary">get the SVG</a>.
                <Link href="/insights/plumbing-website-booking-vs-requests" className="mt-4 block underline underline-offset-4 hover:text-primary">How to check whether “Book Now” actually books a visit</Link></figcaption>
            </figure>
          </div>
          <Ridgeline horizon="pine" />
        </section>

        <section aria-labelledby="scope-heading" className="stretch">
          <Road bend="river" />
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[.8fr_1.4fr] gap-10 lg:gap-24">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-medium mb-5">Before work starts</p>
              <h2 id="scope-heading" className="font-serif text-[clamp(2rem,3.5vw,3.25rem)] leading-tight font-medium">What do you want the next call to be about?</h2>
              <p className="mt-6 text-muted-text leading-relaxed">Pick a job you want more of. We’ll start on the page somebody finds in Google. They may never see your homepage.</p>
              <Link href="/insights/service-business-website" className="mt-5 inline-block text-primary underline underline-offset-4">What customers need to see in the first 10 seconds</Link>
            </div>
            <ol className="divide-y divide-muted-border border-t border-muted-border">
              {[
                ["Which page did they land on?", "I’ll check the searches that brought people there. A page that already brings in the work you want is one I’d be careful about changing."],
                ["What will it cost to get somebody out here?", "You don’t have to know what’s wrong with the furnace to tell someone what it costs to have a tech look at it. We’ll use the price your office can stand behind and explain when it changes."],
                ["Who saw the request?", "With your office in on the test, I’ll send a request after closing. We’ll compare the message on my phone with what showed up in your inbox and on the dispatch calendar."],
                ["Who can change it next month?", "If you stop taking Sunday calls, who changes the hours on your site? Let’s settle who has access and what you’ll need me for before we build anything."],
              ].map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] gap-4 py-6">
                  <span className="text-primary text-sm pt-1">0{i + 1}</span>
                  <div><h3 className="font-serif text-2xl font-medium mb-2">{title}</h3><p className="text-muted-text leading-relaxed">{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="stretch twilight">
          <Road bend="pass" />
          <div className="max-w-[1400px] mx-auto grid items-center lg:grid-cols-2 gap-10 lg:gap-[var(--column-gap)]">
            <div className="relative aspect-video overflow-hidden shadow-2xl">
              <Image src="/images/great-falls-heating-air.webp" alt="Great Falls Heating and Air website" fill sizes="(min-width:1024px) 42vw, 86vw" className="object-cover object-top" />
            </div>
            <div>
              <p className="mb-5 text-xs uppercase tracking-widest text-primary">Great Falls Heating and Air</p>
              <h2 className="mb-6 font-serif text-4xl leading-tight tracking-tight text-balance lg:text-5xl">No heat tonight or a new furnace next spring?</h2>
              <p className="leading-relaxed text-muted-text">If the heat goes out tonight, you need a phone number. If you’re replacing a furnace next spring, you want to compare options and rebates. For Great Falls Heating and Air, we put the call button within easy reach and gave homeowners planning ahead a guide to their choices.</p>
              <Link href="/work#great-falls-heating-air" className="mt-5 inline-block text-primary underline underline-offset-4">See the Great Falls Heating and Air project</Link>
            </div>
          </div>
        </section>

        <Questions title="Questions about cost, timing and ownership" items={faqs}>
          <p className="leading-relaxed text-muted-text">If you’re comparing two quotes, check what happens after the site goes live. Who fixes a form that quits working, and what will that cost you?</p>
        </Questions>
        <ReviewInvite title="Which page would you like me to look at?" action="Request a website review">
          Send me the link and tell me what you want somebody to do when they get there. If you’re starting from scratch, tell me about the first job you’d like the site to bring in. I’ll email you to arrange a call.
        </ReviewInvite>
      </main>
      <Footer compact />
    </>
  );
}
