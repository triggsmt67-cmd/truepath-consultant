import PageSchema from "@/components/PageSchema";
import { RangeLabel, Ridgeline, Road } from "@/components/Landscape";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import { auditServiceSchema } from "@/lib/marketing-audit";
import QuoteLandscape from "../QuoteLandscape";
import AuditExample from "./AuditExample";
import styles from "./offer.module.css";

const price = "$" + auditServiceSchema.offers.price;
const title = "What happened to your last ten leads? | True Path Digital";
const description = "Find out where inquiries go quiet. The " + price + " Under the Hood Audit includes written findings, a review call, and a 90-day plan. Start with a 15-minute call.";
const images = [{ url: "/last-ten/share", width: 1200, height: 630, alt: "True Path Digital’s Under the Hood Audit for service businesses" }];

// A focused destination for ad and social traffic. Keep the public audit page in search.
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/last-ten" },
  robots: { index: false, follow: true },
  openGraph: { title, description, type: "website", url: "/last-ten", images },
  twitter: { card: "summary_large_image", title, description, images },
};

const questions = [
  ["What happens on the first call?", "Tell me about the work you want more of and a recent inquiry that went quiet. We’ll talk through what happened and decide whether the audit would help. Requesting a call doesn’t commit you to the audit."],
  ["Do I need ten leads or a tracking system?", "No. The question is a starting point. A recent call, form submission, or open estimate gives us something concrete to discuss. Leave customer names and private details out of the form."],
  ["Does the price include making the changes?", "The flat fee covers the review, written findings, a call to go through them, and a 90-day plan. You can use the plan yourself. If you want my help making changes, we’ll agree on that work and the price separately."],
];

export default function LastTenPage() {
  return (
    <div className={`montana ${styles.offer}`}>
      <PageSchema path="/last-ten" name={title} description={description} entity={auditServiceSchema}
        questions={questions.map(([name, text]) => ({ name, acceptedAnswer: { text } }))} />
      <header className={styles.header}>
        <div className={styles.wrap}>
          <div className={styles.brand}>
            <Image src="/images/logo.png" alt="" width={32} height={39} className="logo-mark" />
            True Path Digital.
          </div>
          <span className={styles.location}>Lolo, Montana</span>
        </div>
      </header>
      <main>
        <section className={styles.hero}>
          <Road bend="pass" />
          <div className={styles.wrap}>
            <QuoteLandscape hero />
            <div className={styles.copy}>
              <RangeLabel>Marketing audit · {price} flat fee</RangeLabel>
              <h1>What happened to <em>your last ten leads?</em></h1>
              <p className={styles.intro}>I help service business owners find out why inquiries don’t turn into jobs. You get written findings, a review call, and a 90‑day plan that shows what to fix first.</p>
              <a className="action-button" href="#request">Request a 15-minute call <ArrowRight aria-hidden="true" size={18} /></a>
              <p className={styles.note}>Talk with Trevor Riggs before you decide.</p>
            </div>
          </div>
          <Ridgeline horizon="mist" />
        </section>

        <section className={`paper mist ${styles.deliverables}`} aria-labelledby="scope-heading">
          <Road bend="river" />
          <div className={styles.wrap}>
            <div>
              <p className={styles.eyebrow}>The Under the Hood Audit</p>
              <h2 id="scope-heading">What to check before <em>you pay for ten more leads.</em></h2>
              <p>I check your Google listing, website, reviews, and follow-up. I also compare you with three local competitors to see what customers see when they’re deciding who to call.</p>
              <div className={styles.proof}>
                <h3>Customers had the wrong number for Accurate Auto Repair.</h3>
                <p>The old numbers were still showing up in local searches. We corrected the shop’s listings on Google Maps, Bing, Yelp and other directories.</p>
              </div>
              <a href="#request" className={styles.textLink}>Request a 15-minute call <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <AuditExample />
          </div>
          <Ridgeline horizon="dusk" />
        </section>

        <section id="request" tabIndex={-1} className={`blue-hour ${styles.request}`} aria-labelledby="request-title">
          <Road bend="end" />
          <div className={styles.wrap}>
            <div className={styles.explanation}>
              <p className={styles.eyebrow}>Your first step</p>
              <h2 id="request-title">Let’s talk through <em>one of those leads.</em></h2>
              <p>I’ll email you to set up a 15-minute call. We’ll go over what happened and see if the {price} audit makes sense. No payment is due when you request a call.</p>
              <div className={styles.person}>
                <Image src="/images/trevor-riggs-author.webp" alt="" width={64} height={64} />
                <div>Trevor Riggs<span>Founder, True Path Digital · Lolo, Montana</span></div>
              </div>
            </div>
            <div className={styles.form}>
              <InquiryForm source="last-ten" prompt="A sentence about your business or a recent inquiry" />
            </div>
            <div className={styles.faq}>
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p>© {new Date().getFullYear()} True Path Digital</p>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
