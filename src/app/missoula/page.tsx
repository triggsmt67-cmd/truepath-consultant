import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "@/components/SiteLink";
import PageSchema from "@/components/PageSchema";
import DrawerButton from "@/components/DrawerButton";
import { RangeLabel, Ridgeline, Road } from "@/components/Landscape";
import { origin, organization } from "@/lib/site-identity";
import { auditServiceSchema } from "@/lib/marketing-audit";
import { auditLink, serviceLinks } from "@/lib/site-links";
import InquiryTally from "./InquiryTally";
import styles from "./missoula.module.css";

const title = "Missoula Marketing Consultant";
const description = "Trevor Riggs helps Missoula shops and contractors turn local searches into booked work. See two Missoula searches and check your last ten inquiries.";
const path = "/missoula";
const images = [{ url: "/missoula/share", width: 1200, height: 630, alt: "Missoula at dusk. Which jobs do you want more of?" }];
const consulting = {
  "@type": "Service",
  "@id": origin + path + "#service",
  name: "Marketing consulting for Missoula service businesses",
  serviceType: "Marketing consulting",
  url: origin + path,
  description: "On-site consulting by appointment in Missoula. Trevor Riggs reviews local search visibility, service pages and follow-up on calls and estimates.",
  provider: { "@id": organization["@id"] },
  areaServed: { "@type": "City", name: "Missoula", containedInPlace: { "@type": "State", name: "Montana" } },
};

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", siteName: organization.name, images },
  twitter: { title, description, card: "summary_large_image", images },
};

