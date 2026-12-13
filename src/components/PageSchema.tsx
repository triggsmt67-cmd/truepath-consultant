import { serializeJsonLd } from "@/lib/json-ld";
import { origin, organization, founder, website } from "@/lib/site-identity";

type Entity = { "@id": string; "@type": string; [key: string]: unknown };

type PageProps = {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "CollectionPage";
  parent?: { href: string; name: string };
  entity?: Entity;
  image?: string;
  questions?: { name: string; acceptedAnswer: { text: string } }[];
  free?: boolean;
  modified?: string;
};

// Keep each route's complete graph in its server-rendered page. Links use
// canonical URLs, while fragments distinguish the page from the thing it describes.
export default function PageSchema({
  path, name, description, type = "WebPage", parent, entity,
  image, questions, free, modified,
}: PageProps) {
  const home = path === "/";
  const url = home ? origin : origin + path;
  const pageId = new URL("#webpage", url).href;
  const trail = [
    { name: "Home", item: origin },
    ...(parent ? [{ name: parent.name, item: origin + parent.href }] : []),
    { name, item: url },
  ];

  const breadcrumbs = !home && path !== "/last-ten" ? {
    "@type": "BreadcrumbList",
    "@id": url + "#breadcrumbs",
    itemListElement: trail.map((step, index) => ({
      "@type": "ListItem", position: index + 1, ...step,
    })),
  } : undefined;

  const page = {
    "@type": type,
    "@id": pageId,
    name, description, url,
    inLanguage: "en-US",
    isPartOf: { "@id": website["@id"] },
    publisher: { "@id": organization["@id"] },
    mainEntity: home ? { "@id": organization["@id"] } : entity ? { "@id": entity["@id"] } : undefined,
    mentions: home && entity ? { "@id": entity["@id"] } : undefined,
    breadcrumb: breadcrumbs && { "@id": breadcrumbs["@id"] },
    primaryImageOfPage: image ? { "@type": "ImageObject", url: new URL(image, origin).href } : undefined,
    isAccessibleForFree: free,
    dateModified: modified,
    hasPart: questions?.length ? questions.map(({ name, acceptedAnswer }) => ({
      "@type": "Question", name,
      acceptedAnswer: { "@type": "Answer", text: acceptedAnswer.text },
    })) : undefined,
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      organization, founder, website, page,
      ...(breadcrumbs ? [breadcrumbs] : []),
      ...(entity ? [entity] : []),
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
