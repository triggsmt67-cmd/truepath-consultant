import { serviceLinks } from "@/lib/site-links";
import { Ridgeline, Road } from "@/components/Landscape";
import Link from "@/components/SiteLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ServiceHero, ReviewInvite, Questions } from "@/components/ServiceSections";
import PageSchema from "@/components/PageSchema";
import HandoffExample from "./HandoffExample";
import { Plus, CheckCircle2, Target, Search, ShieldCheck, Mail, LineChart, MessageSquare, ClipboardCheck, BellRing, PhoneCall, Workflow, Clock } from "lucide-react";

const faqs = [
  {
    "@type": "Question",
    "name": "What does your lead response and follow-up service include?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "We’ll take a call, form or estimate from your own business and follow it until we find the gap. That could mean getting missed calls onto one list, fixing where the form goes or setting a date to call back on a quote. I’ll set up the part we agree on and test it with you."
    }
  },
  {
    "@type": "Question",
    "name": "Will this bring me new leads?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "This is for the calls and requests you’re already getting. If the phone hardly rings, I’d check the number, where people are finding you and what they’re calling about before I sold you a follow-up system."
    }
  },
  {
    "@type": "Question",
    "name": "Do I need a new CRM or phone number?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "I’d look at what you’re paying for now. You may already have a callback list in your software that nobody’s using. For a small shop, a shared sheet might do the job. If something really does need to change, I’ll explain why first."
    }
  },
  {
    "@type": "Question",
    "name": "Can this work with Jobber, Housecall Pro, or ServiceTitan?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Let’s look at your account together. The same software can have different options depending on the plan and the phone setup. I’ll check what we can connect before I quote it."
    }
  },
  {
    "@type": "Question",
    "name": "How quickly should we respond to a new inquiry?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "What can you honestly tell a customer at 4:45 on Friday? Use that answer. Write down when the call came in and when a person first tried to get back to them. Keep the automatic reply separate."
    }
  },
  {
    "@type": "Question",
    "name": "How often should we follow up on an estimate?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "If the customer asked for a week to decide, give them the week. When you send the estimate, agree on a good time to talk again and write down what they’re still trying to decide."
    }
  },
  {
    "@type": "Question",
    "name": "Will customers receive automatic texts after every missed call?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Only if your phone service supports it and you have permission to send that message. We’ll check how someone can opt out and what happens when a text fails. There’s no reason a missed call should put anybody on a promotional list."
    }
  },
  {
    "@type": "Question",
    "name": "Who calls back if the person on the list is out?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "That’s worth figuring out before somebody takes a week off. We’ll pick a backup, agree on when the call goes to them and make sure they can see what you already told the customer."
    }
  },
  {
    "@type": "Question",
    "name": "How much does setup cost, and how long does it take?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "A callback list for one office and a setup that connects several phone lines, forms and crews are different jobs. We’ll use the first 15 minutes to see what you need. I’ll lay out the timing, my fee and any software or phone charges before you decide."
    }
  },
  {
    "@type": "Question",
    "name": "How will we know whether the system is helping?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Take the same number of recent inquiries before and after the change. How many waited past the time you promised? How many ended up on the schedule? Keep track of work you turned down because you were full. That matters when you compare the two periods."
    }
  }
];

