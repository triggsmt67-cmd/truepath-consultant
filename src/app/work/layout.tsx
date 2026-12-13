import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing & Website Case Studies",
  description: "See how local listings, service pages and online ordering changed for two Missoula auto shops, a Great Falls HVAC company and a manufacturer.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Marketing & Website Case Studies | True Path Digital",
    description: "See how local listings, service pages and online ordering changed for two Missoula auto shops, a Great Falls HVAC company and a manufacturer.",
    url: "https://truepath406.com/work",
    type: "website",
    images: [{ url: "/images/great-falls-heating-air.webp", width: 1280, height: 720, alt: "Great Falls Heating and Air website by True Path Digital" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketing & Website Case Studies | True Path Digital",
    description: "See how local listings, service pages and online ordering changed for two Missoula auto shops, a Great Falls HVAC company and a manufacturer.",
    images: ["/images/great-falls-heating-air.webp"],
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
