import { serviceLinks, profileAuditLink, qrLink, reviewLink } from "@/lib/site-links";
import { origin, organization } from "@/lib/site-identity";
import { Ridgeline, Road } from "@/components/Landscape";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ServiceHero, ReviewInvite, Questions } from "@/components/ServiceSections";
import PageSchema from "@/components/PageSchema";
import Link from "@/components/SiteLink";
import { ArrowUpRight, MapPin, Search, CheckCircle2, ShieldAlert, BarChart3, AlertTriangle, Wrench, RefreshCw, MessageSquare } from "lucide-react";

const faqs = [
  {
    "@type": "Question",
    "name": "What can we check in 15 minutes?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Give me your business name or Google Maps link and one job you’d like to book. We’ll look at what comes up for that job, open your listing and follow the website link on a phone. I’ll tell you what I’d check or fix first. I can do that first look without access to your account."
    }
  },
  {
    "@type": "Question",
    "name": "What does Google Business Profile optimization include?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "That depends on what I find. If the number on Google rings at your old office, I’m going to start there. If people keep asking whether you do a job you’ve done for years, I want to see how your categories, services, photos, reviews and website describe that work."
    }
  },
  {
    "@type": "Question",
    "name": "How can my business rank better on Google Maps in Missoula?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Pick a job you want more of. Look it up from the part of Missoula where you want the work. Then read your listing and the page it sends you to. Would you know you’d found the right shop? Google says relevance, distance and popularity matter. I can work on how well your listing explains the job. I can’t move the person doing the search."
    }
  },
  {
    "@type": "Question",
    "name": "How long does Google Business Profile optimization take?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "If you already have access, we can look at the listing together. Getting access back or going through verification can take longer. I’ll give you a timeline for my part once I see what’s involved. Google decides when changes appear."
    }
  },
  {
    "@type": "Question",
    "name": "How much does Google Business Profile optimization cost?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Fixing holiday hours is a pretty small job. Sorting out two listings for the same shop can take a while. We’ll spend 15 minutes looking at your profile first. If it needs work, I’ll tell you what I’d charge before you decide."
    }
  },
  {
    "@type": "Question",
    "name": "Do I need a physical storefront?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "An eligible plumber who drives to the customer can have a service-area profile. If you work from home and customers don’t come there, keep the street address hidden. You don’t need to rent a storefront just to get on Maps. A mailbox or virtual office won’t qualify you."
    }
  },
  {
    "@type": "Question",
    "name": "Will adding more service areas make me rank across Montana?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "I’m in Lolo. Adding a town to a list won’t put me at the top of the map for everybody in that town. List the places you actually work, then make sure your website gives customers the same answer. Distance still matters."
    }
  },
  {
    "@type": "Question",
    "name": "Can you remove negative reviews or competitor listings?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Google makes that call. If a review describes a job your shop couldn’t have done, I’ll help you document it and check which policy applies. If it’s a customer who’s unhappy with your work, I’d start by finding out what happened and work on a reply you’re comfortable posting."
    }
  },
  {
    "@type": "Question",
    "name": "How many Google reviews do I need?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "I wouldn’t pick a number. Pull up the shops that show up for the job you want. What do customers say about that particular job? Then look at when your crew asks for feedback. Give every customer the same chance to leave an honest review. Skip the discounts and gift cards."
    }
  },
  {
    "@type": "Question",
    "name": "How does my website support my Google Business Profile?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Open the website link on your phone. How far do you have to scroll to see the work you do, where you’ll go and how to get ahold of you? If I have to dig through a menu to find your phone number, I’d start there."
    }
  },
  {
    "@type": "Question",
    "name": "Can you help if my profile has been suspended?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Bring the notice Google sent you. I’ll go through it with you and check the business name, location, eligibility and documents you have. I wouldn’t start a second listing or keep editing the first one while we’re trying to sort it out. Google decides whether to reinstate it."
    }
  }
];