export default function MissoulaPage() {
  return (
    <>
      <PageSchema path={path} name={title} description={description} entity={consulting} />
      <Header overHero />
      <main className={`montana ${styles.page}`}>
        <section className={`stretch ${styles.hero}`}>
          <Road bend="pass" />
          <RangeLabel>Missoula marketing consultant</RangeLabel>
          <h1>Which jobs do you <em>want more of?</em></h1>
          <p className={styles.lede}>
            Say you run a repair shop. You’d like to book more electrical work. How much good does it do you if I fill your schedule with oil changes?
          </p>
          <p className={styles.lede}>
            I’m Trevor Riggs with True Path Digital. I’m based in Lolo and I’ll come to your shop or office in Missoula. We’ll look at how people find you on Google and which calls actually put work on your schedule.
          </p>
          <div className={styles.actions}>
            <DrawerButton>Request a 15-minute call</DrawerButton>
            <a href="#missoula-searches">See the Missoula searches <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <Ridgeline horizon="mist" />
        </section>

        <section id="missoula-searches" aria-labelledby="search-heading" className={`stretch paper mist ${styles.split}`}>
          <Road bend="river" />
          <div className={styles.copy}>
            <RangeLabel>Missoula, December 5, 2026</RangeLabel>
            <h2 id="search-heading">What happens when you <em>change one word?</em></h2>
            <p>I Googled “furnace repair Missoula Montana.” Then I tried “AC repair Missoula Montana” in the same browser.</p>
            <p>Elite Heating and Air came up for AC repair. So I went to their website. Think they fix furnaces? They’ve got a whole page devoted to it. But they didn’t show up in the first three map results I saw for furnace repair.</p>
            <p>I can’t tell you why from two searches. But the next time somebody shows you how well you’re doing on Google, ask them to leave your business name out of it. Have them search for the job you want.</p>
            <p>If you’re missing from the results for a job you do every day, <Link href={serviceLinks.profile.href}>I’ll review your Google Business Profile with you</Link>. We’ll start with that search.</p>
          </div>
          <figure className={styles.notes}>
            <figcaption>My notes from the map results</figcaption>
            <table>
              <caption className="sr-only">Businesses in the first three map results for each Missoula search on December 5, 2026</caption>
              <thead><tr><th scope="col">Furnace repair</th><th scope="col">AC repair</th></tr></thead>
              <tbody>
                <tr><td>Hellgate Plumbing, Heating, and Cooling</td><td>Hotchkiss Heating &amp; Air</td></tr>
                <tr><td>Hotchkiss Heating &amp; Air</td><td>Hellgate Plumbing, Heating, and Cooling</td></tr>
                <tr><td>Right Now Plumbing and Heating</td><td>Elite Heating and Air</td></tr>
              </tbody>
            </table>
            <p>Only two shops showed up both times.</p>
            <small>Try it from your end of town. You may see a different list. <Link href="/insights/google-profile-is-killing-your-local-visibility" className="underline underline-offset-4">Read my full comparison</Link>.</small>
          </figure>
          <Ridgeline horizon="dusk" />
        </section>

        <section aria-labelledby="shop-heading" className={`stretch twilight ${styles.split}`}>
          <Road bend="pass" />
          <div className={styles.copy}>
            <RangeLabel>Benchmark Automotive Service · Missoula</RangeLabel>
            <h2 id="shop-heading">“My battery keeps <em>going dead.”</em></h2>
            <p>That’s how I’d explain it to a mechanic. What are the odds I’d call up and ask for a parasitic draw test?</p>
            <p>When I rebuilt Benchmark’s website, I wanted the driver to recognize the problem before they knew what to ask for. Look at the <a href="https://www.benchmarkmissoula.com/services/electrical-diagnostics">electrical diagnostics page <ArrowUpRight size={15} aria-hidden="true" /></a>. Even the window that only works sometimes gets a mention.</p>
            <p>I also fixed some missing details on Benchmark’s Google Business Profile, corrected the categories and cleaned up the other local listings. One search that brought up the shop was “auto repair missoula.”</p>
            <p>There’s a little detail at the bottom of that page I like. If I’m lining up a ride back to Lolo, I want to know whether I can leave the car after work. Benchmark tells me they take after-hours drop-offs and to ask for instructions.</p>
            <p>What’s the question your front desk answers every day that you still haven’t answered on your website?</p>
            <Link href="/work#benchmark-automotive-service">See the project and both Google reports</Link>
          </div>
          <aside className={styles.calls} aria-labelledby="clicks">
            <p>Google Business Profile · Sept 1 to Nov 30, 2026</p>
            <h3 id="clicks"><span>99</span> clicks on the call button.</h3>
            <p>How many of those drivers brought their car in?</p>
            <p>I’d need the phone log and the repair orders to answer that. And if I’m trying to bring in electrical work, I want to see how many of those tickets say “battery keeps going dead.”</p>
            <a href="#inquiries" className="mt-5 inline-flex items-center gap-2 text-primary underline underline-offset-4">Try the booking rate calculator <ArrowDown size={16} aria-hidden="true" /></a>
          </aside>
          <Ridgeline horizon="mist" />
        </section>

        <section id="inquiries" aria-labelledby="tally-heading" className={`stretch paper mist ${styles.split} ${styles.inquiries}`}>
          <Road bend="river" />
          <div className={`${styles.copy} ${styles.intro}`}>
            <RangeLabel>Your last ten inquiries</RangeLabel>
            <h2 id="tally-heading">You booked two jobs. <em>Is that any good?</em></h2>
            <p>Depends. How many people actually asked for the work you wanted?</p>
            <p>Pick a job you’d like more of. Pull up your last ten requests for new work and your calendar. If a guy called twice and filled out a form about the same job, <strong>count him once.</strong></p>
          </div>
          <InquiryTally />
          <div className={`${styles.copy} ${styles.explanation}`}>
            <h3>Say you want more furnace repairs.</h3>
            <p>Eight people wanted bids on new furnaces. Two wanted repairs. You booked both repairs. That’s <strong>two out of two.</strong> I’d be looking at how people find you for repairs before I started coaching the guy who answers the phone.</p>
            <p>Now flip it. Eight people wanted repairs and you booked two. What happened to the other six? Did anybody <Link href={serviceLinks.response.href}>call them back</Link>? Could you get there soon enough?</p>
            <p>If the first thing everybody asks is “What’s it cost to get you out here?” I’d <Link href="/insights/hvac-diagnostic-fee-on-website">put the visit fee next to the booking button</Link> before I spent a dime on a <Link href={serviceLinks.website.href}>new website</Link>.</p>
          </div>
          <Ridgeline horizon="dusk" />
        </section>

        <section className={`stretch twilight ${styles.close}`} aria-labelledby="talk-heading">
          <Road bend="end" />
          <div className={styles.byline}>
            <Image src="/images/trevor-riggs-author.webp" alt="Trevor Riggs" width={96} height={96} />
            <div>Trevor Riggs<br /><span>True Path Digital · Lolo, MT</span></div>
          </div>
          <div className={styles.copy}>
            <h2 id="talk-heading">Which job would you <em>like another shot at?</em></h2>
            <p>Tell me what the customer asked for and where the conversation ended. We can start there on a 15-minute call. If we need the person who answers your phone in on it, I can meet you both at your shop or office in Missoula by appointment.</p>
            <p>If you want me to go through the whole thing, my <Link href={auditLink.href}>Under the Hood Audit</Link> is ${auditServiceSchema.offers.price}. I’ll compare you with three local competitors, put my findings in writing and walk you through a 90-day plan on a review call. I’ll also make and test two small fixes we agree on, with up to three hours of work between them.</p>
            <div className={styles.actions}>
              <DrawerButton>Request a 15-minute call</DrawerButton>
              <a href="tel:+14068806992">(406) 880-6992</a>
            </div>
            <small>I’ll email you to set up a time. You can talk with me before you decide on an audit.</small>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
