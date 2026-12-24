import PageSchema from "@/components/PageSchema";
import { ArrowDown } from "lucide-react";
import { MountainHeading, Ridgeline, Road } from "@/components/Landscape";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Checkup from "../tools/marketing-checkup/Checkup";
import styles from "../tools/marketing-checkup/checkup.module.css";

const description = "Work through seven questions about your leads and the work behind them. You’ll leave with a short list of things to ask your marketing agency.";

export const metadata: Metadata = {
  title: "Service Business Marketing Checkup",
  description: `A free marketing checkup for plumbers, HVAC contractors, electricians, and other service businesses. ${description}`,
  alternates: { canonical: "/checkup" },
  openGraph: {
    title: "Service Business Marketing Checkup | True Path Digital",
    description,
    url: "/checkup",
    type: "website",
    images: [{ url: "/images/decision-partner-final.jpg", alt: "True Path Digital marketing checkup" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Service Business Marketing Checkup | True Path Digital",
    description,
    images: ["/images/decision-partner-final.jpg"],
  },
};

export default function CheckupPage() {
  return (
    <div className={styles.page}>
      <PageSchema path="/checkup" name="Free Marketing Checkup" description={description} free />
      <a href="#checkup" className={styles.skip}>Skip to worksheet</a>
      <div className={styles.siteChrome}><Header overHero /></div>
      <main className="montana">
        <MountainHeading label="Free marketing checkup" title={<>What are you getting <em>from your agency?</em></>}>
          <p>{description}</p>
          <p className={styles.note}>See your results without entering an email address.</p>
          <a className="action-button mt-6 text-base print:hidden" href="#checkup">Start the checkup <ArrowDown size={17} aria-hidden="true" /></a>
        </MountainHeading>
        <section id="checkup" tabIndex={-1} className="stretch paper mist scroll-mt-20 pt-12">
          <Road bend="river" />
          <div className={styles.main}><Checkup /></div>
          <Ridgeline horizon="pine" />
        </section>
        <p className="stretch paper print:hidden py-8">
          If your report shows more Maps views but the phone is quiet, <a className="underline underline-offset-4" href="/google-business-profile-audit">check the call and request links on your Google Business Profile</a>.
        </p>
      </main>
      <div className={styles.siteChrome}><Footer compact /></div>
    </div>
  );
}
