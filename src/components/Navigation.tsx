import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "./SiteLink";
import { articlesLink, auditLink, checkupLink, qrLink, profileAuditLink, reviewLink, serviceIndex, serviceLinks, workLink } from "@/lib/site-links";
import styles from "./Navigation.module.css";

type Destination = { href: string; name: string };
const navigation: (Destination & { pages?: Destination[] })[] = [
  { ...serviceIndex, name: "Services", pages: [serviceIndex, ...Object.values(serviceLinks)] },
  auditLink,
  workLink,
  { ...articlesLink, name: "Articles & Tools", pages: [articlesLink, qrLink, reviewLink, profileAuditLink, checkupLink] },
];

export default function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const mobile = Boolean(onNavigate);
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function show(href: string | null) {
    clearTimeout(timer.current);
    setOpen(href);
  }

  function follow() {
    show(null);
    onNavigate?.();
  }

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!list.current?.contains(event.target as Node)) setOpen(null);
    }
    if (!mobile) document.addEventListener("pointerdown", outside);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
    };
  }, [mobile]);

  return (
    <ul ref={list} className={mobile ? styles.mobile : styles.desktop}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          list.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
          show(null);
        }
      }}>
      {navigation.map(({ href, name, pages }) => {
        const expanded = open === href;
        const id = (mobile ? "mobile-" : "main-") + href.slice(1) + "-links";
        const current = path === href ? "page" : path.startsWith(href + "/") || pages?.some(page => page.href === path) ? "location" : undefined;
        return (
          <li key={href}
            onBlur={event => {
              if (!mobile && !event.currentTarget.contains(event.relatedTarget)) show(null);
            }}
            onPointerEnter={event => {
              if (mobile || event.pointerType !== "mouse") return;
              clearTimeout(timer.current);
              timer.current = setTimeout(() => setOpen(pages ? href : null), 120);
            }}
            onPointerLeave={event => {
              if (mobile || event.pointerType !== "mouse") return;
              clearTimeout(timer.current);
              if (!event.currentTarget.contains(document.activeElement)) {
                timer.current = setTimeout(() => setOpen(null), 160);
              }
            }}>
            <div className={styles.row}>
              {(!mobile || !pages) && (
                <Link href={href} onClick={follow} aria-current={current} className={mobile ? styles.parent : "route-link"}>
                  {name}
                </Link>
              )}
              {pages && (
                <button type="button" className={mobile ? styles.parent : styles.toggle}
                  aria-label={mobile ? undefined : name + " submenu"}
                  aria-expanded={expanded} aria-controls={id}
                  data-current={current} onClick={() => show(expanded ? null : href)}>
                  {mobile && name}
                  <ChevronDown aria-hidden="true" size={mobile ? 21 : 16} />
                </button>
              )}
            </div>
            {pages && (
              <div className={styles.panel} id={id} hidden={!expanded}>
                <ul>
                  {pages.map(page => (
                    <li key={page.href}>
                      <Link href={page.href} onClick={follow} aria-current={page.href === path ? "page" : undefined}>
                        {page.name}
                        <ArrowUpRight aria-hidden="true" size={16} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
