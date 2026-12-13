import type { Metadata } from "next";
import { organization } from "@/lib/site-identity";
import { serviceLinks } from "@/lib/site-links";

const title = "Google Business Profile Help in Missoula";
const description = "Missing from Google Maps for a job you do? Compare two Missoula searches, see what I fixed for a local shop or request a 15-minute review with Trevor Riggs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: serviceLinks.profile.href,
  },
  openGraph: {
    title,
    description,
    url: serviceLinks.profile.href,
    siteName: organization.name,
    type: "website",
    images: [{ url: "/images/google-profile.webp", width: 1024, height: 1024, alt: "Google Business Profile optimization for local service businesses" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${organization.name}`,
    description,
    images: ["/images/google-profile.webp"],
  },
};

export default function GoogleProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
