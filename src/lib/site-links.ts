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
