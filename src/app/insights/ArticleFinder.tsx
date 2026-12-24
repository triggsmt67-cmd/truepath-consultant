"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/SiteLink";
import { ArrowRight, Search, X } from "lucide-react";

type Article = { title: string; slug: string; date: string; excerpt: string; image?: string; alt?: string };

export default function ArticleFinder({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  function clearSearch() {
    setQuery("");
    search.current?.focus({ preventScroll: true });
  }
  const terms = query.trim().toLowerCase().split(/\s+/);
  const shown = articles.filter(({ title, excerpt }) =>
    terms.every(term => (title + " " + excerpt).toLowerCase().includes(term))
  );
  return (
    <>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
        <div className="flex w-full max-w-lg items-center gap-3 border-b border-muted-text focus-within:border-primary">
          <Search size={19} aria-hidden="true" className="shrink-0 text-primary" />
          <input
            ref={search}
            className="min-w-0 flex-1 py-4 outline-none focus-visible:outline-none"
            aria-label="Search article titles and summaries"
            placeholder="Search articles…"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
          {query && (
            <button type="button" aria-label="Clear search" className="cursor-pointer p-2 hover:text-primary" onClick={clearSearch}>
              <X size={18} />
            </button>
          )}
        </div>
        <p role="status" className="text-sm text-muted-text">{shown.length} {shown.length === 1 ? "article" : "articles"}</p>
      </div>
      {shown.length === 0 && (
        <p className="py-6 text-lg text-muted-text">
          Try a shorter phrase or{" "}
          <button type="button" className="cursor-pointer text-primary underline underline-offset-4" onClick={clearSearch}>show all articles</button>.
        </p>
      )}
      <div className="grid gap-x-9 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
        {shown.map(({ title, slug, date, excerpt, image, alt }, index) => {
          const lead = index === 0 && !query.trim();
          return (
            <article key={slug} className={lead ? "col-span-full border-b border-muted-border pb-12" : ""}>
              <div className={`group relative flex h-full flex-col gap-6 ${lead ? "lg:flex-row lg:items-center lg:gap-[var(--column-gap)]" : ""}`}>
                <div className={`relative aspect-video shrink-0 overflow-hidden bg-surface-alt ${lead ? "lg:w-1/2" : ""}`}>
                  <Image
                    src={image || "/images/true-path-mountain-road.webp"}
                    alt={image && alt ? alt : ""}
                    fill
                    sizes={lead ? "(min-width: 1024px) 42vw, 88vw" : "(max-width: 767px) 88vw, (max-width: 1023px) 44vw, 28vw"}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <p className="mb-3 text-xs font-medium tracking-wider text-primary uppercase">{lead && "Latest article · "}{date}</p>
                  <h2 id={"post-" + slug} className={`mb-3 font-serif leading-[1.12] tracking-tight text-pretty group-hover:text-primary ${lead ? "max-w-3xl text-4xl xl:text-5xl" : "text-[1.75rem]"}`}>
                    <Link href={`/insights/${slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:underline">{title}</Link>
                  </h2>
                  <p className={`mb-5 leading-relaxed text-muted-text ${lead ? "max-w-2xl line-clamp-4 lg:text-lg" : "line-clamp-3"}`}>{excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-3 text-sm font-medium text-primary">
                    Read article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
