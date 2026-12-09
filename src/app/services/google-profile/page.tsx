"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import ScrollImage from "@/components/ScrollImage";
import { useLeadDrawer } from "@/context/LeadDrawerContext";
import { serializeJsonLd } from "@/lib/json-ld";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Search, CheckCircle2, ShieldAlert, BarChart3, AlertTriangle, Wrench, RefreshCw, MessageSquare } from "lucide-react";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does Google Business Profile optimization include?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "I check categories, services, business details, service areas, reviews, photos, and the link to your website. The work depends on what is wrong or missing. A profile with an incorrect category needs a different fix from one that gets attention but sends customers to a confusing website. We agree on the cleanup scope after the initial review."
      }
    },
    {
      "@type": "Question",
      "name": "How can my business rank better on Google Maps in Missoula?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start with accurate business information, categories that match your work, useful service details, and honest customer reviews. Your website should clearly explain the same services and where you provide them. Google says local results mainly depend on relevance, distance, and popularity. I can improve the information customers and Google have to work with, but I cannot change where the searcher is or guarantee a Map Pack position."
      }
    },
    {
      "@type": "Question",
      "name": "How long does Google Business Profile optimization take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Timing depends on the issues, access to the profile, business documentation, and whether Google requires verification. I explain the work and timing after the review. Completing the cleanup and seeing a change in rankings are different milestones. Google controls when changes appear and how the business ranks."
      }
    },
    {
      "@type": "Question",
      "name": "How much does Google Business Profile optimization cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The scope determines the price. Correcting business details is different from organizing services, building a review process, or resolving a verification issue. Start with a 15-minute Google Business Profile review. I’ll identify the priorities and explain the proposed work and cost before cleanup begins."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need a physical storefront?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Eligible businesses that travel to customers can have a service-area profile. If customers are not served at your address, the address should be hidden. A home-based plumber or cleaner does not need to rent a storefront just to have a profile. The business still has to meet Google’s eligibility rules; a mailbox or virtual office is not a substitute for an eligible business location."
      }
    },
    {
      "@type": "Question",
      "name": "Will adding more service areas make me rank across Montana?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Listing a town does not guarantee visibility there. Use the areas where you actually take jobs. Distance from the searcher still matters, along with relevance and popularity. I check whether your profile and website describe the same operating area, rather than adding cities you do not serve or creating duplicate profiles for each town."
      }
    },
    {
      "@type": "Question",
      "name": "Can you remove negative reviews or competitor listings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Google decides what gets removed. An honest negative review is not removable simply because a business dislikes it. If a review or listing appears to violate a specific policy, I can help document the issue and use the appropriate reporting process. There is no promise of removal. For legitimate feedback, a calm response and a fair process for inviting honest reviews are more useful."
      }
    },
    {
      "@type": "Question",
      "name": "How many Google reviews do I need?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "There is no universal target. Compare your profile with businesses providing the same service in your actual market, then build a repeatable process for requesting honest feedback from customers. Google says more reviews and positive ratings can help local ranking. Do not buy reviews, offer rewards, or send invitations only to people expected to leave a positive review."
      }
    },
    {
      "@type": "Question",
      "name": "How does my website support my Google Business Profile?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A customer should be able to confirm the service, coverage area, and next step after clicking through. I check for matching business details, clear service pages, and a working contact route. You do not need a separate page for every keyword or every town. Each page should answer a real customer question and describe work you actually offer."
      }
    },
    {
      "@type": "Question",
      "name": "Can you help if my profile has been suspended?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "I can review possible policy and verification issues, including the name, address, eligibility, duplicates, and supporting documentation. The next step depends on the cause. Google controls reinstatement, so I cannot guarantee approval or a recovery date. Bring the suspension notice to the review before making repeated profile changes or creating another listing."
      }
    }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://truepath406.com/services/google-profile#service",
  name: "Google Business Profile Optimization",
  url: "https://truepath406.com/services/google-profile",
  provider: {
    "@id": "https://truepath406.com/#business",
  },
  image: "https://truepath406.com/images/google-profile.webp",
  serviceType: "Local Search Optimization",
  category: "Google Business Profile consulting",
  description: "Google Business Profile review and optimization for Missoula and Montana service businesses: categories, business details, services, honest review processes, and website alignment.",
  areaServed: [
    { "@type": "City", name: "Missoula" },
    { "@type": "State", name: "Montana" },
  ],
  audience: {
    "@type": "Audience",
    audienceType: "Owner-operated local service businesses",
  },
};

