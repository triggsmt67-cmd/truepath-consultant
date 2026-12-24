import "server-only";

import sanitizeHtml from "sanitize-html";
import articleCopy from "./article-headings.json";

const articleHeadings = new Map(Object.entries(articleCopy));

export function articleInvitation(slug: string): string {
  return articleHeadings.get(slug)?.invitation ?? "Want a second opinion on your marketing?";
}

interface InternalLinkSpec {
  phrase: string;
  href: string;
}

const internalLinksBySlug: Record<string, InternalLinkSpec[]> = {
  "the-leak-every-home-service-business-should-measure": [
    { phrase: "your Google profile", href: "/services/google-profile" },
  ],
  "wrong-google-review-business-reputation": [
    { phrase: "your Business Profile", href: "/services/google-profile" },
  ],
  "hvac-diagnostic-fee-on-website": [
    { phrase: "furnace repair page", href: "/insights/thin-service-pages-look-generic" },
    { phrase: "repair page on your phone", href: "/insights/service-business-website" },
    { phrase: "form only sends a request", href: "/insights/plumbing-website-booking-vs-requests" },
    { phrase: "inquiries that turn into booked visits", href: "/insights/home-service-booking" },
  ],
  "plumbing-website-booking-vs-requests": [
    { phrase: "rebuild the site", href: "/services/website-builds" },
    { phrase: "your water heater page", href: "/insights/thin-service-pages-look-generic" },
    { phrase: "the form sends it", href: "/services/lead-response" },
  ],
  "businesses-in-chatgpt-for-service-businesses": [
    { phrase: "website and public listings", href: "/insights/local-service-business-google-visibility" },
  ],
  "local-service-business-google-visibility": [
    { phrase: "Google Business Profile category", href: "/services/google-profile" },
    { phrase: "your website to explain the details", href: "/services/website-builds" },
    { phrase: "review link", href: "/insights/reviews-feel-awkward-when-theres-no-process" },
    { phrase: "inquiry record", href: "/insights/home-service-booking" },
  ],
  "hvac-marketing-agency-red-flags": [
    { phrase: "a full audit", href: "/marketing-audit" },
    { phrase: "what happens after the phone rings", href: "/services/lead-response" },
    { phrase: "website design", href: "/services/website-builds" },
    { phrase: "your Google Business Profile", href: "/services/google-profile" },
  ],
  "technician-utilization-profit-leak": [
    { phrase: "profitable on paper", href: "/insights/the-1-profit-leak-in-a-service-business" },
    { phrase: "same-day response", href: "/services/lead-response" },
    { phrase: "judgment, trust, speed", href: "/insights/what-ai-cant-replace-the-surprising-value-of-experience" },
  ],
  "service-business-website": [
    { phrase: "routing problem", href: "/services/website-builds" },
    { phrase: "service pages", href: "/insights/thin-service-pages-look-generic" },
    { phrase: "click-to-call taps", href: "/services/lead-response" },
  ],
  "how-to-follow-up-on-an-estimate-before-it-goes-cold": [
    { phrase: "response time", href: "/insights/the-leak-every-home-service-business-should-measure" },
    { phrase: "Your reviews", href: "/insights/reviews-feel-awkward-when-theres-no-process" },
    { phrase: "estimate-to-close rate", href: "/insights/home-service-booking" },
    { phrase: "estimate process", href: "/services/lead-response" },
  ],
  "thin-service-pages-look-generic": [
    { phrase: "how real people read service pages", href: "/services/website-builds" },
    { phrase: "review snippets", href: "/insights/reviews-feel-awkward-when-theres-no-process" },
  ],
  "reviews-feel-awkward-when-theres-no-process": [
    { phrase: "thank-you text", href: "/services/lead-response" },
    { phrase: "incoming reviews got a response", href: "/insights/wrong-google-review-business-reputation" },
  ],
  "diagnose-a-slow-month": [
    { phrase: "conversion problem", href: "/services/website-builds" },
    { phrase: "Google Business Profile", href: "/services/google-profile" },
    { phrase: "call answer rate", href: "/services/lead-response" },
  ],
  "the-1-profit-leak-in-a-service-business": [
    { phrase: "never converted", href: "/insights/how-to-follow-up-on-an-estimate-before-it-goes-cold" },
    { phrase: "More marketing spend", href: "/insights/diagnose-a-slow-month" },
    { phrase: "fix the right things", href: "/marketing-audit" },
    { phrase: "converted to booked jobs", href: "/services/lead-response" },
  ],
  "google-profile-is-killing-your-local-visibility": [
    { phrase: "website linked from your profile", href: "/services/website-builds" },
    { phrase: "direct review link", href: "/insights/reviews-feel-awkward-when-theres-no-process" },
    { phrase: "furnace repair page", href: "/insights/hvac-diagnostic-fee-on-website" },
  ],
  "home-service-booking": [
    { phrase: "missed caller", href: "/insights/the-leak-every-home-service-business-should-measure" },
    { phrase: "follow-up timing", href: "/insights/how-to-follow-up-on-an-estimate-before-it-goes-cold" },
  ],
  "marketing-attention-is-the-scarce-resource-and-that-changes-everything": [
    { phrase: "Case studies", href: "/work" },
    { phrase: "landing page", href: "/services/website-builds" },
  ],
  "marketing-tactics-business-owners-can-safely-ignore-in-2026": [
    { phrase: "dedicated landing page", href: "/services/website-builds" },
    { phrase: "photos of real work", href: "/insights/thin-service-pages-look-generic" },
    { phrase: "Route leads", href: "/services/lead-response" },
    { phrase: "review requests", href: "/insights/reviews-feel-awkward-when-theres-no-process" },
  ],
  "ai-search-visibility-why-local-businesses-are-disappearing": [
    { phrase: "ChatGPT", href: "/insights/businesses-in-chatgpt-for-service-businesses" },
    { phrase: "local websites", href: "/services/website-builds" },
    { phrase: "review recency", href: "/insights/reviews-feel-awkward-when-theres-no-process" },
  ],
  "why-digital-marketing-fails-early": [
    { phrase: "landing page", href: "/insights/service-business-website" },
    { phrase: "city pages", href: "/insights/local-service-business-google-visibility" },
  ],
  "the-digital-inversion-why-your-business-is-vanishing-from-ai-search": [
    { phrase: "AI Search Visibility", href: "/insights/ai-search-visibility-why-local-businesses-are-disappearing" },
    { phrase: "generic blog posts", href: "/insights/thin-service-pages-look-generic" },
    { phrase: "Google Maps", href: "/insights/google-profile-is-killing-your-local-visibility" },
  ],
  "clear-marketing-decisions-for-montana-business-owners": [
    { phrase: "marketing report", href: "/insights/hvac-marketing-agency-red-flags" },
    { phrase: "your marketing budget", href: "/insights/diagnose-a-slow-month" },
    { phrase: "AI search", href: "/insights/ai-search-visibility-why-local-businesses-are-disappearing" },
  ],
};