const serviceSchema = {
  "@type": "Service",
  "@id": origin + serviceLinks.profile.href + "#service",
  name: "Google Business Profile help in Missoula",
  url: origin + serviceLinks.profile.href,
  provider: { "@id": organization["@id"] },
  image: "https://truepath406.com/images/google-profile.webp",
  serviceType: "Google Business Profile optimization",
  category: "Google Business Profile consulting",
  description: "Trevor Riggs of True Path Digital helps Missoula service businesses review and correct Google Business Profiles, from service categories to phone numbers and booking links.",
  areaServed: [
    { "@type": "City", name: "Missoula", containedInPlace: { "@type": "State", name: "Montana" } },
    { "@type": "State", name: "Montana" },
  ],
  audience: {
    "@type": "Audience",
    audienceType: "Owner-operated local service businesses",
  },
};

const methodologySteps = [
  {
    title: "Match your categories to the jobs you do",
    desc: "Suppose your shop does a lot of brake work and you’d like more of it. I’ll see which categories fit the business, whether brake service is listed and where a driver can read about it on your site.",
    icon: <Search className="w-6 h-6 text-primary" />
  },
  {
    title: "Correct your phone number, hours and service area",
    desc: "I’d call the number from another phone. Then we’ll check the business name, hours, holiday schedule, address or service area, website and appointment links against what your office tells callers.",
    icon: <MapPin className="w-6 h-6 text-primary" />
  },
  {
    title: "Describe your services in customers’ words",
    desc: "If your office calls it a changeout and your customers ask for a new furnace, put “furnace replacement” where they’ll see it. I’ll go through the service descriptions with you before we change them.",
    icon: <Wrench className="w-6 h-6 text-primary" />
  },
  {
    title: "Check for duplicate listings and suspension risks",
    desc: "Did your shop move? Did somebody set up a new listing when the old one was still there? I’ll check the names, addresses, categories and any verification notices before recommending a change.",
    icon: <ShieldAlert className="w-6 h-6 text-primary" />
  },
  {
    title: "Ask for an honest review after the job",
    desc: "Pick a point when the job is finished and decide who asks. We can use a direct link or a QR code. Give every customer the same chance to leave honest feedback, without a reward or a suggested rating.",
    icon: <MessageSquare className="w-6 h-6 text-primary" />
  },
  {
    title: "Reply without sharing customer details",
    desc: "You may know exactly which job a review is about. Everybody reading it doesn’t need to know. I’ll help you answer what you can in public and take the details back to the customer.",
    icon: <CheckCircle2 className="w-6 h-6 text-primary" />
  },
  {
    title: "Show customers your team and your work",
    desc: "A picture of the entrance can be more useful than another picture of your sign, especially if the driveway is hard to find. We’ll choose real photos of the shop, crew and jobs you want people to see.",
    icon: <Search className="w-6 h-6 text-primary" />
  },
  {
    title: "Check for misleading listings on the map",
    desc: "If a listing appears to use a false location or a misleading name, I’ll check Google’s rules and document what we can verify. I can help report a violation. Google decides what happens to it.",
    icon: <AlertTriangle className="w-6 h-6 text-primary" />
  },
  {
    title: "Find conflicts between Google and your website",
    desc: "Your Google listing says you go to Florence. Your website says you stop at Lolo. Which one is right? I’ll go through both with you and fix the one that’s wrong.",
    icon: <RefreshCw className="w-6 h-6 text-primary" />
  },
  {
    title: "See what people searched for and clicked",
    desc: "We’ll compare the searches Google shows us, clicks to call and clicks to your site with your own phone log and schedule for the same dates. Google’s profile numbers can include paid and unpaid activity.",
    icon: <BarChart3 className="w-6 h-6 text-primary" />
  }
];