const methodologySteps = [
  {
    title: "Comprehensive Category and Service Audit",
    desc: "I review your primary category, secondary categories, listed services, service areas, business description, and profile structure. I compare the setup with the services you actually provide, the language customers use, your website content, your strongest local competitors, and Google eligibility requirements. The goal is to make the profile more accurate, focused, and relevant.",
    icon: <Search className="w-6 h-6 text-primary" />
  },
  {
    title: "Business Information Cleanup",
    desc: "I check the core information customers and Google rely on, including business name, address or hidden-address setup, phone number, website link, hours, holiday hours, service areas, appointment links, opening date, and attributes. Incorrect or inconsistent information gets corrected where possible.",
    icon: <MapPin className="w-6 h-6 text-primary" />
  },
  {
    title: "Service and Description Improvements",
    desc: "I rewrite or organize the profile information so customers can quickly understand what you do, who you serve, where you work, what types of jobs you handle, and what makes the business credible. This is written for real customers first. It should be clear and useful, not stuffed with awkward keywords.",
    icon: <Wrench className="w-6 h-6 text-primary" />
  },
  {
    title: "Profile Cleanup and Suspension Risk Review",
    desc: "I look for profile elements that may create unnecessary risk, including keyword-stuffed names, duplicate listings, ineligible addresses, incorrect storefront settings, unrealistic service areas, conflicting business information, or unsupported categories. The goal is to reduce avoidable risk and keep information aligned with Google guidelines.",
    icon: <ShieldAlert className="w-6 h-6 text-primary" />
  },
  {
    title: "Review Generation System",
    desc: "I help put a neutral review invitation into your normal job-completion process. That can include a direct review link, QR code, invitation wording, timing, and a person responsible for sending it. Ask for honest feedback without rewards, pressure, suggested review text, or filtering out customers who may be unhappy.",
    icon: <MessageSquare className="w-6 h-6 text-primary" />
  },
  {
    title: "Review Response Guidance",
    desc: "Responding to reviews shows customers that someone is paying attention. I can help create a practical response process that keeps replies professional, specific, and consistent without making them sound automated. Replies should address the feedback without repeating private customer or job details.",
    icon: <CheckCircle2 className="w-6 h-6 text-primary" />
  },
  {
    title: "Photo and Profile Content Plan",
    desc: "Customers want to see evidence that the business is real. I help identify the types of photos and updates that are most useful: team members, service vehicles, equipment, completed work, before-and-afters, shop photos, job-site images. The goal is not to post every day, but to maintain a profile that looks current and credible.",
    icon: <Search className="w-6 h-6 text-primary" />
  },
  {
    title: "Competitor and Spam Review",
    desc: "I review the local map results for suspicious listings, duplicates, false locations, or obvious business-name violations. When there is a reasonable basis for a report, I document the issue and use the appropriate Google reporting process. I do not promise Google will remove every listing, and reports need specific policy grounds.",
    icon: <AlertTriangle className="w-6 h-6 text-primary" />
  },
  {
    title: "Website and Profile Alignment",
    desc: "I compare the profile with the company website to identify gaps that may weaken local relevance or customer confidence. That includes missing service pages, weak location info, conflicting contact details, poor internal linking, or generic titles. When the website does not support what the profile claims, I show you what needs to be strengthened.",
    icon: <RefreshCw className="w-6 h-6 text-primary" />
  },
  {
    title: "Tracking and Conversion Review",
    desc: "I review the available profile search terms, call-button clicks, website clicks, and other relevant interactions. A call-button click is not proof of an answered call or a booked job. We compare those signals with your inquiry and job records where available. Business Profile performance can include activity from Google Ads as well as organic results.",
    icon: <BarChart3 className="w-6 h-6 text-primary" />
  }
];

