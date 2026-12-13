import type { Metadata } from "next";
import { Newsreader, Figtree } from "next/font/google";
import "./globals.css";
import { LeadDrawerProvider } from "@/context/LeadDrawerContext";
import LeadDrawer from "@/components/LeadDrawer";
import AnalyticsTracking from "@/components/AnalyticsTracking";
import { founder, origin, homeTitle, homeDescription, organization } from "@/lib/site-identity";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-inter",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: homeTitle,
    template: "%s | True Path Digital"
  },
  description: homeDescription,
  authors: [{ name: founder.name, url: founder.url }],
  creator: "Trevor Riggs",
  publisher: "True Path Digital",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: origin,
    siteName: organization.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/true-path-mountain-road.webp",
        width: 1774,
        height: 887,
        alt: "A Montana highway winding toward the mountains at dusk",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/images/true-path-mountain-road.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Marketing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${figtree.variable} antialiased`}
    >
      <head>
        <script
          id="google-tag-init"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TCVKPSGD" />
      </head>
      <body className="font-sans bg-background text-foreground flex flex-col min-h-screen">
        <AnalyticsTracking />
        <LeadDrawerProvider>
          {children}
          <LeadDrawer />
        </LeadDrawerProvider>
      </body>
    </html>
  );
}
