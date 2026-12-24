import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { ArrowDown, ArrowRight, Check, MailCheck, ClipboardList, Wrench } from "lucide-react";
import { MountainSky, RangeLabel, Ridgeline, Road } from "@/components/Landscape";
import { ReviewInvite } from "@/components/ServiceSections";
import DrawerButton from "@/components/DrawerButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageSchema from "@/components/PageSchema";
import { auditServiceSchema } from "@/lib/marketing-audit";
import styles from "./audit.module.css";

const price = "$" + auditServiceSchema.offers.price;
const title = price + " Marketing Audit for Local Service Businesses";
const description = "Trace Google and AI searches to calls and bookings. Get two verified fixes and a written 90-day plan for " + price + " once. No monthly commitment.";
const photo = "/images/true-path-mountain-road.webp";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/marketing-audit" },
  openGraph: { title, description, url: "/marketing-audit", type: "website", images: [photo] },
  twitter: { title, description, card: "summary_large_image", images: [photo] },
};

const deliverables = [
  "Dated Google and AI search findings",
  "A comparison with three local competitors",
  "A list of ways to help customers find you and contact you, in order of priority",
  "Two fixes we agree on, completed and tested",
  "A written 90-day action plan",
  "A 30-minute call to review it together",
];

const checks = [
  ["Can a customer find you?", "I’ll check up to ten searches customers use, like “furnace replacement Great Falls,” across Google’s unpaid results, Maps and relevant AI tools like AI Overviews and ChatGPT Search. You’ll see where you showed up and which pages or sources came up."],
  ["What do three local competitors tell them?", "I’ll compare your listing and website with three businesses competing for that job nearby. You’ll see what a homeowner can learn from them that’s hard to find on your site."],
  ["Does your service page answer their questions?", "Do you replace furnaces in their town? How do they get an estimate? I’ll flag missing pages and point out where a few words on an existing page could clear things up."],
  ["Can they reach your office?", "I’ll try your website on a phone and a computer. I’ll check the call buttons, forms and appointment requests, then confirm with your office where test requests land."],
  ["Did the job get booked?", "If you share call, estimate and booking records, I’ll match inquiries to the calendar. You’ll see which jobs booked, which estimates are still open and where the records stop."],
];

const example = [
  { icon: ClipboardList, label: "Check", text: "I request a furnace replacement estimate on my phone and pick Friday morning. The screen says “You’re booked.” Your office has nothing on the calendar. We trace my test request to the repair inbox. The person who schedules estimates never got it." },
  { icon: Wrench, label: "Fix", text: "We agree on two changes. First, I set the form to send replacement requests straight to your estimator and keep repair requests with dispatch. Second, I change the message to say “We got your request for Friday morning. We’ll call to confirm a time.”" },
  { icon: MailCheck, label: "Retest", text: "I send one replacement request and one repair request. Your estimator checks that the phone number and preferred time came through. Dispatch confirms it got only the repair. I save the confirmation screen and both delivery checks so you can see what worked." },
];

const questions = [
  ["Do you need access to Google Search Console?", "No. If you have it, I can check which searches brought people to your site. Without it, I can still check public results and test your website. Without call or booking records, I can’t say how many jobs you lost or why."],
  ["What counts as one fix?", "One small change, like repairing a broken link, correcting a service area on an existing page or making the phone number easy to tap. We’ll agree on both fixes and confirm access first. They share three hours of implementation time. Rebuilds, account recovery, third-party verification and ad campaigns are outside the audit."],
  ["Do you guarantee rankings or more calls?", "No. I can verify that a form works. I can’t guarantee rankings, AI mentions, traffic, leads or booked jobs."],
  ["Do I have to sign up for monthly services?", "No. You pay " + price + " once. You can use the plan yourself, hand it to your developer or ask me to quote more work."],
];

const action = "Schedule a free 15-minute call";

