import Link from "@/components/SiteLink";
import { toolLibrary } from "@/lib/site-links";
import ToolGuide from "@/components/ToolGuide";
import { MapPin, PhoneCall, ClipboardCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageSchema from "@/components/PageSchema";
import { origin, organization } from "@/lib/site-identity";
import { profileAuditLink, reviewLink, qrLink } from "@/lib/site-links";
import Checklist from "./Checklist";
import r from "../google-review-comparison/reviews.module.css";
const title = "Free Google Business Profile Audit Checklist";
const description =
  "Check your Google listing, hours, services, reviews and booking path. Answer ten questions and print a prioritized action plan for your local business.";
const path = profileAuditLink.href,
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
    "Is this a free Google Business Profile checker?",
    "Yes. It’s a guided self-audit. You check the public listing and answer ten questions. The tool uses your answers to prioritize fixes. It doesn’t sign in to Google or change your profile.",
  ],
  [
    "How do I improve my Google Maps ranking?",
    "Keep your category, services, hours and location accurate. Ask customers for honest reviews and respond to feedback. Google also considers distance and prominence, so no checklist can promise a position.",
  ],
  [
    "Can I use a Google Business Profile without showing my home address?",
    "Yes, if you travel to customers and don’t serve them at your address. Hide the street address and list the areas you actually serve. Check the public view after making changes.",
  ],
  [
    "Why am I getting calls but no bookings?",
    "Check the last few inquiries for one service. If callers wanted work you don’t do, clarify the listing. If good requests sat unanswered, start with who follows up and when.",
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
        questions={questions.map(([name, text]) => ({ name, acceptedAnswer: { text } }))}
        free
        image={images[0]}
        entity={{
          "@id": url + "#tool",
          "@type": "WebApplication",
          name: title,
          url,
          description,
          applicationCategory: "BusinessApplication",
          featureList: ["Ten-question self-audit", "Call and booking checks", "Printable action plan"],
          operatingSystem: "Any",
          isAccessibleForFree: true,
          publisher: { "@id": organization["@id"] },
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <div className="print:hidden">
        <Header overHero />
      </div>
      <main className={"montana " + r.page}>
        <Checklist />
        <ToolGuide
          title="How do I audit my Google Business Profile?"
          answer="Look up your business on a phone as a customer would. Check that the listing describes the job, shows when you’re available and gives people a working way to reach you. For example, try booking a furnace repair after hours."
          examples={[
            [
              MapPin,
              "Check the listing",
              "Does the profile mention furnace repair in the town you serve? If it only describes new installations, check your services and website.",
            ],
            [
              PhoneCall,
              "Try the number",
              "Tap Call after closing. Does the greeting tell a homeowner with no heat whether someone is on call or when to expect a reply?",
            ],
            [
              ClipboardCheck,
              "Follow the request",
              "Send a clearly marked test request. Ask the dispatcher where it arrived and who would call back. A confirmation screen only tells you what the customer saw.",
            ],
          ]}
        />
        <section className={"stretch paper print:hidden " + r.guide}>
          <div>
            <h2>Start with a real customer’s next step</h2>
            <p>
              Say you want more brake jobs. Does your listing mention brake repair? When someone taps Call,
              can they reach the service desk? If the office is closed, can they request a time and get an
              answer in the morning?
            </p>
            <p>
              The checklist puts calls and requests ahead of photos and reviews. If you’re unsure about a
              step, you’ll get a way to verify it. Your answers don’t predict your Google ranking.
            </p>
            <Link href="/insights/google-profile-is-killing-your-local-visibility">Why Google Maps might miss one of your services →</Link>
            <br />
            <Link href="/services/google-profile">Get help correcting your Google Business Profile →</Link>
            <br />
            <a href="https://support.google.com/business/answer/3038177">
              Google’s business representation guidelines ↗
            </a>
          </div>
          <div>
            <h2>Google Business Profile questions</h2>
            {questions.map(([q, answer]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{answer}</p>
              </details>
            ))}
            <h3 className="mt-10">Check your reviews</h3>
            <p>
              See which jobs come up in recent reviews, then make it easier for the next customer to share
              feedback.
            </p>
            <a href={reviewLink.href}>Compare Google reviews →</a>
            <br />
            <a href={qrLink.href}>Create a review link and QR code →</a>
          </div>
        </section>
      </main>
      <div className="print:hidden">
        <Footer compact />
      </div>
    </>
  );
}
