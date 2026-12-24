import Link from "@/components/SiteLink";
import { toolLibrary } from "@/lib/site-links";
import ToolGuide from "@/components/ToolGuide";
import { CarFront, Truck, ReceiptText } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageSchema from "@/components/PageSchema";
import { origin, organization } from "@/lib/site-identity";
import { qrLink, reviewLink, profileAuditLink } from "@/lib/site-links";
import Studio, { Goal } from "./Studio";
import r from "../google-review-comparison/reviews.module.css";

const title = "Free Google Review Link & QR Code Generator";
const description =
  "Make a Google review QR code, printable counter sign and take-home cards with your business name and logo. Download a PDF or PNG for free. No sign-up.";
const path = qrLink.href,
  url = origin + path,
  images = ["/images/true-path-mountain-road.webp"];
export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url, images, type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};
const questions = [
  [
    "Can someone leave a Google review without a Google Account?",
    "No. Customers need to sign in to a Google Account, but they can create one with an existing email address from another provider.",
  ],
  [
    "Why does my review link open the wrong location?",
    "Branches can have similar names. Confirm the town and listing, or paste the review link from the correct Business Profile. Replace the old QR code wherever you shared it.",
  ],
  [
    "How do I get my Google review link?",
    "Copy the link under Ask for reviews in your Google Business Profile. If business search is available here, you can also enter your business name and town and confirm the listing. Open the link to check the name before sharing it.",
  ],
  [
    "What can I print?",
    "Choose a full-page sign, a 5 × 7 counter sign for a frame, or ten business cards on a US Letter sheet. The smaller sizes include cut marks. Download the PNG if you want to put the QR code on your own invoice.",
  ],
  [
    "Does my QR code expire?",
    "The code points straight to Google. There’s no True Path redirect or scan limit. If Google changes your listing or merges two profiles, test the code again before you reprint.",
  ],
  [
    "What information do you keep?",
    "Pasted links, logos and print files are processed in your browser. Search uses DataForSEO, caches public listings for 30 minutes and uses a daily code derived from your IP address to limit automated requests. We don’t add you to a mailing list.",
  ],
];
export default function Page() {
  return (
    <>
      <PageSchema
        parent={toolLibrary}
        path={path}
        name={title}
        description={description}
        free
        image={images[0]}
        entity={{
          "@id": url + "#tool",
          "@type": "WebApplication",
          name: title,
          url,
          description,
          applicationCategory: "BusinessApplication",
          featureList: [
            "Google review link lookup",
            "QR code PNG",
            "Printable PDF signs and cards",
            "Review request templates",
          ],
          operatingSystem: "Any",
          isAccessibleForFree: true,
          publisher: { "@id": organization["@id"] },
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
        questions={questions.map(([name, text]) => ({ name, acceptedAnswer: { text } }))}
      />
      <Header overHero />
      <main className={"montana " + r.page}>
        <Studio />
        <ToolGuide
          id="review-guide"
          title="How do I create a QR code for Google reviews?"
          answer="Choose your listing above or paste your Google review link. Download the QR code as a PNG or print a PDF with your business name and logo. Scan a test copy with your phone and check the name on the review form before printing a batch."
          examples={[
            [
              CarFront,
              "At the repair shop",
              "Put a 5 × 7 sign beside the card reader. Check that a driver can scan it from the customer side of the counter, even with glare from the window.",
            ],
            [
              Truck,
              "After an HVAC install",
              "Leave a review card with the thermostat instructions. The homeowner can try the system before sharing how the installation went.",
            ],
            [
              ReceiptText,
              "On a plumbing invoice",
              "Add the PNG near the total on paper invoices. For customers reading the invoice on a phone, include a link they can tap.",
            ],
          ]}
        />

        <section id="materials" className={"stretch paper " + r.guide}>
          <div>
            <h2>How do I ask for a Google review?</h2>
            <p>
              Ask every customer the same way. Skip discounts and requests for five stars. Here’s a text you
              can adapt after pickup.
            </p>
            <p>
              “Thanks for bringing your truck in today. How did the repair go? If you have a minute, you can
              leave an honest Google review here [link].”
            </p>
            <Link href="/insights/reviews-feel-awkward-when-theres-no-process">When to send a review request after a job →</Link>
            <br />
            <a href="https://support.google.com/business/answer/3474122">
              Google’s guide to requesting reviews ↗
            </a>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <Goal />
          <div>
            <h2>What do customers see?</h2>
            <p>Compare your recent reviews with up to three nearby businesses that take the same jobs.</p>
            <a href={reviewLink.href}>Compare Google reviews →</a>
          </div>
          <div>
            <h2>Is it easy to contact you?</h2>
            <p>Check your listing, service information and request process from a customer’s phone.</p>
            <a href={profileAuditLink.href}>Check your Google Business Profile →</a>
          </div>
        </section>
      </main>
      <Footer compact />
    </>
  );
}
