"use client";

import { useState } from "react";
import { Calculator, Minus, Plus, RotateCcw, Undo2 } from "lucide-react";
import { calculate, empty, limit, nextCheck, type Counts, type Outcome } from "./inquiry-math";
import styles from "./missoula.module.css";

const outcomes = {
  booked: "Booked the job",
  open: "Still open",
  declined: "Job fell through",
  other: "Asked for other work",
  unknown: "Can’t tell what happened",
};
const example = { booked: 2, open: 4, declined: 2, other: 2, unknown: 0 };

export default function InquiryTally() {
  const [history, setHistory] = useState<Counts[]>([empty]);
  const [message, setMessage] = useState("");
  const counts = history[history.length - 1];
  const { total, matched, rate } = calculate(counts);
  const full = total === limit;
  const isExample = history[0] === example;

  function update(key: Outcome, value: string) {
    const count = Number(value);
    if (!/^\d*$/.test(value)) {
      setMessage("Use a whole number from 0 to 10.");
      return;
    }
    if (total - counts[key] + count > limit) {
      setMessage("That puts you over ten. Subtract from another row first.");
      return;
    }
    setMessage("");
    if (count !== counts[key]) setHistory([...history, { ...counts, [key]: count }]);
  }

  function stepper(key: Outcome) {
    const value = counts[key];
    const label = outcomes[key];
    return (
      <div className={styles.row} key={key}>
        <label htmlFor={key}>{label}</label>
        <div className={styles.controls}>
          <button type="button" aria-label={`Subtract one from ${label}`} disabled={!value}
            onClick={() => update(key, String(value - 1))}><Minus size={18} aria-hidden="true" /></button>
          <input id={key} type="text" inputMode="numeric" autoComplete="off" value={value || ""}
            placeholder="0" onFocus={event => event.currentTarget.select()}
            onChange={event => update(key, event.target.value)} />
          <button type="button" aria-label={`Add one to ${label}`} disabled={full}
            onClick={() => update(key, String(value + 1))}><Plus size={18} aria-hidden="true" /></button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.tally} role="group" aria-labelledby="tally-title" aria-describedby="tally-help">
      <div className={styles.display}>
        <h3 id="tally-title"><Calculator size={26} aria-hidden="true" />Booking rate calculator</h3>
        <p id="tally-help">Pick one kind of job. Type a number or tap + for each inquiry. Count all ten to see what I’d check next.</p>
        <div className={styles.toolbar}>
          <span>{total} of {limit}{rate === null ? " counted" : ` · ${rate}% booked`}</span>
          <button type="button" onClick={() => {
            setHistory([!total && !isExample ? example : empty]);
            setMessage("");
          }}>
            {isExample ? "Clear example" : total ? <><RotateCcw size={15} aria-hidden="true" />Reset</> : "Try an example"}
          </button>
        </div>
        <div className={styles.meter} aria-hidden="true">
          {Array.from({ length: limit }, (_, i) => <span key={i} data-filled={i < total} />)}
        </div>
      </div>
      <div className={styles.entries}>
        <fieldset>
          <legend>Asked for the work you picked</legend>
          {stepper("booked")}
          {stepper("open")}
          {stepper("declined")}
        </fieldset>
        <fieldset>
          <legend>Counted separately</legend>
          {stepper("other")}
          {stepper("unknown")}
        </fieldset>
        <p className={styles.warning} role="alert">{message}</p>
      </div>
      <div className={styles.readout} role="status" aria-atomic="true">
        <span className="sr-only">{total} of {limit} counted.</span>
        <div className={styles.rate}>
          <strong>{rate === null ? "—" : rate + "%"}</strong>
          <div>
            <b>{isExample ? "Example booking rate" : "Booking rate so far"}</b>
            <p>{matched ? `${counts.booked} booked out of ${matched} ${matched === 1 ? "request" : "requests"} for this work.`
              : total ? "I can’t figure a rate without a request for this work." : "I’ll divide bookings by requests for the work you picked."}</p>
          </div>
        </div>
        {full && <p className={styles.advice}>{nextCheck(counts)}</p>}
      </div>
      <div className={styles.toolbar}>
        <small>Your numbers stay on this page.</small>
        <button type="button" disabled={history.length === 1}
          onClick={() => { setHistory(history.slice(0, -1)); setMessage(""); }}>
          <Undo2 size={16} aria-hidden="true" />Undo
        </button>
      </div>
    </div>
  );
}
