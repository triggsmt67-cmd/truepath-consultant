"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import RangeMark from "@/components/RangeMark";
import styles from "./audit-sample.module.css";

const examples = [
  {
    subject: "Estimate follow-up",
    finding: "Would you take $840 off this job?",
    situation: "Say your $8,400 furnace estimate has been sitting for a week. You’re tempted to knock 10% off to get the job booked.",
    clue: "The email thread",
    evidence: "The homeowner asked, “Can you install it before we leave town?” Your office sent the quote again. Nobody answered the question.",
    action: "Call with an install date before you touch the price. Then check where the conversation stopped on your other open estimates.",
  },
  {
    subject: "Lead response",
    finding: "Three leads. One customer.",
    situation: "A homeowner with a leaking water heater fills out your form Sunday night and calls twice Monday morning. Your report counts three new leads.",
    clue: "The callback record",
    evidence: "All three have the same phone number. By the time your office calls back, another plumber is on the way.",
    action: "Give one person the morning callback list. Before you spend more on ads, check how many of last month’s leads were people trying again.",
  },
  {
    subject: "Local search",
    finding: "“Do you come out to Lolo?”",
    situation: "A homeowner needs a drain cleared today. She finds you on Google. Your website says you serve “Western Montana.”",
    clue: "The next plumber on Google",
    evidence: "Their page names Lolo, explains the trip charge and gives her a number for same-day work. Who would you call first?",
    action: "If you serve Lolo, say so on the drain cleaning page. Put any trip fee beside the phone number so she knows what to expect before she calls.",
  },
];

export default function AuditSample({ heading: Finding = "h3" }: { heading?: "h2" | "h3" }) {
  const Detail = Finding === "h2" ? "h3" : "h4";
  const [page, setPage] = useState(0);
  const turn = (step: number) => setPage((i) => (i + step + examples.length) % examples.length);

  return (
    <section className={styles.stack} aria-label="Examples of what an audit can uncover">
      <div className={styles.sheet}>
        <div className={styles.mast}>
          <RangeMark /> What an audit can uncover
        </div>
        <div className={styles.pages} aria-live="polite" aria-atomic="true">
          {examples.map((example, index) => (
            <div className={styles.page} key={example.subject} aria-hidden={page !== index}>
              <p className={styles.subject}>{example.subject}</p>
              <Finding className={styles.finding}>{example.finding}</Finding>
              <p>{example.situation}</p>
              <Detail className={styles.detail}>{example.clue}</Detail>
              <p>{example.evidence}</p>
              <Detail className={styles.detail}>What I’d do first</Detail>
              <p>{example.action}</p>
            </div>
          ))}
        </div>
        <div className={styles.controls}>
          <span>Example {page + 1} of {examples.length}</span>
          <button type="button" aria-label="Previous audit example" onClick={() => turn(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button type="button" aria-label="Next audit example" onClick={() => turn(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
