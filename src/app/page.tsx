import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Montana, Ridgeline, Road } from "@/components/Landscape";
import AuditSample from "./AuditSample";
import styles from "./home.module.css";
import HomeHero from "@/components/HomeHero";
import QuoteLandscape from "./QuoteLandscape";
import quote from "./quote.module.css";
import InquiryForm from "@/components/InquiryForm";
import HashScrollHandler from "@/components/HashScrollHandler";
import { auditServiceSchema } from "@/lib/marketing-audit";
import { serviceLinks } from "@/lib/site-links";
import PageSchema from "@/components/PageSchema";
import { homeDescription, homeTitle } from "@/lib/site-identity";
import Link from "@/components/SiteLink";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

const questions = [
  {
    title: "Who returned the missed calls?",
    check: "Match each voicemail to an outgoing call. If nobody called back, find out who had the message.",
    href: "/insights/the-leak-every-home-service-business-should-measure",
    guide: "Run a 30-day missed call audit",
  },
  {
    title: "Where did the website requests go?",
    check: "Send a test request from your phone. Check who gets it and whether the customer knows when to expect a reply.",
    href: "/insights/plumbing-website-booking-vs-requests",
    guide: "Check what your booking form actually does",
  },
  {
    title: "Which estimates went quiet?",
    check: "For each open quote, write down who will call and on what date. Start with the ones where you promised a reply.",
    href: "/insights/how-to-follow-up-on-an-estimate-before-it-goes-cold",
    guide: "See how to follow up on an estimate",
  },
  {
    title: "Which inquiries became paying jobs?",
    check: "Match each customer to your calendar and invoices. Keep jobs you couldn’t fit in separate from the ones you never heard back about.",
    href: "/insights/home-service-booking",
    guide: "Work out your booking rate",
  },
];

const studies = [
  {
    client: "Accurate Auto Repair",
    metric: "30%",
    outcome: "more calls",
    story: "Old listings sent customers to the wrong address and phone numbers. We corrected nearly 20 years of outdated information and made it easier to call from the new website.",
    image: "/images/accurate-auto-repair.webp",
    height: 573,
    href: "/work#accurate-auto-repair",
  },
  {
    client: "Benchmark Automotive Service",
    metric: "Calls",
    outcome: "every day",
    story: "This new Missoula shop was hard to find for the repairs it offered. I updated its Google listing and rebuilt the site around the jobs people were calling about.",
    image: "/images/benchmark-automotive.webp",
    height: 591,
    href: "/work#benchmark-automotive-service",
  },
];

const services = [
  {
    ...serviceLinks.profile,
    desc: "Make it easy for nearby customers to find your services, check your hours, and call.",
    image: "/images/google-profile.webp",
  },
  {
    ...serviceLinks.website,
    desc: "Show people what you do, where you work, and how to get an estimate.",
    image: "/images/website-builds.webp",
  },
  {
    ...serviceLinks.response,
    desc: "Decide who calls back, when to check in, and how to track open estimates.",
    image: "/images/lead-response.webp",
  },
];