export default function GoogleProfilePage() {
  const { openDrawer } = useLeadDrawer();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }}
      />
      <div className="noise-overlay" style={{ width: "100%" }} />
      <Header />
      <main className="flex-1 w-full overflow-x-clip pt-32 relative z-10">

        {/* Hero Section */}
        <section className="relative flex flex-col justify-center px-6 md:px-12 pt-8 pb-16 md:pt-12 md:pb-24">
          <div className="mx-auto w-full max-w-[1400px] grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col justify-center"
            >
              <motion.div variants={itemVariants} className="text-sm font-medium uppercase tracking-widest text-primary mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-primary"></span> Based in Lolo, Montana
              </motion.div>

              <h1 className="max-w-3xl font-serif font-medium text-[clamp(2.5rem,4.2vw,4rem)] leading-[1.08] tracking-tight">
                <motion.span variants={itemVariants} className="block text-foreground">Google Business Profile</motion.span>{" "}
                <motion.span variants={itemVariants} className="block text-primary">Optimization in Missoula.</motion.span>
              </h1>

              <motion.div variants={itemVariants} className="mt-8 flex flex-col items-start gap-8">
                <p className="max-w-xl text-[clamp(1.125rem,1.4vw,1.25rem)] leading-relaxed text-muted-text">
                  People can find your business by name on Google Maps. But can they find you for the work you want more of? For an HVAC company, that might mean “furnace repair in Missoula.” I wouldn’t start by adding more categories. I’d start with the job you want more calls for.
                </p>

                <p className="max-w-xl text-lg leading-relaxed text-muted-text">I’m Trevor Riggs with True Path Digital, based in Lolo and serving Missoula. I help service-business owners correct problems with their Google Business Profile, including inaccurate business details, incorrect categories, and problems with the page customers reach from the listing. I’ll tell you what I’d fix first.</p>

                <Button onClick={() => openDrawer()} variant="primary" className="max-w-full h-auto min-h-14 py-4 px-5 sm:px-10 text-left">
                  Request a 15-minute Google Business Profile review
                </Button>
                <p className="max-w-xl text-sm leading-relaxed text-muted-text">Tell me what needs fixing or what kind of work you want more of in the form. I’ll email you to set up a time. If there’s work to do after the call, I’ll explain the scope and cost before you decide. <span className="block mt-2">No website yet? <a href="mailto:trevor@truepath406.com" className="underline underline-offset-4 hover:text-primary">Email me your Google Maps link</a>.</span></p>
              </motion.div>
            </motion.div>

            <aside aria-labelledby="benchmark-proof-heading" className="lg:col-span-2 border-t border-muted-border pt-8 md:pt-10 text-muted-text">
              <div className="max-w-3xl">
                <h2 id="benchmark-proof-heading" className="font-serif text-2xl text-foreground mb-4">What we fixed for a Missoula repair shop.</h2>
                <p className="leading-relaxed">Benchmark Automotive Service is a Missoula repair shop. Its categories and business details on Google were incomplete. I corrected those, cleaned up its local listings, and rebuilt the website.</p>
                <p className="mt-4 leading-relaxed">Between September 1 and November 30, 2026, Benchmark’s Google Business Profile recorded 99 call-button clicks, 55 website clicks, and 160 direction requests. The profile also appeared for service searches including “mechanic,” “oil change service,” and “auto repair missoula.”</p>
                <p className="mt-3 text-sm leading-relaxed">Source: Benchmark’s Google Business Profile Performance, reviewed December 9, 2026. <a href="https://support.google.com/business/answer/9918094" className="underline underline-offset-4 hover:text-primary">Call-button clicks</a> measure clicks on the call button, not completed calls or booked jobs. These figures describe activity during that period; they do not establish an increase caused by the cleanup.</p>
                <p className="mt-4 leading-relaxed">Look at its <a href="https://www.benchmarkmissoula.com/services/electrical-diagnostics" className="underline underline-offset-4 hover:text-primary">electrical diagnostics page</a>. If your battery keeps dying, it tells you what the shop can check and how to request an appointment. You don’t have to know what’s wrong with the car to know who to call.</p>
                <p className="mt-4 leading-relaxed">In one ChatGPT response to a search for electrical repair help in Missoula, Benchmark was recommended as a “diagnostic-first alternative.” This is one observed result; it doesn’t establish a lasting ranking or which changes led to the recommendation.</p>
                <Link href="/work" className="inline-block mt-4 underline underline-offset-4 hover:text-primary">See the Benchmark project</Link>
              </div>
            </aside>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="hidden w-full lg:block lg:col-start-2 lg:row-start-1 lg:h-[70vh]"
            >
              <ScrollImage
                src="/images/google-profile.webp"
                alt="Service technician checking a business listing on a phone"
                title="Google Business Profile optimization for local service businesses in Missoula, Montana"
                containerClassName="w-full h-full"
                priority
              />
            </motion.div>

          </div>
        </section>

        <section aria-labelledby="profile-review-heading" className="border-y border-muted-border bg-surface-alt px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto w-full max-w-[1400px]">
            <h2 id="profile-review-heading" className="max-w-3xl font-serif font-medium text-[clamp(2rem,3.5vw,3rem)] leading-tight mb-10">What I look at before changing your profile</h2>
            <div className="max-w-3xl space-y-7 text-muted-text leading-relaxed">
              <p><strong className="font-medium text-foreground">What job do you want more of?</strong> If you’re a plumber who wants more water heater replacements, we start there. I check whether your real services and categories reflect that work, and whether your website says you replace water heaters and where you take those jobs.</p>
              <p><strong className="font-medium text-foreground">Can a customer take the next step?</strong> I look at the page your profile sends people to on a phone. Can they confirm you do the work? Can they call the right number or request a job without hunting around?</p>
              <p><strong className="font-medium text-foreground">Is anything on the profile working against you?</strong> Wrong hours, an old number, a duplicate listing, or an address customers shouldn’t visit can cause real trouble. I look at those details before recommending changes. If there’s a verification or suspension notice, we start with the notice, not a new listing.</p>
              <p><strong className="font-medium text-foreground">What do your reviews tell a potential customer?</strong> I can help you set up a simple way to ask every customer for honest feedback and respond when a review needs a closer look. If a review appears to describe the wrong business, <Link href="/insights/wrong-google-review-business-reputation" className="underline underline-offset-4 decoration-primary hover:text-primary">here’s what I’d check before responding</Link>.</p>
            </div>
            <details className="mt-12 border-t border-muted-border pt-6">
              <summary className="cursor-pointer font-serif text-2xl font-medium text-foreground">What your Google Profile cleanup can include</summary>
              <p className="max-w-3xl mt-6 text-muted-text leading-relaxed">The initial review identifies priorities. Any cleanup is separately scoped and agreed with you. These are the areas that work can cover.</p>
              <div className="mt-8 grid md:grid-cols-2 gap-8">
                {methodologySteps.map((step) => (
                  <div key={step.title} className="flex gap-5">
                    <div className="flex-shrink-0 mt-1">{step.icon}</div>
                    <div><h3 className="font-serif text-xl font-medium mb-3">{step.title}</h3><p className="text-muted-text leading-relaxed">{step.desc}</p></div>
                  </div>
                ))}
              </div>
            </details>
            <p className="max-w-3xl mt-8 text-sm leading-relaxed text-muted-text">Working on this yourself? Use the <Link href="/insights/google-profile-is-killing-your-local-visibility" className="underline underline-offset-4 decoration-primary hover:text-primary">Google Business Profile optimization guide</Link> and its <a href="/downloads/google-business-profile-website-planning-map.png" className="underline underline-offset-4 decoration-primary hover:text-primary">30-page website planning map</a>. The map is an example structure, not a target page count.</p>
          </div>
        </section>

        <section aria-labelledby="audience-heading" className="px-6 py-16 md:px-12 md:py-24 bg-foreground text-background">
          <div className="mx-auto w-full max-w-[1400px] grid md:grid-cols-2 gap-10 md:gap-20">
            <div>
              <h2 id="audience-heading" className="font-serif text-3xl font-medium mb-6">Who I work with</h2>
              <p className="text-background/80 leading-relaxed">I’m based in Lolo and work with owner-operated service businesses in Missoula and across Montana: HVAC companies, plumbers, electricians, auto repair shops, and other businesses that depend on local calls. I meet with clients at their businesses in Lolo, Missoula, Hamilton, and Polson, and work remotely with businesses across Montana.</p>
            </div>
            <div>
              <h2 className="font-serif text-3xl font-medium mb-6">What a cleanup can’t promise</h2>
              <p className="text-background/80 leading-relaxed">Google controls local rankings. Accurate information, a useful website, and honest reviews give customers better reasons to consider you, but no cleanup can promise a particular position or a fixed number of calls.</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto w-full max-w-4xl">
            <h2 className="font-serif text-[clamp(2.5rem,4vw,3.5rem)] font-medium leading-tight mb-16 text-center">
              Questions About Google Business Profile Optimization
            </h2>
            <p className="text-muted-text leading-relaxed mb-12">The work follows Google’s <a href="https://support.google.com/business/answer/3038177?hl=en" className="underline underline-offset-4 hover:text-primary">business representation guidelines</a>, <a href="https://support.google.com/business/answer/7091?hl=en" className="underline underline-offset-4 hover:text-primary">local ranking guidance</a>, and <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=en" className="underline underline-offset-4 hover:text-primary">review policies</a>. See its <a href="https://support.google.com/business/answer/9918094?hl=en" className="underline underline-offset-4 hover:text-primary">performance definitions</a> for what profile interactions measure.</p>
            <div className="space-y-12">
              {faqSchema.mainEntity.map((faq, idx) => (
                <div key={idx} className="border-b border-muted-border pb-10">
                  <h3 className="font-serif text-2xl font-medium text-foreground mb-4">
                    {faq.name}
                  </h3>
                  <p className="text-muted-text text-lg leading-relaxed">
                    {faq.acceptedAnswer.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="border-t border-muted-border bg-foreground text-background py-24 px-6 md:px-12 text-center">
          <div className="mx-auto w-full max-w-3xl flex flex-col items-center">
            <h2 className="font-serif font-medium text-[clamp(2.5rem,4.5vw,4rem)] leading-tight mb-6">
              Start With a Google Profile Review
            </h2>
            <p className="text-background/80 text-lg leading-relaxed mb-10 max-w-xl">
              Tell me what’s wrong with your Google listing, or which service you want more calls for. We’ll start with a 15-minute Google Business Profile review. I’ll email you to arrange a time and explain what I’d check first. Any cleanup is separate work with an agreed scope and cost.
            </p>
            <Button onClick={() => openDrawer()} variant="light" className="max-w-full h-auto min-h-14 py-4 px-5 sm:px-10">
              Request a 15-minute Google Business Profile review
            </Button>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
