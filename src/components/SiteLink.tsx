"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ComponentPropsWithoutRef } from "react";
import { privateTools } from "@/lib/site-links";

type Props = ComponentPropsWithoutRef<"a"> & { href: string };

export default function SiteLink({ href, onMouseEnter, onFocus, ...props }: Props) {
  const current = usePathname();
  const [intent, setIntent] = useState(false);
  const [path] = href.split(/[?#]/);

  // Keep fragment navigation on home/work and isolate the tools in both directions.
  // Browser Back must not restore a tool inside a document that loaded tag manager.
  if (path === "/" || path === "/work" || privateTools.includes(path) || privateTools.includes(current)) {
    return <a href={href} onMouseEnter={onMouseEnter} onFocus={onFocus} {...props} />;
  }

  // Avoid fetching every destination as soon as a menu or directory is visible.
  return (
    <Link
      href={href}
      prefetch={intent ? null : false}
      onMouseEnter={event => { setIntent(true); onMouseEnter?.(event); }}
      onFocus={event => { setIntent(true); onFocus?.(event); }}
      {...props}
    />
  );
}
