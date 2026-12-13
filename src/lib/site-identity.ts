export const origin = "https://truepath406.com";
export const homeTitle = "Marketing for Montana Service Businesses | True Path Digital";
export const homeDescription = "Trevor Riggs helps Montana service businesses find missed calls, fix website problems and follow up on estimates. Based in Lolo, serving clients across Montana.";

const phone = "+1-406-880-6992";
const email = "trevor@truepath406.com";
const businessId = origin + "/#business";
const founderId = origin + "/#trevor-riggs";

// True Path meets clients on site or online. Lolo is a base, not a public storefront.
export const organization = {
  "@type": "Organization",
  "@id": businessId,
  name: "True Path Digital",
  url: origin,
  sameAs: [
    "https://www.linkedin.com/company/true-path-digital/",
    "https://nextdoor.com/pages/true-path-digital-lolo-mt/",
  ],
  logo: {
    "@type": "ImageObject",
    "@id": origin + "/#logo",
    url: origin + "/images/logo.png",
    width: 153,
    height: 184,
  },
  description: "Marketing consulting for service businesses. On-site meetings in Lolo, Missoula, Hamilton and Polson, with remote consulting across Montana.",
  telephone: phone,
  email,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: phone,
    email,
    contactType: "sales",
    areaServed: "Montana",
    availableLanguage: "English",
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lolo",
    addressRegion: "MT",
    addressCountry: "US",
  },
  areaServed: { "@type": "State", name: "Montana" },
  founder: { "@id": founderId },
  hasOfferCatalog: { "@id": origin + "/services#catalog" },
};

export const founder = {
  "@type": "Person",
  "@id": founderId,
  name: "Trevor Riggs",
  jobTitle: "Founder",
  url: origin + "/#credibility",
  image: origin + "/images/trevor-riggs-author.webp",
  worksFor: { "@id": businessId },
};

export const website = {
  "@type": "WebSite",
  "@id": origin + "/#website",
  name: organization.name,
  url: origin,
  inLanguage: "en-US",
  publisher: { "@id": businessId },
};