const allowedTags = [
  ...sanitizeHtml.defaults.allowedTags,
  "figure",
  "figcaption",
  "img",
  "picture",
  "source",
  "iframe",
];

// Match the relevant page replacements in next.config.ts. Normalize anchors,
// rather than all HTML, so CMS image/API URLs and external sources stay intact.
const legacyPagePaths: Record<string, string> = {
  "/solutions": "/services",
  "/solutions/local-authority": "/services/google-profile",
  "/solutions/review-system": "/services/google-profile",
  "/solutions/local-services-ads": "/services/google-profile",
  "/solutions/website-conversion": "/services/website-builds",
  "/solutions/lead-velocity": "/services/lead-response",
  "/solutions/estimate-follow-up": "/services/lead-response",
  "/solutions/demand-audit": "/marketing-audit",
  "/trust-calculator": "/marketing-audit",
  "/tools/marketing-checkup": "/checkup",
  "/tools/hvac-marketing-checkup": "/checkup",
};

function normalizeInternalHref(href: string): string {
  if (!href.startsWith("/") && !/^https?:\/\//i.test(href)) return href;

  try {
    const origin = "https://truepath406.com";
    const url = new URL(href, origin);
    if (!["truepath406.com", "www.truepath406.com", "truepathdigital.com", "www.truepathdigital.com"].includes(url.hostname.toLowerCase())) {
      return href;
    }

    const path = url.pathname.replace(/\/+$/, "") || "/";
    const destination = legacyPagePaths[path]
      || (path === "/blog" ? "/insights" : path.replace(/^\/blog\//, "/insights/"));
    const target = new URL(destination, origin);
    // Keep navigation on the current deployment, including local previews.
    // A path beginning with // would become a protocol-relative external URL.
    if (target.origin !== origin || target.pathname.startsWith("//")) return href;
    target.search = url.search;
    target.hash = url.hash || target.hash;

    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return href;
  }
}

// Scope repairs to the article and the obsolete link. If the editor changes
// the source in WordPress, the new citation takes precedence.
function articleReference(slug: string | undefined, href: string): { href: string; text?: string } {
  if (slug === "businesses-in-chatgpt-for-service-businesses" &&
      href === "https://gardencityplumbing.com/plumbing/water-heaters/") {
    return { href: "https://www.gardencityplumbing.com/residential-plumbing/plumbing-equipment" };
  }
  if (slug === "service-business-website" &&
      href === "https://support.google.com/adsense/answer/6199883?hl=en") {
    return { href: "https://admanager.google.com/home/resources/whats-next-mobile-web/" };
  }
  if (slug === "diagnose-a-slow-month") {
    if (href === "https://support.google.com/localservices/answer/7527305?hl=en") {
      return { href: "https://support.google.com/business/answer/9918094", text: "Google Business Profile performance metrics" };
    }
    if (href === "https://www.getjobber.com/home-service-trends-report/") {
      return { href, text: "Jobber’s 2026 Home Service Trends Report" };
    }
  }
  return { href: normalizeInternalHref(href) };
}

function insertLink(
  html: string,
  { phrase, href }: InternalLinkSpec,
): { html: string; inserted: boolean } {
  const tokens = html.split(/(<[^>]+>)/g);
  let anchorDepth = 0;
  let blockedDepth = 0;
  let eligibleDepth = 0;
  let inserted = false;
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const words = new RegExp(`\\b${escaped}\\b`, "i");

  const result = tokens.map((token) => {
    if (!token.startsWith("<")) {
      if (
        inserted ||
        anchorDepth > 0 ||
        blockedDepth > 0 ||
        eligibleDepth === 0
      ) {
        return token;
      }

      const index = token.search(words);
      if (index === -1) return token;

      inserted = true;
      const matchedPhrase = token.slice(index, index + phrase.length);
      return `${token.slice(0, index)}<a href="${href}" data-internal-link="true">${matchedPhrase}</a>${token.slice(index + phrase.length)}`;
    }

    const tagMatch = token.match(/^<\s*(\/?)\s*([a-z0-9]+)/i);
    if (!tagMatch) return token;

    const isClosing = tagMatch[1] === "/";
    const tagName = tagMatch[2].toLowerCase();
    const isSelfClosing =
      /\/\s*>$/.test(token) ||
      ["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"].includes(
        tagName,
      );
    const isBlocked = [
      "code",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "pre",
      "script",
      "style",
    ].includes(tagName);
    const isEligible = ["li", "p"].includes(tagName);

    if (isClosing) {
      if (tagName === "a") anchorDepth = Math.max(0, anchorDepth - 1);
      if (isBlocked) blockedDepth = Math.max(0, blockedDepth - 1);
      if (isEligible) eligibleDepth = Math.max(0, eligibleDepth - 1);
    } else if (!isSelfClosing) {
      if (tagName === "a") anchorDepth += 1;
      if (isBlocked) blockedDepth += 1;
      if (isEligible) eligibleDepth += 1;
    }

    return token;
  });

  return { html: result.join(""), inserted };
}

function addCanonicalInternalLinks(html: string, slug?: string): string {
  if (!slug) return html;

  // The same service URLs are also used correctly elsewhere in these posts.
  // Only correct the two mismatched anchors while their labels still match.
  if (slug === "service-business-website" || slug === "technician-utilization-profit-leak") {
    html = html.replace(
      /(<a\b[^>]*?\shref\s*=\s*)(["'])([^"']+)\2([^>]*)>(Local Services Ads|Estimate close rate)<\/a>/gi,
      (original, prefix, quote, href, attributes, label) => {
        const path = normalizeInternalHref(href);
        let destination;
        if (slug === "service-business-website" && label === "Local Services Ads" && path === "/services/google-profile") {
          destination = "https://business.google.com/us/ad-solutions/local-service-ads/";
        } else if (slug === "technician-utilization-profit-leak" && label === "Estimate close rate" && path === "/services/lead-response") {
          destination = "/insights/how-to-follow-up-on-an-estimate-before-it-goes-cold";
        }
        return destination ? `${prefix}${quote}${destination}${quote}${attributes}>${label}</a>` : original;
      },
    );
  }

  const linkSpecs = internalLinksBySlug[slug];
  if (!linkSpecs) return html;

  // Respect links the author already placed, including old absolute URLs.
  const editorialLinks = new Set<string>();
  for (const match of html.matchAll(/<a\b[^>]*?\shref\s*=\s*(["'])([^"']*)\1/gi)) {
    const href = normalizeInternalHref(match[2]);
    editorialLinks.add(href.split(/[?#]/)[0]);
  }
  let linkedHtml = html;

  for (const linkSpec of linkSpecs) {
    if (editorialLinks.has(linkSpec.href)) continue;
    const result = insertLink(linkedHtml, linkSpec);
    linkedHtml = result.html;

    if (!result.inserted) {
      console.warn(
        `Internal link phrase "${linkSpec.phrase}" was not found in "${slug}".`,
      );
    }
  }

  return linkedHtml;
}

function normalizeHeadingText(value: string): string {
  return sanitizeHtml(value, {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function normalizeCmsHeadings(html: string, articleTitle?: string, slug?: string): string {
  const normalizedTitle = articleTitle
    ? normalizeHeadingText(articleTitle)
    : undefined;
  let removedDuplicateTitle = false;

  const body = html.replace(
    /<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi,
    (_fullMatch, attributes: string, content: string) => {
      if (
        normalizedTitle &&
        !removedDuplicateTitle &&
        normalizeHeadingText(content) === normalizedTitle
      ) {
        removedDuplicateTitle = true;
        return "";
      }

      return `<h2${attributes}>${content}</h2>`;
    },
  );

  const article = slug && articleHeadings.get(slug);
  if (!article) return body;

  // Only replace an exact heading in its own article. Keep editorial links,
  // anchors and newer WordPress wording intact. Sanitize the result as usual.
  const sections = new Map(Object.entries(article.sections));
  return body.replace(
    /(<h([2-6])\b[^>]*>)([^<]*|<strong>[^<]*<\/strong>)(<\/h\2>)/gi,
    (original, open: string, _level: string, content: string, close: string) => {
      if (!content.trim() && open === '<h2 class="wp-block-heading">') return "";
      const text = sanitizeHtml(content, { allowedTags: [], allowedAttributes: {} }).trim();
      const revised = sections.get(text);
      if (!revised) return original;
      const heading = content.startsWith("<strong>") ? `<strong>${revised}</strong>` : revised;
      return open + heading + close;
    },
  );
}

function removeEditorialArtifacts(html: string): string {
  return html
    .replace(/\s*\[Insert link[^\]]*\]/gi, "")
    .replace(
      /\s*<p\b[^>]*>\s*<strong>\s*Links added\s*<\/strong>\s*<\/p>[\s\S]*$/i,
      "",
    );
}

export function sanitizeWordPressHtml(
  html: string,
  slug?: string,
  articleTitle?: string,
  illustration?: (src: string, sizes?: string) => { src: string; srcSet?: string } | undefined,
): string {
  if (!html) return "";

  const cleanedHtml = normalizeCmsHeadings(
    removeEditorialArtifacts(
      html.replace(/<p><a class="more-link".*?<\/a><\/p>/gi, ""),
    ),
    articleTitle,
    slug,
  );

  const normalizedHtml = addCanonicalInternalLinks(cleanedHtml, slug);

  return sanitizeHtml(normalizedHtml, {
    allowedTags,
    // Ignore editor placeholders, including a blank duplicate of the next paragraph’s ID.
    exclusiveFilter: ({ tag, attribs, text, mediaChildren }) =>
      (tag === "img" && attribs.src === "https://html.onlineviewer.net/INSERT_URL") ||
      (tag === "p" && attribs.id === "ember79" && !text.trim() && !mediaChildren.length),
    allowedAttributes: {
      "*": ["class", "id", "title", "aria-*", "data-*"],
      a: ["href", "name", "target", "rel"],
      blockquote: ["cite"],
      iframe: [
        "src",
        "width",
        "height",
        "allow",
        "allowfullscreen",
        "frameborder",
        "loading",
        "title",
      ],
      img: [
        "src",
        "alt",
        "width",
        "height",
        "loading",
        "decoding",
        "srcset",
        "sizes",
      ],
      li: ["value"],
      ol: ["start", "reversed", "type"],
      source: ["src", "srcset", "type", "media", "sizes"],
      time: ["datetime"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedIframeHostnames: [
      "www.youtube.com",
      "youtube.com",
      "www.youtube-nocookie.com",
      "player.vimeo.com",
    ],
    transformTags: {
      img: (tagName, attribs) => {
        const image = illustration?.(attribs.src, attribs.sizes);
        if (image) {
          attribs.src = image.src;
          if (image.srcSet) attribs.srcset = image.srcSet;
          else delete attribs.srcset;
        }
        return { tagName, attribs };
      },
      a: (tagName, attribs) => {
        const ref = articleReference(slug, attribs.href || "");
        if (ref.href) {
          if (attribs.id === attribs.href) delete attribs.id;
          attribs.href = ref.href;
        }
        if (attribs.target === "_blank") {
          const relValues = new Set((attribs.rel || "").split(/\s+/).filter(Boolean));
          relValues.add("noopener");
          relValues.add("noreferrer");
          attribs.rel = Array.from(relValues).join(" ");
        }
        return { tagName, attribs, ...(ref.text ? { text: ref.text } : {}) };
      },
    },
  });
}
