"use client";

import Image from "next/image";
import Link from "@/components/SiteLink";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import RangeMark from "@/components/RangeMark";
import styles from "./HomeHero.module.css";

const customerPath = [
  { label: "Google search", question: "Are customers finding your competitors first?" },
  { label: "Website visit", question: "Can customers tell why they should choose you?" },
  { label: "Phone call", question: "What happens when nobody answers?" },
  { label: "Follow-up", question: "How many estimates never get a second conversation?" },
  { label: "Job booked", question: "Do you know which marketing actually brought in the job?" },
];

function MountainRoad() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.landscape}>
        <Image
          src="/images/true-path-mountain-road.webp"
          alt=""
          fill
          sizes="(max-width: 699px) 200svh, (max-aspect-ratio: 6/5) 160svh, 100vw"
          loading="eager"
          fetchPriority="high"
        />
        {/* Traced in source pixels. The SVG and photo share one crop at every width. */}
        <svg viewBox="0 0 1774 887" className={styles.lights} fill="none" strokeLinecap="round">
          <defs>
            <path id="mountain-highway" pathLength="100" d="
              M1760 900 C1510 766 1330 696 1378 625
              C1414 573 1578 559 1573 515
              C1569 461 1271 453 1271 425
              C1271 411 1330 405 1350 394
              C1368 384 1261 378 1301 369
              L1332 360 L1295 338" />
          </defs>
          <use href="#mountain-highway" stroke="#ff9b36" strokeWidth="26" strokeDasharray="6 110" className={styles.glow} />
          <use href="#mountain-highway" stroke="#ffca69" strokeWidth="9" strokeDasharray="3 110" className={styles.beam} />
          <use href="#mountain-highway" stroke="#fffbe0" strokeWidth="5" strokeDasharray=".9 110" />
        </svg>
      </div>
    </div>
  );
}

function CustomerPath() {
  const [active, setActive] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (active === null) return;
    const dismissOutside = (event: PointerEvent) => {
      if (!list.current?.contains(event.target as Node)) setActive(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [active]);

  return (
    <div className={styles.route}>
      {/* Each stop sits at the center of its fifth of the road. */}
      <svg aria-hidden="true" className={styles.line} viewBox="-10 0 1020 100" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="headlights" x1="0" x2="1">
            <stop stopColor="#ffa46b" />
            <stop offset=".5" stopColor="#ffc292" stopOpacity=".6" />
            <stop offset=".93" stopColor="#ffa46b" />
            <stop offset="1" stopColor="#ff9537" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 100 C0 43 57 30 100 30 C182 30 234 21 300 30 S417 35 500 30 S640 24 700 30 S826 38 900 30 Q1000 19 925 -20" stroke="url(#headlights)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol ref={list} className={styles.path} aria-label="How a customer books a job">
        {customerPath.map(({ label, question }, index) => (
          <li key={label}>
            <div
              className={styles.stage}
              onPointerEnter={event => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onPointerLeave={event => {
                if (event.pointerType === "mouse") setActive(null);
              }}
            >
              <button
                type="button"
                className={styles.step}
                aria-controls={`question-${index}`}
                aria-expanded={active === index}
                aria-describedby={active === index ? `question-${index}` : undefined}
                onFocus={event => {
                  if (event.currentTarget.matches(":focus-visible")) setActive(index);
                }}
                onBlur={() => setActive(null)}
                onClick={event => {
                  const mouse = event.detail > 0 && window.matchMedia("(hover: hover)").matches;
                  setActive(mouse || active !== index ? index : null);
                }}
              >
                <span>{label}</span>
              </button>
              <div className={styles.question} id={`question-${index}`} hidden={active !== index}>
                <p>{question}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function HomeHero() {
  const [paused, setPaused] = useState(false);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = hero.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      section.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={hero} className={styles.hero} aria-labelledby="home-title" data-paused={paused}>
      <MountainRoad />
      <div className={styles.frame}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><RangeMark /> Marketing for service businesses</p>
          <h1 id="home-title" className={styles.title}>
            <span>I help you find out</span>{" "}
            <span>why you’re <em>losing jobs.</em></span>
          </h1>
          <p className={styles.description}>
            True Path Digital helps owner-operated service businesses see where
            customers drop off, from finding you on Google to getting a callback
            or booking a job.
          </p>
          <div className={styles.actions}>
            <Link href="/#contact" className={styles.call}>
              Request a 15-Minute Call <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link href="/work" className={styles.work}>
              See my work <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <a href="#credibility" className={styles.signature}>
            <Image src="/images/trevor-riggs-author.webp" alt="" width={48} height={48} />
            <div>
              <p>Trevor Riggs</p>
              <p>Independent Marketing Consultant<span> · </span><span>Lolo, Montana</span></p>
            </div>
          </a>
        </div>
        <div className={styles.journey}>
          <button
            type="button"
            className={styles.motion}
            aria-label={paused ? "Play hero animation" : "Pause hero animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <CustomerPath />
        </div>
      </div>
    </section>
  );
}
