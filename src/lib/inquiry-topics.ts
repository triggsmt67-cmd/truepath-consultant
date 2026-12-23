import { auditServiceSchema } from "@/lib/marketing-audit";
import { auditLink, checkupLink, serviceLinks } from "./site-links";

// Match the drawer and email to the visitor's subject. Only public
// labels go into the message, never the address bar or campaign parameters.
const topics = {
  missoula: {
    label: "Missoula marketing consultation",
    prompt: "What kind of work would you like to book more of in Missoula?",
  },
  profile: {
    label: "Google Business Profile",
    prompt: "Share your business name or Maps link and the job or listing problem you want to check.",
  },
  reviews: {
    label: "Customer reviews",
    prompt: "Where do you get stuck asking for reviews or responding to them?",
  },
  website: {
    label: "Website review",
    prompt: "Tell me about a page or a service you want me to look at.",
  },
  response: {
    label: "Lead follow-up",
    prompt: "Tell me about a recent call or estimate that stalled.",
  },
  chatgpt: {
    label: "ChatGPT Business Profile",
    prompt: "What kind of business do you run, and what do you want to check?",
  },
  audit: {
    label: "Under the Hood Audit",
    prompt: "Tell me about a recent inquiry or an estimate that went quiet.",
  },
  agency: {
    label: "Marketing reports",
    prompt: "What question does your marketing report leave unanswered?",
  },
  project: {
    label: "Project inquiry",
    prompt: "Which project caught your eye, and what would you like to change?",
  },
  general: {
    label: "Talk with Trevor",
    prompt: "A recent call, an estimate or a question about your marketing",
  },
};

const pageTopics = new Map<string, keyof typeof topics>([
  ["/missoula", "missoula"],
  ["/work", "project"],
  ["/checkup", "agency"],
  ["/marketing-audit", "audit"],
  ["/services/google-profile", "profile"],
  ["/services/website-builds", "website"],
  ["/services/lead-response", "response"],
  ["/services/chatgpt-business-profile", "chatgpt"],
  ["/insights/the-leak-every-home-service-business-should-measure", "response"],
  ["/insights/how-to-follow-up-on-an-estimate-before-it-goes-cold", "response"],
  ["/insights/home-service-booking", "response"],
  ["/insights/wrong-google-review-business-reputation", "reviews"],
  ["/insights/reviews-feel-awkward-when-theres-no-process", "reviews"],
  ["/insights/hvac-diagnostic-fee-on-website", "website"],
  ["/insights/plumbing-website-booking-vs-requests", "website"],
  ["/insights/service-business-website", "website"],
  ["/insights/thin-service-pages-look-generic", "website"],
  ["/insights/businesses-in-chatgpt-for-service-businesses", "chatgpt"],
  ["/insights/local-service-business-google-visibility", "profile"],
  ["/insights/google-profile-is-killing-your-local-visibility", "profile"],
  ["/insights/hvac-marketing-agency-red-flags", "agency"],
  ["/insights/diagnose-a-slow-month", "audit"],
  ["/insights/ai-search-visibility-why-local-businesses-are-disappearing", "profile"],
  ["/insights/clear-marketing-decisions-for-montana-business-owners", "agency"],
  ["/insights/marketing-attention-is-the-scarce-resource-and-that-changes-everything", "website"],
  ["/insights/marketing-tactics-business-owners-can-safely-ignore-in-2026", "agency"],
  ["/insights/technician-utilization-profit-leak", "response"],
  ["/insights/the-1-profit-leak-in-a-service-business", "audit"],
  ["/insights/the-digital-inversion-why-your-business-is-vanishing-from-ai-search", "profile"],
  ["/insights/what-ai-cant-replace-the-surprising-value-of-experience", "audit"],
  ["/insights/why-digital-marketing-fails-early", "website"],
]);

export function inquiryTopic(path: string) {
  return topics[pageTopics.get(path) ?? "general"];
}

export function articleNextStep(slug: string) {
  const topic = pageTopics.get("/insights/" + slug);
  switch (topic) {
    case "profile":
    case "reviews":
      return { href: serviceLinks.profile.href, name: "Google Business Profile help" };
    case "response":
      return { href: serviceLinks.response.href, name: "Explore lead follow-up" };
    case "website":
    case "chatgpt":
      return serviceLinks[topic];
    case "agency":
      return checkupLink;
    default:
      return { href: auditLink.href, name: `See the ${auditServiceSchema.offers.price} audit` };
  }
}