export default function GoogleProfilePage() {
  return (
    <>
      <PageSchema path={serviceLinks.profile.href} name={serviceSchema.name} description={serviceSchema.description}
        parent={{ href: "/services", name: "Services" }} entity={serviceSchema} image={serviceSchema.image} questions={faqs} />
      <div className="noise-overlay" style={{ width: "100%" }} />
      <Header overHero />
      <main className="montana">
        <ServiceHero
          category="Local search · Lolo, MT"
          title={<>Google Business Profile <em>help in Missoula.</em></>}
          image="/images/google-profile.webp"
          alt="Service technician checking a business listing on a phone"
          action="Request a profile review"
          note={<>15 minutes by phone. I’ll tell you what I’d fix first and what I’d charge to do it.<br />
            <span className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-primary">
              <a href="#compare-searches">Try two Missoula searches</a>
              <a href="#profile-access">Can’t edit your listing?</a>
            </span>
          </>}
        >
          I’m Trevor Riggs with True Path Digital. If you show up when you Google your shop but disappear when you search for a job you do every day, I’ll check your listing and the page it sends customers to.
        </ServiceHero>

        <aside aria-labelledby="benchmark-proof-heading" className="paper mist stretch pb-0">
          <Road bend="pass" />
          <div className="mx-auto grid max-w-[1400px] items-center gap-9 border-b border-muted-border pb-14 md:pb-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <p className="mb-5 text-xs uppercase tracking-widest text-primary">Benchmark Automotive Service</p>
              <h2 id="benchmark-proof-heading" className="font-serif text-4xl leading-tight tracking-tight text-balance">How do you find a new shop if you don’t know its name?</h2>
              <p className="mt-4 leading-relaxed text-muted-text">When I went through Benchmark Automotive Service’s Google listing in Missoula, some categories and business details were incomplete. I corrected them, cleaned up the other listings and rebuilt the shop’s website.</p>
              <p className="mt-4 leading-relaxed text-muted-text">If you handed me that report, I’d flip right past the 99 clicks and look at the search terms. “Mechanic,” “oil change service” and “auto repair missoula” all brought up the shop. You could find Benchmark without ever having heard of them.</p>
              <Link href="/work#benchmark-automotive-service" className="mt-5 inline-block font-medium text-primary underline underline-offset-4">See the Benchmark project and reports</Link>
            </div>
            <div>
              <dl className="grid grid-cols-3 gap-3 border-y border-muted-border py-6 [overflow-wrap:anywhere]">
                {[["99", "Call-button clicks"], ["55", "Website clicks"], ["160", "Direction requests"]].map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse justify-end gap-2">
                    <dt className="text-sm text-muted-text md:text-base">{label}</dt>
                    <dd className="font-serif text-4xl text-primary md:text-6xl">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm leading-relaxed text-muted-text">
                Benchmark’s Google Business Profile Performance, September 1 to November 30, 2026. Reviewed December 9, 2026. I can’t tell you how many <a href="https://support.google.com/business/answer/9918094" className="underline underline-offset-4">call-button clicks</a> turned into repair orders or how many clicks the cleanup added.
              </p>
              <p className="mt-4 leading-relaxed">How many of your last ten inquiries made it onto your schedule? Grab your call log and calendar and <Link href="/missoula#inquiries" className="text-primary underline underline-offset-4">try the booking rate calculator</Link>.</p>
            </div>
          </div>
        </aside>

        <section id="compare-searches" aria-labelledby="compare-heading" className="stretch paper mist scroll-mt-20 pb-0">
          <Road bend="river" />
          <div className="grid items-center gap-8 border-b border-muted-border pb-14 md:pb-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <p className="mb-5 text-xs uppercase tracking-widest text-primary">Missoula · December 5, 2026</p>
              <h2 id="compare-heading" className="font-serif text-4xl leading-tight tracking-tight text-balance">Who shows up for the work you want?</h2>
              <p className="mt-4 leading-relaxed text-muted-text">I looked up furnace repair in Missoula. Then I tried AC repair. Same browser, same town. Elite Heating and Air made the first three map results for AC repair. I didn’t see them in the first three for furnaces, even though they have a whole page about fixing them.</p>
              <p className="mt-4 leading-relaxed text-muted-text">So when somebody tells me “We’re nowhere on Google,” my first question is “What did you type in?” <Link href="/missoula#missoula-searches" className="underline underline-offset-4 hover:text-primary">See the six results side by side</Link>.</p>
            </div>
            <div className="min-w-0 border-t-4 border-primary bg-white/65 p-5 sm:p-9">
              <h3 className="font-serif text-3xl tracking-tight">Try it from your end of town.</h3>
              <p className="mt-2 leading-relaxed text-muted-text">Use my searches or type in two jobs you do. Keep the town the same. Each search opens Google in a new tab.</p>
              {["furnace repair", "AC repair"].map((job, index) => (
                <form key={job} action="https://www.google.com/search" method="get" target="_blank" rel="noopener noreferrer" className="mt-5">
                  <label htmlFor={`job-${index}`} className="text-sm font-medium">Search {index + 1}</label>
                  <div className="mt-1 flex items-center border-b border-muted-border focus-within:border-primary">
                    <textarea id={`job-${index}`} name="q" rows={2} required maxLength={120} defaultValue={`${job} Missoula Montana`} className="min-w-0 flex-1 resize-y py-3 pr-2 [field-sizing:content]" />
                    <button type="submit" aria-label={`Open search ${index + 1} in Google in a new tab`} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 cursor-pointer text-primary hover:underline">
                      <span className="hidden sm:inline">Search</span><ArrowUpRight size={20} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              ))}
              <p className="mt-6 text-sm leading-relaxed text-muted-text">Compare the first three businesses in the map section, skipping ads. Your list may differ from mine. One search won’t tell you why a shop is missing.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="profile-review-heading" className="paper mist stretch">
          <Road bend="river" />
          <div className="mx-auto w-full max-w-[1304px]">
            <h2 id="profile-review-heading" className="max-w-3xl font-serif font-medium text-[clamp(2rem,3.5vw,3rem)] leading-tight mb-10">Where would you lose me as a customer?</h2>
            <div className="grid md:grid-cols-2 gap-y-7 gap-x-14 text-muted-text leading-relaxed">
              <p><strong className="mb-2 block font-serif text-2xl font-medium text-foreground">My water heater just quit.</strong> Say I’m at home in Lolo and I need a water heater replaced. I found your plumbing company on Google. Can I tell from your listing whether you do that work and whether you’ll come out here?</p>
              <p><strong className="mb-2 block font-serif text-2xl font-medium text-foreground">Google says you’re open.</strong> It’s Saturday. I hit the call button and your recording tells me you’ll be back Monday. If you’ve got a guy on call, how was I supposed to get ahold of him?</p>
              <p><strong className="mb-2 block font-serif text-2xl font-medium text-foreground">I tried your website.</strong> The link took me to a page about bathroom remodels. I’m going back to the map to call the next plumber.</p>
              <p><strong className="mb-2 block font-serif text-2xl font-medium text-foreground">Here’s what I’d check with you.</strong> I’ll pull up that search on my phone, call the number and follow the link. If you only take emergency calls on Saturdays, let’s make sure a customer can find that number while they still need you.</p>
            </div>
            <details className="mt-12 border-t border-muted-border pt-6">
              <summary className="cursor-pointer font-serif text-2xl font-medium text-foreground">What else can you help me with?</summary>
              <p className="max-w-3xl mt-6 text-muted-text leading-relaxed">You might only need the Saturday number fixed. Or you might have two listings for the same shop and no idea who owns the old one. I’ll show you what I found and what I’d charge before you decide.</p>
              <div className="mt-8 grid md:grid-cols-2 gap-8">
                {methodologySteps.map((step) => (
                  <div key={step.title} className="flex gap-5">
                    <div className="flex-shrink-0 mt-1">{step.icon}</div>
                    <div><h3 className="font-serif text-xl font-medium mb-3">{step.title}</h3><p className="text-muted-text leading-relaxed">{step.desc}</p></div>
                  </div>
                ))}
              </div>
            </details>
            <p className="max-w-3xl mt-8 leading-relaxed text-muted-text">Start with a <Link href={profileAuditLink.href} className="underline underline-offset-4 hover:text-primary">free Google Business Profile audit</Link>. If the listing looks right, <Link href={reviewLink.href} className="underline underline-offset-4 hover:text-primary">compare reviews with nearby competitors</Link>. If your staff still searches for the link after every job, <Link href={qrLink.href} className="underline underline-offset-4 hover:text-primary">make a reusable review link and QR code</Link>.</p>
            <p className="max-w-3xl mt-4 text-muted-text">Did someone leave you a review for a job you never did? <Link href="/insights/wrong-google-review-business-reputation" className="underline underline-offset-4 decoration-primary hover:text-primary">Here’s what I’d check before replying</Link>.</p>
            <p className="max-w-3xl mt-4 leading-relaxed text-muted-text">If you’re working on this yourself, here’s <Link href="/insights/google-profile-is-killing-your-local-visibility" className="underline underline-offset-4 decoration-primary hover:text-primary">how I check a missing service on Google Maps</Link>. You can also <a href="/downloads/google-business-profile-website-planning-map.png" className="underline underline-offset-4 decoration-primary hover:text-primary">open the website planning map</a> to see which page should answer each customer question.</p>
          </div>
          <Ridgeline horizon="pine" />
        </section>

        <section id="profile-access" aria-labelledby="access-heading" className="stretch scroll-mt-20">
          <Road bend="pass" />
          <div className="mx-auto w-full max-w-[1304px] grid md:grid-cols-2 gap-10 md:gap-20">
            <div>
              <h2 id="access-heading" className="font-serif text-4xl font-medium mb-5">Can you see your listing but can’t change it?</h2>
              <p className="text-muted-text leading-relaxed">First, check which Google account you’re signed into. If the person who set up your listing left the company, I’d find out who owns the existing profile before anybody creates another one.</p>
              <p className="mt-4 text-muted-text leading-relaxed">I can look at the public listing with you and help you make sense of the notice you received. Keep your password and verification codes to yourself. Google makes the call on access and reinstatement.</p>
            </div>
            <ul className="divide-y divide-muted-border border-y border-muted-border leading-relaxed text-muted-text">
              <li className="py-5"><a href="https://support.google.com/business/answer/4566671?hl=en" className="text-primary underline underline-offset-4">Request ownership through Google</a> if someone else controls the listing. If you go to customers and have no storefront, follow the service-area instructions.</li>
              <li className="py-5"><a href="https://support.google.com/business/answer/7107242?hl=en" className="text-primary underline underline-offset-4">Check Google’s verification steps</a> if you see “Get verified.” Google chooses the methods available to you.</li>
              <li className="py-5"><a href="https://support.google.com/business/answer/4569145?hl=en" className="text-primary underline underline-offset-4">Read Google’s appeal instructions</a> if the profile was suspended. Check the reason and gather your supporting documents before you start.</li>
            </ul>
          </div>
        </section>

        <Questions title="What to expect from a profile review" items={faqs}>
          <p className="mt-5 text-muted-text leading-relaxed">I can meet you at your business in Missoula, Lolo, Hamilton or Polson by appointment. I work remotely across Montana. The review covers your Google listing. It doesn’t include paid ads.</p>
          <p className="text-muted-text leading-relaxed mb-12">The work follows Google’s <a href="https://support.google.com/business/answer/3038177?hl=en" className="underline underline-offset-4 hover:text-primary">business representation guidelines</a>, <a href="https://support.google.com/business/answer/7091?hl=en" className="underline underline-offset-4 hover:text-primary">local ranking guidance</a>, and <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=en" className="underline underline-offset-4 hover:text-primary">review policies</a>. See its <a href="https://support.google.com/business/answer/9918094?hl=en" className="underline underline-offset-4 hover:text-primary">performance definitions</a> for what profile interactions measure.</p>
        </Questions>
        <ReviewInvite title="Which search did you expect to show up for?" action="Request a profile review"
          secondary={<a href="tel:+14068806992" className="py-3 text-center text-primary underline underline-offset-4">Call Trevor at (406) 880-6992</a>}>
          Send me the words you typed and your business name or <a href="mailto:trevor@truepath406.com" className="underline underline-offset-4">email me your Maps link</a>. I’ll email you to set up a 15-minute call. If the problem is getting into your listing, tell me what Google is asking you to do.
        </ReviewInvite>
      </main>
      <Footer compact />
    </>
  );
}
