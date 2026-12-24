import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { toolLibrary } from "@/lib/site-links";
import ToolGuide from "@/components/ToolGuide";
import { Star, CalendarDays, MessageSquareText } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageSchema from "@/components/PageSchema";
import { Road, Ridgeline } from "@/components/Landscape";
import { organization, origin } from "@/lib/site-identity";
import { reviewLink } from "@/lib/site-links";
import Checker from "./Checker";
import styles from "./reviews.module.css";

const path = reviewLink.href;
const title = "Free Google Review Comparison Tool";
const description =
  "How do your Google reviews compare with local competitors? Check ratings, recent reviews and the work customers mention. Free for US businesses. No email required.";
const images = ["/images/true-path-mountain-road.webp"];
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images, type: "website", siteName: "True Path Digital" },
  twitter: { title, description, images, card: "summary_large_image" },
};
const app = {
  "@type": "WebApplication",
  "@id": origin + path + "#tool",
  name: title,
  url: origin + path,
  description,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  publisher: { "@id": organization["@id"] },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: [
    "Local competitor comparison",
    "Review activity over time",
    "Service mentions in written reviews",
    "Printable report",
  ],
};
const privacyQuestion = "Will you contact me or track my search?";
const questions = [
  [
    "Why does a competitor with fewer reviews rank higher on Google Maps?",
    "Google also considers how closely the business matches the search and how far it is from the person searching. Check your category and service details before assuming a review count explains the difference.",
  ],
  [
    "How can I get more Google reviews?",
    "Make the request part of closing every job. Have one person send the link with the receipt, ask for honest feedback and check that the link works. Avoid incentives or asking only happy customers.",
  ],
  [
    "How do I set a local review goal?",
    "There’s no single target. Pick a job you want and compare a few shops that do that work in the same town. Check how many reviews they’ve earned lately and what customers say about the job. The middle review count is a reference point, not a quota.",
  ],
  [
    "Do recent Google reviews help local rankings?",
    "Google says review volume and positive ratings can help. It doesn’t publish a weight for freshness. A recent review can help a customer decide whether your crew still does the work they need. This tool doesn’t predict rankings or AI recommendations.",
  ],
  [
    "Can I compare a business without a public address?",
    "Yes. Use the town where you want to work. You don’t need to enter a street address. Check the business name and website before choosing a listing. Appearing in a town’s search doesn’t prove the business serves that town.",
  ],
  [
    "Where do the numbers come from?",
    "DataForSEO supplies a US Google Maps search for the name and town and another for the service and town. We look at up to ten unpaid results per search. Results vary with location and time. We may reuse search results for 30 minutes.",
  ],
  [
    privacyQuestion,
    "We won’t contact you, put you on a mailing list or use your search for ads. We leave Google Analytics off this tool. We count completed reports by day without saving names, searches or visitor details in that count. Enter only public business details. We send the business name, town, service and selected listing IDs to DataForSEO to get your results. We temporarily save searches and report summaries for up to an hour after the last update. To limit automated use, we count requests using a daily code derived from your IP address.",
  ],
  [
    "How much review history can I see?",
    "We check up to 20 newest public reviews per selected business. A plus sign means the period may contain more. A dash means data was unavailable. Lifetime ratings cover every service. We count each written review once if it includes your service terms or a related phrase we recognize. For example, “rotors” can match brake repair. We exclude owner replies. A match can be a complaint, and we can miss other wording.",
  ],
];
export default function ReviewsPage() {
  return (
    <>
      <PageSchema
        parent={toolLibrary}
        path={path}
        name={title}
        description={description}
        entity={app}
        free
        image={images[0]}
        questions={questions.map(([name, text]) => ({ name, acceptedAnswer: { text } }))}
      />
      <div className="print:hidden">
        <Header overHero />
      </div>
      <main className={`montana ${styles.page}`}>
        <Checker />
        <ToolGuide
          title="How many Google reviews do I need?"
          answer="There’s no fixed number. Pick one service and compare your business with up to three nearby competitors that do the same work. Here’s how I’d read a brake repair comparison."
          examples={[
            [
              Star,
              "Compare similar shops",
              "A tire store might have hundreds of reviews for seasonal swaps. Choose shops a driver would call about a grinding noise when braking.",
            ],
            [
              CalendarDays,
              "Check the dates",
              "If your last review was six months ago, check the last ten invoices. Did the office send a working review link to each customer?",
            ],
            [
              MessageSquareText,
              "Read the details",
              "A driver might write “new rotors” instead of “brake repair.” Read the full review before assuming a mention was a recommendation.",
            ],
          ]}
        />
        <section className={`paper mist stretch print:hidden ${styles.guide}`}>
          <Road bend="river" />
          <div>
            <h2>What would a customer learn from your last ten reviews?</h2>
            <p>
              Say you’ve got 400 reviews, but the latest is a year old. A homeowner looking for a water heater
              installer might have to scroll a long way to find out how the last installation went.
            </p>
            <p>
              I’d start with the last ten jobs you’d take again. Did everyone get the same chance to leave an
              honest review? Check when the office sends the link and whether it works on a phone.
            </p>
            <Link href="/insights/reviews-feel-awkward-when-theres-no-process">
              How to make asking for reviews easier
            </Link>
            <br />
            <a href="/google-review-link-generator">Create a review link and printable QR code →</a>
            <br />
            <a href="/google-business-profile-audit">Check your Google Business Profile →</a>
          </div>
          <div>
            <h2>About the comparison</h2>
            {questions.map(([q, a]) => (
              <details
                key={q}
                id={q === privacyQuestion ? "review-privacy" : undefined}
                className="scroll-mt-28"
              >
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            <p>Getting good reviews but few requests? The <Link href="/marketing-audit">$795 marketing audit</Link> follows one service from search to inquiry and includes two agreed fixes.</p>
            <a href="https://support.google.com/business/answer/7091?hl=en">
              Google’s local ranking guidance
            </a>
          </div>
          <Ridgeline horizon="pine" />
        </section>
      </main>
      <div className="print:hidden">
        <Footer compact />
      </div>
    </>
  );
}
