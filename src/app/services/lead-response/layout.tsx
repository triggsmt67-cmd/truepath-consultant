import type { Metadata } from "next";

const title = "Missed Call & Estimate Follow-Up Help";
const description = "Who calls back when you’re on a job? Try three examples and download the callback sheet I’d use to see which customers are still waiting.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/services/lead-response",
  },
  openGraph: {
    title,
    description,
    url: "https://truepath406.com/services/lead-response",
    type: "website",
    images: [{ url: "/images/lead-response.webp", width: 1024, height: 1024, alt: "Lead response and follow-up systems for service businesses" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | True Path Digital`,
    description,
    images: ["/images/lead-response.webp"],
  },
};

export default function LeadResponseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
