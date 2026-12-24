// Short link labels for the guides we recommend. The sitemap test checks these destinations.
export const guideLabels = {
  "fewer-calls-from-google-check-where-requests-land": "Fewer calls from Google? Check where requests land",
  "the-leak-every-home-service-business-should-measure": "How to measure jobs lost to missed calls",
  "wrong-google-review-business-reputation": "What to do about a wrong Google review",
  "hvac-diagnostic-fee-on-website": "Should you publish your HVAC diagnostic fee?",
  "plumbing-website-booking-vs-requests": "Does your plumbing website book a visit or just send a request?",
  "businesses-in-chatgpt-for-service-businesses": "What to check if your business is missing from ChatGPT Business Hub",
  "local-service-business-google-visibility": "What to expect from local SEO for a service business",
  "hvac-marketing-agency-red-flags": "Seven red flags to look for in an HVAC marketing agency",
  "technician-utilization-profit-leak": "How technician scheduling affects profit",
  "service-business-website": "What customers need to see on your website in 10 seconds",
  "how-to-follow-up-on-an-estimate-before-it-goes-cold": "How to follow up before an estimate goes cold",
  "thin-service-pages-look-generic": "How to make a service page specific to your business",
  "reviews-feel-awkward-when-theres-no-process": "How to build a consistent review request process",
  "diagnose-a-slow-month": "How to diagnose a slow month",
  "the-1-profit-leak-in-a-service-business": "Where profit slips away in a service business",
  "google-profile-is-killing-your-local-visibility": "Why Google Maps shows you for one service and misses another",
  "home-service-booking": "How to measure bookings from your last 30 inquiries",
  "marketing-attention-is-the-scarce-resource-and-that-changes-everything": "Why customer attention is getting harder to earn",
  "marketing-tactics-business-owners-can-safely-ignore-in-2026": "Five marketing tactics small businesses can skip in 2026",
  "ai-search-visibility-why-local-businesses-are-disappearing": "What helps AI search engines recognize a trustworthy business",
  "why-digital-marketing-fails-early": "Why digital marketing fails early",
  "the-digital-inversion-why-your-business-is-vanishing-from-ai-search": "Why a business can disappear from AI search",
  "clear-marketing-decisions-for-montana-business-owners": "How Montana business owners can assess their marketing",
  "what-ai-cant-replace-the-surprising-value-of-experience": "Where human experience still matters when using AI",
};

type Guide = keyof typeof guideLabels;

export const relatedArticles: Record<string, readonly Guide[]> = {
  "the-leak-every-home-service-business-should-measure": [
    "diagnose-a-slow-month",
    "technician-utilization-profit-leak",
  ],
  "wrong-google-review-business-reputation": [
    "google-profile-is-killing-your-local-visibility",
    "local-service-business-google-visibility",
  ],
  "hvac-diagnostic-fee-on-website": [
    "hvac-marketing-agency-red-flags",
    "how-to-follow-up-on-an-estimate-before-it-goes-cold",
  ],
  "plumbing-website-booking-vs-requests": [
    "service-business-website",
    "the-leak-every-home-service-business-should-measure",
  ],
  "businesses-in-chatgpt-for-service-businesses": [
    "ai-search-visibility-why-local-businesses-are-disappearing",
    "google-profile-is-killing-your-local-visibility",
  ],
  "local-service-business-google-visibility": [
    "google-profile-is-killing-your-local-visibility",
    "hvac-marketing-agency-red-flags",
  ],
  "hvac-marketing-agency-red-flags": [
    "clear-marketing-decisions-for-montana-business-owners",
    "diagnose-a-slow-month",
  ],
  "technician-utilization-profit-leak": [
    "the-leak-every-home-service-business-should-measure",
    "home-service-booking",
  ],
  "service-business-website": [
    "plumbing-website-booking-vs-requests",
    "hvac-diagnostic-fee-on-website",
  ],
  "how-to-follow-up-on-an-estimate-before-it-goes-cold": [
    "the-1-profit-leak-in-a-service-business",
    "diagnose-a-slow-month",
  ],
  "thin-service-pages-look-generic": [
    "service-business-website",
    "hvac-diagnostic-fee-on-website",
  ],
  "reviews-feel-awkward-when-theres-no-process": [
    "local-service-business-google-visibility",
    "ai-search-visibility-why-local-businesses-are-disappearing",
  ],
  "diagnose-a-slow-month": [
    "the-leak-every-home-service-business-should-measure",
    "the-1-profit-leak-in-a-service-business",
  ],
  "the-1-profit-leak-in-a-service-business": [
    "technician-utilization-profit-leak",
    "home-service-booking",
  ],
  "google-profile-is-killing-your-local-visibility": [
    "fewer-calls-from-google-check-where-requests-land",
    "local-service-business-google-visibility",
    "wrong-google-review-business-reputation",
  ],
  "home-service-booking": [
    "plumbing-website-booking-vs-requests",
    "diagnose-a-slow-month",
  ],
  "marketing-attention-is-the-scarce-resource-and-that-changes-everything": [
    "marketing-tactics-business-owners-can-safely-ignore-in-2026",
    "why-digital-marketing-fails-early",
  ],
  "marketing-tactics-business-owners-can-safely-ignore-in-2026": [
    "marketing-attention-is-the-scarce-resource-and-that-changes-everything",
    "clear-marketing-decisions-for-montana-business-owners",
  ],
  "ai-search-visibility-why-local-businesses-are-disappearing": [
    "the-digital-inversion-why-your-business-is-vanishing-from-ai-search",
    "thin-service-pages-look-generic",
  ],
  "why-digital-marketing-fails-early": [
    "marketing-attention-is-the-scarce-resource-and-that-changes-everything",
    "marketing-tactics-business-owners-can-safely-ignore-in-2026",
  ],
  "the-digital-inversion-why-your-business-is-vanishing-from-ai-search": [
    "businesses-in-chatgpt-for-service-businesses",
    "what-ai-cant-replace-the-surprising-value-of-experience",
  ],
  "clear-marketing-decisions-for-montana-business-owners": [
    "marketing-tactics-business-owners-can-safely-ignore-in-2026",
    "why-digital-marketing-fails-early",
  ],
  "what-ai-cant-replace-the-surprising-value-of-experience": [
    "technician-utilization-profit-leak",
    "ai-search-visibility-why-local-businesses-are-disappearing",
  ],
};