const serviceSchema = {
  "@type": "Service",
  "@id": "https://truepath406.com/services/lead-response#service",
  name: serviceLinks.response.name,
  url: "https://truepath406.com/services/lead-response",
  provider: {
    "@id": "https://truepath406.com/#business",
  },
  image: "https://truepath406.com/images/lead-response.webp",
  serviceType: "Missed call response and estimate follow-up",
  category: "Lead response and follow-up consulting",
  description: "Trevor Riggs helps Montana service businesses decide who returns a missed call, when to follow up on an estimate and how to track which jobs get booked.",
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
    icon: <Search className="w-8 h-8 text-primary" />,
    title: "Trace a real inquiry from the first call",
    desc: "Pick the last person you meant to call back. Where would I look to see if anybody got ahold of them? That’s where we’ll start."
  },
  {
    icon: <Target className="w-8 h-8 text-primary" />,
    title: "Decide who calls back and who covers absences",
    desc: "If the person who normally answers takes Friday off, who has the list? We’ll pick a backup and make sure they can see the messages and take over."
  },
  {
    icon: <Workflow className="w-8 h-8 text-primary" />,
    title: "Keep calls and forms for one job together",
    desc: "A homeowner fills out a form at night and calls in the morning. I’d keep both messages with the same job so the second person answering can see what’s already happened."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Check whether you can take the job",
    desc: "Which town? What kind of work? Can it wait? We’ll agree on what the office needs to know before promising a time."
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-primary" />,
    title: "Put missed calls on a callback list",
    desc: "I’ll set up a reminder for the person returning the call. Where you have permission and the phone system supports it, we can also let the customer know when to expect a reply."
  },
  {
    icon: <Mail className="w-8 h-8 text-primary" />,
    title: "Confirm the form reached the right person",
    desc: "I’ll send a test through the website. You tell me whose inbox it landed in and what that person sees. Then we’ll check what the customer got back."
  },
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: "Tell after-hours callers when to expect a reply",
    desc: "If the next person who’ll see the message gets in Monday at eight, say that. Don’t leave the homeowner wondering whether somebody’s on the way."
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-primary" />,
    title: "Set a follow-up date for each estimate",
    desc: "Did the homeowner ask if you could finish before they leave town? Put that question beside the callback date. Sending another copy of the quote won’t answer it."
  },
  {
    icon: <PhoneCall className="w-8 h-8 text-primary" />,
    title: "Decide when to try again and when to stop",
    desc: "We’ll agree on how often to try and when to quit. If somebody answers, update the reminder. If they ask you to stop, stop."
  },
  {
    icon: <BellRing className="w-8 h-8 text-primary" />,
    title: "Send reminders for confirmed bookings",
    desc: "If your software sends reminders, we’ll check which appointment time it uses. Then we’ll move a test appointment and see if the old reminder still goes out."
  },
  {
    icon: <CheckCircle2 className="w-8 h-8 text-primary" />,
    title: "Ask for feedback when the job is done",
    desc: "If you’d like help asking for reviews, we’ll choose a point after the work is done to invite honest feedback from every customer. No incentives or picking just the happy ones."
  },
  {
    icon: <LineChart className="w-8 h-8 text-primary" />,
    title: "Track overdue replies and booked work",
    desc: "You should be able to open one list and see who’s waiting, who’s calling them and what got booked. I’ll help you set it up in a place your office already checks."
  }
];

