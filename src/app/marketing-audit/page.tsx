import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { MountainSky, RangeLabel, Ridgeline, Road } from "@/components/Landscape";
import { ReviewInvite } from "@/components/ServiceSections";
import AuditSample from "../AuditSample";
import DrawerButton from "@/components/DrawerButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageSchema from "@/components/PageSchema";
import { auditServiceSchema } from "@/lib/marketing-audit";
import styles from "./audit.module.css";

const title = "$750 Marketing Audit for Service Businesses";
const description = "Your report says leads are up. Does the schedule agree? I’ll check your calls and estimates, compare three local competitors and lay out a 90-day plan.";
const photo = "/images/true-path-mountain-road.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/marketing-audit" },
  openGraph: { title, description, url: "/marketing-audit", type: "website", images: [photo] },
  twitter: { title, description, card: "summary_large_image", images: [photo] },
};

const checks = [
  ["Can I find you if I don’t know your name?", "I’ll pick a job you want more of and search for it in a town you serve. If I can find you for AC repair but you’re nowhere in sight for furnace repair, I want to see what your Google listing and website say about each job."],
  ["What did I just book?", "If I pick Tuesday morning on your website, do I have an appointment? I’ll compare what the form tells me with what your office has on the calendar."],
  ["When did the phone ring?", "If the calls you miss are bunched up around lunch, I’d look at who covers the phone from noon to one before I spent another dime on ads."],
  ["Did the customer turn you down?", "I’d keep “no reply yet” separate from “they hired somebody else.” We’ll look at the last conversation on a few open quotes. For the jobs you finished, I’ll check when you ask for a review."],
  ["What did the next shop tell me?", "I’ll compare you with three local competitors. Say it’s Sunday night and my furnace quits. Can I find out what I’ll owe for the visit if I turn down the repair?"],
];

export default function MarketingAuditPage() {
  return (
    <>
      <PageSchema path="/marketing-audit" name={title} description={description} entity={auditServiceSchema} image={photo} />
      <Header overHero />
      <main className="montana">
        <section className={`stretch ${styles.opening}`}>
          <MountainSky />
          <Road bend="pass" />
          <div>
            <RangeLabel>Marketing audit</RangeLabel>
            <h1>Under the Hood <em>Audit</em></h1>
            <p className={styles.description}>
              Your marketing report says you got more leads last month. You’re looking at next week’s schedule wondering where they all went.
            </p>
            <p className={styles.description}>
              I’ll follow the calls and estimates through to your calendar, compare you with three local competitors and <strong>show you what I’d fix first.</strong> You get my findings in writing, a review call and a 90-day plan.
            </p>
            <p className={styles.price}><span>${auditServiceSchema.offers.price}</span> flat fee</p>
            <div className={styles.actions}>
              <DrawerButton>Request a 15-minute call</DrawerButton>
              <a href="#audit-scope">See all five areas I check <ArrowDown aria-hidden="true" size={17} /></a>
            </div>
            <p className={styles.note}>The 15-minute call is free. Tell me about one job you wanted that didn’t get booked, and we’ll talk through what happened and whether the audit makes sense for your shop. If you want me to make any of the changes I recommend, including fixes to your Google Business Profile, I’ll quote that work separately.</p>
          </div>
          <AuditSample heading="h2" />
          <Ridgeline horizon="mist" />
        </section>
        <section id="audit-scope" aria-labelledby="scope-heading" className={`paper mist stretch ${styles.checks}`}>
          <Road bend="river" />
          <div>
            <h2 id="scope-heading">Five things I check before you buy more leads</h2>
            <p className={styles.description}>
              Say a homeowner tells you the neighbor sent her. The form she filled out has a Google Ads tag on it. I’d keep both pieces of information. When I count the jobs you booked, I’d count hers once.
            </p>
            <p className={styles.description}>
              If you want to check that part yourself, here’s <Link href="/insights/home-service-booking" className="underline underline-offset-4 hover:text-primary">how to go through your last 30 inquiries</Link>.
            </p>
          </div>
          <ol>
            {checks.map(([name, question], index) => (
              <li key={name}>
                <span aria-hidden="true">0{index + 1}</span>
                <div><h3>{name}</h3><p>{question}</p></div>
              </li>
            ))}
          </ol>
          <Ridgeline horizon="dusk" />
        </section>
        <ReviewInvite title="Which job did you think you had?" action="Request a 15-minute call">
          Tell me what the customer wanted and the last thing you heard from them. Leave their name and contact information out. I’ll email you to set up a time to talk through it and see if the audit makes sense.
        </ReviewInvite>
      </main>
      <Footer compact />
    </>
  );
}
