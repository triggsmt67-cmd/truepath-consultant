import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"a"> & { href: string };

// The router can reuse a previous fragment on repeat visits (e.g. /#audit#contact).
// Use browser navigation for these two pages, including links back to their tops.
export default function SiteLink({ href, ...props }: Props) {
  const [path] = href.split("#");
  if (path === "/" || path === "/work") return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}