export default function Home() {
  return (
    <>
      <PageSchema path="/" name={homeTitle} description={homeDescription} entity={auditServiceSchema} image="/images/true-path-mountain-road.webp" />
      <div className="noise-overlay" />
      <Header overHero />
      <HashScrollHandler />
      <main className={`montana ${styles.home} relative z-10`}>
        <HomeHero />

        <section className={styles.valley} aria-labelledby="reality-heading">
          <Road bend="valley" />
          <div className={styles.opening}>
            <h2 id="reality-heading">It’s Friday. Who’s still waiting for a call?</h2>
            <div className={styles.prose}>
              <p>You missed a call while you were on a job. Someone asked for an estimate through your website. You’ve still got three quotes out from last week.</p>
              <p>You know which jobs made it onto the calendar. What happened to the rest?</p>
            </div>
          </div>

          <blockquote id="last-ten" className={quote.scene}>
            <QuoteLandscape />
            <div className={quote.copy}>
              <span className={quote.mark} aria-hidden="true">&ldquo;</span>
              <p>
                You want more leads.{" "}
                <span>What happened to</span>{" "}
                <em>the last ten?</em>
              </p>
            </div>
          </blockquote>

          <div className={styles.checks}>
            <div>
              <h3>Check your last ten inquiries.</h3>
              <p className={styles.prose}>Pick ten recent calls and messages. For each one, write down the last thing that happened and who’s responsible for the next step.</p>
              <Link href="/insights#tools" className={styles.textLink}>
                Free tools for checking your Google listing and reviews <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.questions}>
              {questions.map(({ title, check, href, guide }) => (
                <details key={href}>
                  <summary>{title}<Plus size={20} strokeWidth={1.5} aria-hidden="true" /></summary>
                  <p>{check}</p>
                  <Link href={href} className={styles.textLink}>
                    {guide} <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </details>
              ))}
            </div>
          </div>
          <Ridgeline horizon="mist" />
        </section>

        <section id="credibility" className={`paper ${styles.founder}`} aria-labelledby="founder-heading">
          <Road bend="pass" />
          <figure className={styles.portrait}>
            <Image
              src="/images/trevor-riggs-author.webp"
              width={480}
              height={480}
              sizes="(min-width: 1200px) 410px, (min-width: 760px) 34vw, 76vw"
              alt="Trevor Riggs, founder of True Path Digital"
            />
            <figcaption>
              <Montana />
              <span>Lolo, Montana</span>
            </figcaption>
          </figure>
          <div className={styles.letter}>
            <h2 id="founder-heading">I’m Trevor Riggs.</h2>
            <div className={styles.prose}>
              <p>I run True Path Digital from Lolo, Montana. If you’re in Missoula, <Link href="/missoula" className="text-primary underline underline-offset-4">I can meet you at your business</Link>. I’ll start by asking about the last few jobs you wanted and didn’t get.</p>
              <p>A roofer who gets three calls a month has a different problem from one who sends twenty estimates and never hears back.</p>
              <p>I’ll look at how people find you, what they see when they get there, and what happens after they call.</p>
            </div>
            <p className={styles.promise}>If a better way to return calls would help you more than a new website, I’ll tell you.</p>
          </div>
          <Ridgeline horizon="dusk" />
        </section>

        <section id="audit" className={styles.review} aria-labelledby="audit-heading">
          <Road bend="river" />
          <div className={styles.reviewCopy}>
            <p className={styles.label}>Marketing audit</p>
            <h2 id="audit-heading">Under the Hood Audit</h2>
            <div className={styles.prose}>
              <p>I’ll check your Google listing and website, compare them with three local competitors, and use any records you share to trace calls and estimates through to booked jobs.</p>
              <p>I’ll make and test two small fixes we agree on. You’ll get written findings, a 90-day plan and a 30-minute review call.</p>
            </div>
            <div className={styles.price}>
              <span>${auditServiceSchema.offers.price}</span> flat fee
            </div>
            <div className={styles.links}>
              <Link href="/#contact" className="action-button">
                Request a 15-Minute Call <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/marketing-audit" className={styles.textLink}>
                See audit details <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <AuditSample />
        </section>

        <section id="evidence" className={`paper ${styles.work}`} aria-labelledby="work-heading">
          <Road bend="pass" />
          <div className={styles.sectionTop}>
            <h2 id="work-heading">How two repair shops made it easier to call</h2>
            <Link href="/work" className={styles.textLink}>
              View all case studies <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          {studies.map(({ client, metric, outcome, story, href, image, height }) => (
            <Link key={href} href={href} className={styles.study}>
              <div className={styles.project}>
                <Image src={image} width={1024} height={height} sizes="(min-width: 1440px) 610px, (min-width: 760px) 43vw, 90vw" alt="" />
              </div>
              <div className={styles.story}>
                <h3>{client}</h3>
                <p className={styles.outcome}><span>{metric}</span> {outcome}</p>
                <p>{story}</p>
                <span className={styles.textLink}>Read the case study <ArrowUpRight size={18} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
          <Ridgeline horizon="pine" />
        </section>

        <section id="services" className={styles.practice} aria-labelledby="services-heading">
          <Road bend="river" />
          <div className={styles.sectionTop}>
            <h2 id="services-heading">What do you want to fix first?</h2>
            <Link href="/services" className={styles.textLink}>All services <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className={styles.services}>
            {services.map(({ name: title, desc, href, image }) => (
              <Link className={styles.service} href={href} key={href}>
                <div className={styles.servicePhoto}>
                  <Image src={image} alt="" width={1024} height={1024} sizes="(min-width: 1440px) 640px, (min-width: 900px) 47vw, 90vw" />
                </div>
                <div className={styles.serviceText}>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <ArrowUpRight aria-hidden="true" size={26} strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </section>

        <section id="contact" className={`blue-hour ${styles.reach}`} aria-labelledby="contact-heading">
          <Road bend="end" />
          <div>
            <p className={styles.label}>Request a 15-minute call</p>
            <h2 id="contact-heading">Let’s look at <em>your last inquiry.</em></h2>
            <div className={styles.prose}>
              <p>Tell me a little about your business. I’ll email you to find a time to talk.</p>
              <p>In 15 minutes, we’ll go over what happened and decide whether the ${auditServiceSchema.offers.price} marketing audit makes sense for you.</p>
            </div>
          </div>
          <div className={styles.form}>
            <InquiryForm source="homepage" />
          </div>
        </section>
      </main>
      <Footer compact />
    </>
  );
}
