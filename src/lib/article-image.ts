import { getImageProps } from "next/image";
import { origin } from "./site-identity";

export const articleImageSizes = "(min-width: 1440px) 530px, (min-width: 1024px) 40vw, 86vw";

// WordPress sends noindex on its upload URLs. Use the public image actually
// rendered by Next on the article, keeping the admin host out of the index.
export function publicArticleImage(source?: string) {
  if (!source) return origin + "/images/true-path-mountain-road.webp";
  const { props } = getImageProps({ src: source, sizes: articleImageSizes, fill: true, alt: "" });
  return new URL(props.src, origin).href;
}

// Only public WordPress uploads use the optimizer. Leave external images and
// locally hosted diagrams (including their download links) intact.
export function articleIllustration(source: string, sizes?: string) {
  if (!/^https:\/\/admin\.truepath406\.com\/wp-content\/uploads\/\d{4}\/\d{2}\/[^/?#]+\.(?:webp|png|jpe?g|avif)$/i.test(source)) return;
  const { props } = getImageProps({ src: source, sizes: sizes || "100vw", fill: true, alt: "" });
  return { src: props.src, srcSet: props.srcSet };
}
