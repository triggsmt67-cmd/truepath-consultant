import Link from "@/components/SiteLink";
import Image from "next/image";
import { Plus } from "lucide-react";
import { RangeLabel, Ridgeline, Road } from "./Landscape";
import DrawerButton from "./DrawerButton";
import styles from "./ServiceSections.module.css";

export function ServiceLabel({ children }: { children: React.ReactNode }) {
  return (
    <RangeLabel>
      <span><Link href="/services" className="underline underline-offset-4 hover:text-foreground">Services</Link>
        <span aria-hidden="true"> / </span>{children}
      </span>
    </RangeLabel>
  );
}

type HeroProps = {
  category: string;
  title: React.ReactNode;
  children: React.ReactNode;
  image: string;
  alt: string;
  action: string;
  note: React.ReactNode;
};

export function ServiceHero({ category, title, children, image, alt, action, note }: HeroProps) {
  return (
    <section className={`stretch ${styles.hero}`}>
      <Road bend="river" />
      <div className={styles.copy}>
        <ServiceLabel>{category}</ServiceLabel>
        <h1>{title}</h1>
        <div className={styles.intro}>{children}</div>
        <DrawerButton>{action}</DrawerButton>
        <p className={styles.note}>{note}</p>
      </div>
      <div className={styles.photo}>
        <Image src={image} alt={alt} fill loading="eager" sizes="(min-width: 900px) 63vw, 100vw" fetchPriority="high" />
      </div>
      <Ridgeline horizon="mist" />
    </section>
  );
}

type Question = { name: string; acceptedAnswer: { text: string } };

export function Questions({ title, items, children }: {
  title: string;
  items: Question[];
  children?: React.ReactNode;
}) {
  return (
    <section className={`stretch ${styles.questions}`} aria-labelledby="questions-heading">
      <Road bend="pass" />
      <div>
        <h2 id="questions-heading">{title}</h2>
        {children}
      </div>
      <div>
        {items.map(({ name, acceptedAnswer }) => (
          <details key={name} className={styles.answer}>
            <summary>{name}<Plus size={20} aria-hidden="true" /></summary>
            <p>{acceptedAnswer.text}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ReviewInvite({ title, children, action, secondary, showByline = true }: {
  title: string; children: React.ReactNode; action: string; secondary?: React.ReactNode; showByline?: boolean;
}) {
  return (
    <section className={`stretch blue-hour ${styles.invite}`}>
      <Road bend="end" />
      <div>
        <h2>{title}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-text">{children}</p>
        {showByline && (
          <div className={styles.byline}>
            <Image src="/images/trevor-riggs-author.webp" width={54} height={54} alt="" />
            <p>Trevor Riggs<span>Lolo, Montana</span></p>
          </div>
        )}
      </div>
      <div className={styles.actions}>
        <DrawerButton>{action}</DrawerButton>
        {secondary}
      </div>
    </section>
  );
}