export default function LeadResponsePage() {
  return (
    <>
      <PageSchema path={serviceLinks.response.href} name={serviceSchema.name} description={serviceSchema.description}
        parent={{ href: "/services", name: "Services" }} entity={serviceSchema} image={serviceSchema.image} questions={faqs} />
      <div className="noise-overlay" style={{ width: "100%" }} />
      <Header overHero />
      <main className="montana">
        <ServiceHero
          category="Lead response & follow-up"
          title={<>A missed call shouldn’t mean <em>a missed job.</em></>}
          image="/images/lead-response.webp"
          alt="Contractor checking a tablet beside a work truck at a job site"
          action="Request a 15-minute call"
          note={<>I’ll email you to arrange a time. <a href="#handoff-map">See the callback map and worksheet</a></>}
        >
          When everybody gets a copy of the message, who’s supposed to call back? I’ll help you sort that out for missed calls, website requests and open estimates, starting with the tools you already have.
        </ServiceHero>
        <div className="paper mist stretch">
          <Road bend="pass" />
          <HandoffExample />
          <Ridgeline horizon="pine" />
        </div>

        <section id="handoff-map" aria-labelledby="handoff-heading" className="stretch scroll-mt-24">
          <Road bend="river" />
          <div className="mx-auto w-full max-w-[1304px]">
            <div className="max-w-3xl mb-12">
              <p className="text-sm uppercase tracking-widest text-primary font-medium mb-5">Your callback list</p>
              <h2 id="handoff-heading" className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-tight font-medium mb-6">What happened to the last person who called?</h2>
              <p className="text-lg leading-relaxed text-muted-text">If your answer is “I think somebody got back to them,” open the call log. Let’s see how far we can get with what’s written down.</p>
            </div>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { title: "Log the request", text: "Keep the call and the form together if they’re about the same job. Write down how they found you." },
                { title: "Assign the callback", text: "Decide who will get back to the customer and who can step in if they’re busy." },
                { title: "Set a deadline", text: "What time did you tell the customer you’d call? Put that on the list." },
                { title: "Follow up", text: "Answer the question they left you. If they call first, clear the reminder." },
                { title: "Record the result", text: "Give “no reply yet” its own spot. You don’t know that you lost the job." },
              ].map((step, index) => (
                <li key={step.title} className="pt-5 border-t border-muted-border">
                  <p className="text-sm font-medium text-primary mb-5">0{index + 1}</p>
                  <h3 className="font-serif text-2xl font-medium mb-4">{step.title}</h3>
                  <p className="text-muted-text leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-9 twilight p-6 md:px-8 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
              <p className="font-medium">What if nobody takes the call?</p>
              <p className="text-foreground/85">Pass the message and the notes to the backup so the customer won’t have to start over.</p>
            </div>
            <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-16">
              <div>
                <h3 className="mb-3 font-serif text-2xl">When is the job booked?</h3>
                <p className="leading-relaxed text-muted-text">If I pick Tuesday at ten and your office still has to approve it, I’ve asked for a time. I’d count it as booked once we’ve agreed on the visit and it’s on your calendar.</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium mb-4">Download the callback map and worksheet</h3>
                <p className="text-muted-text leading-relaxed mb-5">Save the one-page map and use the blank handoff sheet to trace a recent inquiry. Keep customer details in your own approved system.</p>
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
                  <a href="/downloads/lead-response-handoff-map.png" className="underline underline-offset-4 hover:text-primary">Download the map (PNG)</a>
                  <a href="/downloads/lead-response-handoff-map.svg" className="underline underline-offset-4 hover:text-primary">Scalable map (SVG)</a>
                  <a href="/downloads/lead-response-handoff-sheet.csv" className="underline underline-offset-4 hover:text-primary">Blank handoff sheet (CSV)</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="paper mist stretch">
          <Road bend="pass" />
          <div className="mx-auto grid max-w-[1304px] items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
            <div>
              <p className="mb-5 text-xs font-medium uppercase tracking-widest text-primary">What I set up</p>
              <h2 className="font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-tight tracking-tight text-balance">Who handles missed calls, forms and open quotes?</h2>
              <p className="mt-5 leading-relaxed text-muted-text">I’m Trevor Riggs, based in Lolo and working with owner-operated service businesses in Missoula and across Montana. We start with the phone, forms and tools you already use.</p>
              <p className="mt-4 leading-relaxed text-muted-text">We’ll try it while the office is open, then see what happens if the usual person is out, a callback is late or the same customer calls twice.</p>
            </div>
            <div>
              {[
                { title: "Assign each new inquiry", steps: methodologySteps.slice(0, 4) },
                { title: "Respond to calls and forms", steps: methodologySteps.slice(4, 7) },
                { title: "Follow up until you know the outcome", steps: methodologySteps.slice(7) },
              ].map(({ title, steps }) => (
                <details key={title} className="group border-t border-muted-border last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-2xl tracking-tight group-open:text-primary hover:text-primary md:text-3xl">
                    {title}<Plus size={20} className="shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <ul className="space-y-7 pb-8">
                    {steps.map(({ title, desc, icon }) => (
                      <li key={title} className="flex gap-5">
                        <div aria-hidden="true">{icon}</div>
                        <div><h3 className="mb-2 font-medium">{title}</h3><p className="leading-relaxed text-muted-text">{desc}</p></div>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
          <Ridgeline horizon="dusk" />
        </section>

        <section aria-labelledby="measure-heading" className="stretch twilight">
          <Road bend="river" />
          <div className="max-w-[1304px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h2 id="measure-heading" className="font-serif text-3xl md:text-4xl font-medium mb-6">How many inquiries became jobs?</h2>
              <p className="text-lg text-muted-text leading-relaxed">Look at when the first call came in. If most of the calls you miss come in while the office is at lunch, try covering that hour. I’d want to see how many of those callers booked a job before I recommended a new phone system.</p>
            </div>
            <div className="text-muted-text leading-relaxed space-y-5">
              <p>Here’s how to <Link href="/insights/home-service-booking" className="text-foreground underline underline-offset-4 hover:text-primary">check your last 30 inquiries</Link>. If the trouble starts after you send a price, I’d go straight to <Link href="/insights/how-to-follow-up-on-an-estimate-before-it-goes-cold" className="text-foreground underline underline-offset-4 hover:text-primary">following up on an estimate</Link>.</p>
              <p>One thing I’d test before turning on text reminders is what happens when a customer replies STOP. For example, <a href="https://www.twilio.com/docs/messaging/tutorials/advanced-opt-out" className="text-foreground underline underline-offset-4 hover:text-primary">Twilio can tell your software that someone opted out</a>. I’d check that the next reminder actually stops.</p>
            </div>
          </div>
        </section>

        <Questions title="Setup costs, response times and your current tools" items={faqs}>
          <p className="leading-relaxed text-muted-text">What happens after hours, when a message fails, or when a customer asks you to stop?</p>
        </Questions>
        <ReviewInvite title="Who called but never got on the schedule?" action="Request a 15-minute call">
          Bring one missed call or open estimate. I’ll email you to arrange a time to look at what happened and what to try next. I’ll quote any setup work before you decide.
        </ReviewInvite>
      </main>
      <Footer compact />
    </>
  );
}
