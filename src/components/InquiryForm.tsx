"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/SiteLink";
import { ArrowRight, CheckCircle2, LoaderCircle, Plus } from "lucide-react";
import { trackAcceptedInquiry, type FormSource } from "@/lib/analytics";
import styles from "./InquiryForm.module.css";

type Props = {
  source: FormSource;
  prompt?: string;
  topic?: string;
  onClose?: () => void;
};

const concerns = [
  ["Too few calls", "Which service would you like more calls about?"],
  ["Missed calls", "Who usually calls back when you’re on a job?"],
  ["Website inquiries", "What happens after someone submits your form?"],
  ["Unanswered estimates", "When does someone check back after a quote goes out?"],
  ["I’m not sure yet", "What kind of work would you like more of?"],
];

export default function InquiryForm({ source, topic, prompt = "What did the customer need, and what happened next?", onClose }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [detailPrompt, setDetailPrompt] = useState(prompt);
  const requestId = useRef<string | undefined>(undefined);
  const confirmation = useRef<HTMLDivElement>(null);
  const id = source === "homepage" ? "home" : source;
  const sending = status === "sending";
  const isOffer = source === "last-ten";

  useEffect(() => {
    if (status === "sent") confirmation.current?.focus();
  }, [status]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    if (topic) data.set("topic", topic);
    if (isOffer) {
      const details = String(data.get("details") || "").trim();
      if (details) data.set("challenge", data.get("challenge") + " — " + details);
      data.delete("details");
    }
    setStatus("sending");
    setError("");
    try {
      // Reuse this form instance’s ID if the response is lost and the visitor retries.
      requestId.current ??= crypto.randomUUID?.();
      const response = await fetch("/api/contact", {
        method: "POST",
        signal: AbortSignal.timeout(25000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), source, requestId: requestId.current }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        setError(result?.error || "Your request didn’t go through. Please try again.");
        setStatus("error");
        return;
      }
      trackAcceptedInquiry(result, source);
      setStatus("sent");
    } catch {
      setError("I couldn’t confirm your request. Check your connection or email me directly.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={confirmation} role="status" tabIndex={-1} className={styles.confirmation}>
        <CheckCircle2 size={38} className="text-primary" aria-hidden="true" />
        <h3 className="mt-5 font-serif text-3xl">Your request is in.</h3>
        <p className="mt-3 leading-relaxed text-muted-text">Thanks. I’ll email you to arrange a time for our 15-minute call.</p>
        {onClose && <button type="button" className="action-button action-outline mt-6" onClick={onClose}>Close</button>}
      </div>
    );
  }

  const website = (
    <label className={styles.field}>
      <span>Website <small>(optional)</small></span>
      <input id={id + "-website"} name="website" inputMode="url" autoComplete="url" maxLength={500} placeholder="yourbusiness.com" />
    </label>
  );

  return (
    <form className={styles.form} method="post" action="/api/contact" onSubmit={submit} aria-busy={sending}>
      <noscript>
        Please email <a className="underline" href="mailto:trevor@truepath406.com">trevor@truepath406.com</a> to request your call.
      </noscript>
      <div aria-hidden="true" className="absolute -left-[9999px] -top-[9999px] overflow-hidden">
        <label>Company URL<input name="company_url" autoComplete="off" tabIndex={-1} /></label>
      </div>
      {isOffer && (
        <fieldset>
          <legend className="mb-3 font-medium">What do you want to look at first?</legend>
          <div className={styles.choices}>
            {concerns.map(([concern, hint]) => (
              <label key={concern}>
                <input type="radio" name="challenge" value={concern} required onChange={() => setDetailPrompt(hint)} />
                <span>{concern}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <label className={styles.field}>
        <span>Your name</span>
        <input id={id + "-name"} name="name" required maxLength={100} autoComplete="name" placeholder="First and last name" />
      </label>
      <label className={styles.field}>
        <span>Email address</span>
        <input id={id + "-email"} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" />
      </label>
      {source === "homepage" && website}
      <label className={styles.field}>
        <span>{isOffer ? <>Anything else? <small>(optional)</small></> : "What would you like to talk through?"}</span>
        <textarea id={id + "-challenge"} name={isOffer ? "details" : "challenge"} required={!isOffer} maxLength={isOffer ? 4700 : 5000} rows={2} placeholder={isOffer ? detailPrompt : prompt} />
      </label>
      {source === "drawer" && (
        <details className={styles.extras}>
          <summary><Plus size={16} aria-hidden="true" />Add business details (optional)</summary>
          <div className="grid gap-5 pt-5">
            {website}
            <label className={styles.field}><span>Business name</span><input id="drawer-business" name="business" maxLength={150} autoComplete="organization" /></label>
            <label className={styles.field}><span>Phone number</span><input id="drawer-phone" name="phone" type="tel" maxLength={50} autoComplete="tel" /></label>
          </div>
        </details>
      )}
      <div>
        <button type="submit" className="action-button w-full" disabled={sending}>
          {sending ? <>Sending… <LoaderCircle size={18} className="motion-safe:animate-spin" aria-hidden="true" /></> :
            <>Send call request <ArrowRight size={18} aria-hidden="true" /></>}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-4 text-sm text-red-200">{error} You can also email <a className="underline" href="mailto:trevor@truepath406.com">trevor@truepath406.com</a>.</p>
        )}
        <p className="mt-4 text-center text-[.8125rem] leading-relaxed text-muted-text">
          I’ll use your details to reply about this request.{" "}
          <Link href="/privacy-policy" onClick={onClose} className="underline underline-offset-4 hover:text-primary">Privacy Policy</Link>
        </p>
      </div>
    </form>
  );
}
