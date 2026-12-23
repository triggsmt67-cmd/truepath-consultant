export const auditServiceSchema = {
  "@type": "Service",
  "@id": "https://truepath406.com/#under-the-hood-audit",
  name: "Marketing Audit for Local Service Businesses",
  alternateName: "Under the Hood Audit",
  url: "https://truepath406.com/marketing-audit",
  serviceType: "Marketing audit for service businesses",
  description: "Review of one priority service in one area, covering up to ten Google, Maps and AI searches, three local competitors, website inquiries and available booking records. Includes two verified fixes, a written 90-day action plan and a 30-minute review call.",
  provider: {
    "@id": "https://truepath406.com/#business",
  },
  areaServed: { "@type": "State", name: "Montana" },
  audience: {
    "@type": "Audience",
    audienceType: "Owner-operated service businesses",
  },
  offers: {
    "@type": "Offer",
    name: "One-time marketing audit with two agreed fixes",
    description: "Up to three hours of implementation across both fixes. No monthly commitment. Larger projects are quoted separately.",
    seller: { "@id": "https://truepath406.com/#business" },
    url: "https://truepath406.com/marketing-audit",
    price: "795",
    priceCurrency: "USD",
  },
};
