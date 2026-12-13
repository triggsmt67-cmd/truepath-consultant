"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import styles from "./offer.module.css";

const outcomes = [
  { count: 3, label: "Estimates waiting", color: "#954719", action: "Give every open estimate a next step.", reason: "Three quotes went out. Nobody set a date to check back. Assign each one to a person and agree on when they’ll follow up." },
  { count: 2, label: "Missed calls", color: "#305877", action: "Check the callback record.", reason: "Two callers reached voicemail. Before counting them as lost, check whether anyone returned the calls and what happened next." },
  { count: 4, label: "Booked jobs", color: "#286046", action: "Trace the four jobs that booked.", reason: "Check where those customers found you and how quickly the team replied. Look for a step worth repeating." },
  { count: 1, label: "Outside your area", color: "#675c4d", action: "Make the service area easier to find.", reason: "One customer needed work outside your coverage area. Check whether your listing and estimate form both make that boundary clear." },
];

export default function AuditExample() {
  const [index, setIndex] = useState(0);
  const finding = outcomes[index];
  return (
    <div className={styles.example}>
      <div className={styles.label}>10 inquiries <span>Illustrative example</span></div>
      <div className={styles.ten} aria-hidden="true">
        {outcomes.map(({ label, count, color }, i) => Array.from({ length: count }, (_, n) =>
          <span key={label + n} style={{ background: color, opacity: i === index ? 1 : .32 }} />
        ))}
      </div>
      <div className={styles.options} role="group" aria-label="Choose an outcome to see what Trevor would check">
        {outcomes.map(({ label, count, color }, i) => (
          <button key={label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
            <span style={{ color }}>{count}</span> {label} <ArrowRight size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className={styles.finding} aria-live="polite" aria-atomic="true">
        <div key={finding.label}>
          <h3>{finding.action}</h3>
          <p>{finding.reason}</p>
        </div>
      </div>
    </div>
  );
}
