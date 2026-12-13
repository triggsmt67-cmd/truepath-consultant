import type { Metadata } from "next";

const title = "Missoula Web Design & Website Repair";
const description = "Should you fix the site you have or start over? Try the booking test and see how I handled repair calls and replacement estimates for a Montana HVAC shop.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/services/website-builds",
  },
  openGraph: {
    title,
    description,
    url: "https://truepath406.com/services/website-builds",
    type: "website",
    images: [{ url: "/images/website-builds.webp", width: 1024, height: 1024, alt: "Custom website design for local service businesses" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | True Path Digital`,
    description,
    images: ["/images/website-builds.webp"],
  },
};

export default function WebsiteBuildsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
