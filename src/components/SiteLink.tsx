import Link from "next/link";
import { privateTools } from "@/lib/site-links";
import type { ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"a"> & { href: string };

// The router can reuse a previous fragment on repeat visits (e.g. /#audit#contact).
// Use browser navigation for these two pages, including links back to their tops.
export default function SiteLink({ href, ...props }: Props) {
  // Start a clean document so an existing tag manager cannot follow visitors into the tool.
  const [path] = href.split(/[?#]/);
  if (path === "/" || path === "/work" || privateTools.includes(path)) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}
