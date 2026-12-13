"use client";

import { useState } from "react";
import { ArrowRight, Check, PhoneMissed, FileText, Mail } from "lucide-react";
import styles from "./handoff.module.css";

const examples = [
  {
    label: "Missed call", icon: PhoneMissed,
    received: "Tuesday, 4:48 p.m.",
    request: "A homeowner left a message about a leaking water heater.",
    action: "Casey will call to check the address and urgency before the office closes at 5.",
    fallback: "If Casey can’t take it, Morgan gets the callback task and the voicemail.",
  },
  {
    label: "Website form", icon: Mail,
    received: "Saturday, 11:20 a.m.",
    request: "A homeowner wants an estimate for a new garage door. The office is closed.",
    action: "Jordan will check the service area and call when the office opens Monday at 8.",
    fallback: "The confirmation gives the office hours. It leaves the appointment open until someone can confirm it.",
  },
  {
    label: "Open estimate", icon: FileText,
    received: "Thursday, 1:15 p.m.",
    request: "A customer asked for the weekend to think over a roof repair estimate.",
    action: "Alex will call Monday at 10, as agreed, to answer questions about the estimate.",
    fallback: "If the customer replies first, Alex updates the job and cancels the reminder.",
  },
];

export default function HandoffExample() {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];
  return (
    <section aria-labelledby="example-title">
      <div className={styles.example}>
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-widest text-primary">Try an example</p>
          <h2 id="example-title" className="font-serif text-[clamp(2.25rem,3.7vw,3.75rem)] leading-[1.06] tracking-tight text-balance">Who’s calling back, and when?</h2>
          <div role="group" aria-label="Choose a fictional inquiry" className={styles.choices}>
            {examples.map(({ label, icon: Icon }, index) => (
              <button type="button" key={label} aria-pressed={selected === index} aria-controls="example-record" onClick={() => setSelected(index)}>
                <Icon size={19} aria-hidden="true" /> {label}
                <ArrowRight size={17} className="ml-auto" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div id="example-record" className={styles.record} aria-live="polite" aria-atomic="true">
          <div key={example.label}>
            <p className="mb-5 text-sm text-primary">Fictional example · {example.received}</p>
            <h3 className="font-serif text-[clamp(1.6rem,2.25vw,2.25rem)] leading-tight tracking-tight text-pretty">{example.request}</h3>
            <p className="mt-6 flex items-center gap-2 border-t border-muted-border pt-6 text-sm text-primary"><Check size={17} aria-hidden="true" /> Assigned next step</p>
            <p className="mt-2 leading-relaxed">{example.action}</p>
            <p className="mt-3 leading-relaxed text-muted-text">{example.fallback}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
