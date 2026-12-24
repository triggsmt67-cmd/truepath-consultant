"use client";
import { useState, useRef } from "react";
import { MountainSky, Road, RangeLabel } from "@/components/Landscape";
import { Printer, ArrowRight } from "lucide-react";
import r from "../google-review-comparison/reviews.module.css";
import s from "./audit.module.css";
import { reviewLink, qrLink } from "@/lib/site-links";
import { auditServiceSchema } from "@/lib/marketing-audit";

const checks = [
  [
    "Calls",
    "Does the Call button reach the right person?",
    "Call from the public listing. After hours, listen to the voicemail instructions.",
    "Correct the number or routing. Call again from another phone and check the voicemail.",
  ],
  [
    "Website",
    "Does the website button lead to the right location?",
    "Open the link from Maps on a phone. Check the business name, service area and page load.",
    "Point the listing at the correct page. Open it again on mobile data.",
  ],
  [
    "Requests",
    "Can someone request this job and get a reply?",
    "Follow the path you offer. Send a labeled test request through your own site or leave a test message. Confirm it reaches the person who books work.",
    "Repair the first broken step. Assign someone to reply and repeat the test all the way through.",
  ],
  [
    "Hours",
    "Are the hours and next holiday accurate?",
    "Compare what Maps shows with the hours your team actually handles customers.",
    "Update regular and special hours. Explain after-hours coverage on your site.",
  ],
  [
    "Location",
    "Is it clear where you work?",
    "Check the towns you serve. If customers can’t visit your address, make sure the street address is hidden.",
    "Correct your service area or storefront information and verify the public view.",
  ],
  [
    "Category",
    "Does your primary category describe the business?",
    "Look under your business name. Check that the category fits what your company actually does.",
    "Choose the most specific accurate primary category and remove unrelated categories.",
  ],
  [
    "Services",
    "Can a customer tell you do this specific work?",
    "Look for the service on your profile and on the page customers reach from it.",
    "Add the service if it’s missing. Explain what the job covers and how to request it.",
  ],
  [
    "Photos",
    "Can someone see an example of this work?",
    "Look for a recent, representative job photo you have permission to use.",
    "Add a real job photo. Keep personal details, addresses and license plates out of view.",
  ],
  [
    "Reviews",
    "Can a customer find recent feedback about this work?",
    "Read recent reviews. Check whether they help someone evaluate this particular job.",
    "Check the last ten invoices for this service. Offer every customer the same opportunity to leave honest feedback.",
  ],
  [
    "Follow-up",
    "Does the office know which inquiries became jobs?",
    "Trace the last few calls and requests through the schedule. Can you account for each one?",
    "For the next ten inquiries, note the source, who followed up and whether the job was booked.",
  ],
];
const labels = ["Yes", "No", "Not sure"];
export default function Checklist() {
  const [service, setService] = useState(""),
    [town, setTown] = useState("");
  const [answers, setAnswers] = useState<number[]>([]),
    [index, setIndex] = useState(-1);
  const panel = useRef<HTMLDivElement>(null);
  function go(i: number) {
    setIndex(i);
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    });
  }
  const job = (service.trim() || "Your priority service") + (town.trim() ? " · " + town.trim() : "");
  const done = index === checks.length;
  const plan = checks
    .map(([title, , verify, fix], i) => ({ title, verify, fix, i }))
    .filter((x) => answers[x.i] !== 0);
  const count = (n: number) => answers.filter((a) => a === n).length;
  return (
    <div ref={panel} tabIndex={-1} className={r.panel}>
      {!done ? (
        <section className={"stretch " + r.hero}>
          <MountainSky />
          <Road bend="pass" />
          <div>
            <RangeLabel>Free 10-point self-check</RangeLabel>
            <h1>
              Google Business <em>Profile audit</em>
            </h1>
            <p>
              Answer ten questions about one job you want more of
              and get a printable plan showing what to fix first.
            </p>
            <p>
              Open your public listing on another phone or in a{" "}
              <a href="https://www.google.com/maps" target="_blank" rel="noreferrer">
                new Maps tab ↗
              </a>
              .
            </p>
          </div>
          {index < 0 ? (
            <form
              className={"paper " + r.sheet}
              onSubmit={(e) => {
                e.preventDefault();
                go(0);
              }}
            >
              <h2>What’s the job?</h2>
              <p>Both fields are optional. Your answers stay in this tab.</p>
              <label>
                Service
                <input
                  placeholder="Furnace repair"
                  maxLength={60}
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                />
              </label>
              <label>
                Town or service area
                <input
                  placeholder="Great Falls, MT"
                  maxLength={60}
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                />
              </label>
              <button className="action-button">
                Start my audit <ArrowRight size={18} />
              </button>
              <small>No email or account needed. This is a guided check, not an automated scan.</small>
            </form>
          ) : (
            <div className={"paper " + r.sheet + " " + s.check} aria-live="polite">
              <p>{job}</p>
              <progress max={checks.length} value={answers.length} aria-label="Checks answered" />
              <p>
                {index + 1} of {checks.length} · {checks[index][0]}
              </p>
              <h2>{checks[index][1]}</h2>
              <p>{checks[index][2]}</p>
              <div className={s.choices}>
                {labels.map((label, n) => (
                  <button
                    key={label}
                    aria-pressed={answers[index] === n}
                    onClick={() => {
                      const next = answers.slice();
                      next[index] = n;
                      setAnswers(next);
                      go(index + 1);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button className={r.link} onClick={() => go(index - 1)}>
                ← Back
              </button>
              {answers.length === checks.length && (
                <button className={r.link} onClick={() => go(checks.length)}>
                  Return to plan
                </button>
              )}
            </div>
          )}
        </section>
      ) : (
        <section className={"stretch paper mist " + s.plan}>
          <RangeLabel>Google Business Profile self-audit</RangeLabel>
          <h1>Your action plan</h1>
          <p>{job}</p>
          <div className={s.stats}>
            {["Passed", "Needs work", "To verify"].map((label, n) => (
              <div key={label}>
                <strong>{count(n)}</strong>
                {label}
              </div>
            ))}
          </div>
          <p>Based on your answers. Start with anything that could stop a customer from reaching you.</p>
          <div className={s.controls}>
            <button className="action-button" onClick={() => window.print()}>
              <Printer size={18} /> Print / Save PDF
            </button>
            <button className={r.link} onClick={() => go(0)}>
              Review answers
            </button>
          </div>
          {plan.length === 0 ? (
            <>
              <h2>All ten checks passed</h2>
              <p>
                Try the same steps after your next change to hours, phone routing or the website. Check how
                many of the next ten inquiries turn into booked jobs.
              </p>
            </>
          ) : (
            plan.map(({ title, verify, fix, i }, n) => (
              <article key={i}>
                <strong>
                  {n + 1}. {title} · {answers[i] === 1 ? "Fix" : "Verify"}
                </strong>
                <p>{answers[i] === 1 ? fix : verify}</p>
                {i === 8 && (
                  <a href={answers[i] === 1 ? qrLink.href : reviewLink.href}>
                    {answers[i] === 1 ? qrLink.name : reviewLink.name} →
                  </a>
                )}
              </article>
            ))
          )}
          {count(0) > 0 && (
            <p>
              <b>Keep working well</b> ·{" "}
              {checks
                .filter((_, i) => answers[i] === 0)
                .map((x) => x[0])
                .join(", ")}
            </p>
          )}
          <aside>
            <h2>Want a second set of eyes?</h2>
            <p>
              I’ll check where customers find you, how they get in touch and what happens next. The one-time $
              {auditServiceSchema.offers.price} audit includes two agreed fixes and a written 90-day plan.
            </p>
            <a href="/marketing-audit">See what’s included →</a>
          </aside>
        </section>
      )}
    </div>
  );
}