export default function MarketingAuditPage() {
  return (
    <>
      <PageSchema path="/marketing-audit" name={title} description={description} entity={auditServiceSchema} image={photo}
        questions={questions.map(([name, text]) => ({ name, acceptedAnswer: { text } }))} />
      <Header overHero />
      <main className="montana">
        <section className={`stretch ${styles.opening}`}>
          <MountainSky />
          <Road bend="pass" />
          <div>
            <RangeLabel>Marketing audit for Montana service businesses</RangeLabel>
            <h1>Find where your next job is getting lost. <em>Then fix two of the problems.</em></h1>
            <p className={styles.description}>You tell me which jobs you’d take again. I’ll follow a customer from the first search to your office and, with your records, see what made it onto the schedule.</p>
            <p className={styles.price}><span>{price}</span> One payment. Two fixes included. No monthly commitment.</p>
            <div className={styles.actions}>
              <DrawerButton>{action}</DrawerButton>
              <a href="#audit-scope">How it works <ArrowDown aria-hidden="true" size={17} /></a>
            </div>
          </div>
          <section className={`paper ${styles.sheet}`}>
            <h2>What you get for {price}</h2>
            <ul>{deliverables.map(item => <li key={item}><Check aria-hidden="true" size={19} />{item}</li>)}</ul>
            <p>The price includes up to three hours to make both fixes combined. I’ll quote larger projects separately.</p>
          </section>
          <Ridgeline horizon="mist" />
        </section>

        <section id="audit-scope" className={`paper mist stretch ${styles.split}`}>
          <Road bend="river" />
          <div>
            <RangeLabel>Step 01</RangeLabel>
            <h2>Find where customers get stuck</h2>
            <p>Pick one service and one location or service area. Say your repair techs are booked solid, but your furnace install crew has Friday open.</p>
            <p>Before you buy more ads, look at the last few replacement estimates. If homeowners asked about install dates and nobody got back to them, I’d start there.</p>
            <Link href="/insights/home-service-booking">How to check your last 30 inquiries</Link>
          </div>
          <div>
            <ul className={styles.checks}>
              {checks.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
            </ul>
            <p><strong>You’ll get the evidence.</strong> I record what I saw, where and when. I keep possible explanations separate from verified problems. Maps and AI answers vary by location and time. One search is a snapshot.</p>
          </div>
        </section>

        <section className={`paper stretch ${styles.split}`}>
          <Road bend="valley" />
          <div>
            <RangeLabel>Step 02</RangeLabel>
            <h2>Agree on two fixes. I’ll make them and test both.</h2>
            <p>I’ll put the problems most likely to cost you the work you want at the top of the list. Together we’ll pick two small changes I can make with your approval and access.</p>
            <p>The three hours cover the fixes. The audit and review call are separate from that time. I’ll show you what changed and how I checked it.</p>
          </div>
          <figure className={styles.example}>
            <figcaption>Hypothetical example · Two fixes for one estimate form</figcaption>
            <ol>{example.map(({ icon: Icon, label, text }) => (
              <li key={label}><Icon aria-hidden="true" size={28} /><div><h3>{label}</h3><p>{text}</p></div></li>
            ))}</ol>
          </figure>
          <Ridgeline horizon="dusk" />
        </section>

        <section className={`twilight stretch ${styles.split}`}>
          <Road bend="pass" />
          <div>
            <RangeLabel>Great Falls Heating and Air</RangeLabel>
            <h2>No heat tonight or a new furnace next fall?</h2>
          </div>
          <div>
            <p>We put both options up front on the Great Falls Heating and Air website. A homeowner without heat can call right away. Someone planning a replacement can send a service request.</p>
            <p>We routed those requests to the office by email and set up tracking for successful form submissions.</p>
            <Link href="/work#great-falls-heating-air">See the Great Falls project <ArrowRight aria-hidden="true" size={17} /></Link>
          </div>
        </section>

        <section className={`paper mist stretch ${styles.split}`}>
          <Road bend="river" />
          <h2>Questions about the {price} audit</h2>
          <div>{questions.map(([name, text]) => (
            <details key={name}><summary>{name}</summary><p>{text}</p></details>
          ))}</div>
          <Ridgeline horizon="pine" />
        </section>
        <ReviewInvite title="Which job would you take again tomorrow?" action={action}>
          Tell me what you’d like more of and where you work. I’ll email you to set up a free 15-minute call. We’ll figure out whether the audit makes sense before you spend anything.
        </ReviewInvite>
      </main>
      <Footer compact />
    </>
  );
}
