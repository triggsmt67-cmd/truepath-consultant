// These same destinations appear in navigation, contextual links and schema.
export const serviceLinks = {
  profile: { href: "/services/google-profile", name: "Google Business Profile & local search" },
  website: { href: "/services/website-builds", name: "Website design & repair" },
  response: { href: "/services/lead-response", name: "Missed calls & estimate follow-up" },
  chatgpt: { href: "/services/chatgpt-business-profile", name: "ChatGPT Business Profile help" },
} as const;

export const auditLink = { href: "/marketing-audit", name: "Marketing Audit" };
export const checkupLink = { href: "/checkup", name: "Free Marketing Checkup" };
export const serviceIndex = { href: "/services", name: "All services" };
export const articlesLink = { href: "/insights", name: "All articles" };
export const workLink = { href: "/work", name: "My Work" };
export const reviewLink = { href: "/google-review-comparison", name: "Compare Google Reviews" };

export const qrLink={href:"/google-review-link-generator",name:"Google Review Link & QR Code"};
export const profileAuditLink={href:"/google-business-profile-audit",name:"Business Profile Audit"};
export const toolLibrary = { href: articlesLink.href, name: "Articles & Tools" };
export const googleTools = [
  { ...profileAuditLink, label: "Audit your Google Business Profile", task: "Check whether a customer can find your service, call the right number and request a visit." },
  { ...reviewLink, label: "Compare Google reviews", task: "See how often nearby shops get reviews and which jobs their customers mention." },
  { ...qrLink, label: "Create a Google review link and QR code", task: "Send a link with the invoice or print a sign for the service counter." },
] as const;
export const privateTools=[reviewLink,qrLink,profileAuditLink].map(x=>x.href);
