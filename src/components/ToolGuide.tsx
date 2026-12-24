import Link from "@/components/SiteLink";
import type { LucideIcon } from "lucide-react";
import styles from "./ToolGuide.module.css";

type Props = {
  id?: string;
  title: string;
  answer: string;
  examples: [LucideIcon, string, string][];
};

export default function ToolGuide({ id, title, answer, examples }: Props) {
  return (
    <section id={id} className={`scroll-mt-24 stretch paper print:hidden ${styles.guide}`}>
      <h2>{title}</h2>
      <p>{answer}</p>
      <ul>
        {examples.map(([Icon, heading, text]) => (
          <li key={heading}>
            <Icon size={32} strokeWidth={1.5} aria-hidden />
            <h3>{heading}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <Link href="/insights#tools" className="mt-8 inline-block text-primary underline underline-offset-4">
        Browse free tools and marketing guides →
      </Link>
    </section>
  );
}
