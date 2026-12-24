"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Copy, Download, ExternalLink, Search } from "lucide-react";
import { reviewURL, ratingGoal } from "@/lib/review-link";
import type { Business } from "@/lib/review-comparison";
import { artwork, code, pdf, save, type Design } from "./art";
import s from "./studio.module.css";
import r from "../google-review-comparison/reviews.module.css";
import { MountainSky, Road, RangeLabel } from "@/components/Landscape";

type Listing = Business & { phone?: string; placeId: string };
const api = "/api/review-comparison";
const colors = [
  ["Pine", "#164539"],
  ["Midnight", "#193553"],
  ["Clay", "#843e28"],
  ["Charcoal", "#282a31"],
];
function Clip({ value, label }: { value: string; label: string }) {
  const [status, set] = useState("");
  return (
    <button
      type="button"
      className={s.text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied");
        } catch {
          set("Select the text and copy manually");
        }
        setTimeout(() => set(""), 3000);
      }}
    >
      <Copy size={16} />
      <span aria-live="polite">{status || label}</span>
    </button>
  );
}
export default function Studio() {
  const [mode, setMode] = useState(""),
    [paste, setPaste] = useState(false),
    [name, setName] = useState(""),
    [town, setTown] = useState(""),
    [url, setUrl] = useState(""),
    [matches, setMatches] = useState<Listing[]>([]),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [link, setLink] = useState("");
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    fetch(api)
      .then((x) => x.json())
      .then((x) => setMode(x.mode))
      .catch(() => setMode("example"));
  }, []);
  const manual = paste || mode === "example";
  function move() {
    requestAnimationFrame(() => {
      top.current?.focus({ preventScroll: true });
      top.current?.scrollIntoView({ block: "start" });
    });
  }
  async function submit() {
    setError("");
    if (busy || !mode) return;
    if (!name.trim()) return setError("Enter your business name.");
    if (manual) {
      const valid = reviewURL(url);
      if (!valid)
        return setError(
          "Paste the link from Ask for reviews in your Google Business Profile. A general Maps link won’t open the review form.",
        );
      setLink(valid);
      move();
      return;
    }
    setBusy(true);
    setMatches([]);
    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "link", name, town }),
        signal: AbortSignal.timeout(52000),
      });
      const data = await res.json();
      if (!res.ok) throw Error("offline");
      if (!data.matches?.length)
        setError("No matching listing came back. Check the name and town or paste your review link.");
      else setMatches(data.matches);
    } catch {
      setError("Search is unavailable or at its limit. You can still paste your Google review link.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div ref={top} tabIndex={-1} className={r.panel}>
      {link ? (
        <Editor
          key={link}
          initial={name.trim()}
          link={link}
          back={() => {
            setLink("");
            move();
          }}
        />
      ) : (
        <section className={"stretch " + r.hero}>
          <MountainSky />
          <Road bend="pass" />
          <div>
            <RangeLabel>Free tools for local businesses</RangeLabel>
            <h1>
              Google review link &amp; <em>QR code generator</em>
            </h1>
            <p>
              Enter your business name and town, then choose your Google listing. Copy your review link
              or download a free QR code for signs, cards and invoices.
            </p>
            <a href="#review-guide" className={r.example}>
              How it works <ArrowRight size={16} />
            </a>
          </div>
          <form
            className={"paper " + r.sheet}
            onSubmit={(e) => {
              e.preventDefault();
              void submit();
            }}
          >
            <h2>{manual ? "Use your review link" : "Find your business"}</h2>
            <p>Free downloads. No sign-up or email required.</p>
            <fieldset disabled={busy}>
              <label>
                Business name
                <input
                  autoComplete="off"
                  required
                  maxLength={90}
                  placeholder="Name on Google Maps"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setMatches([]);
                  }}
                />
              </label>
              {manual ? (
                <>
                  <label>
                    Google review link
                    <input
                      required
                      autoComplete="off"
                      inputMode="url"
                      maxLength={500}
                      placeholder="https://g.page/r/…/review"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                    />
                  </label>
                  <details className={s.help}>
                    <summary>Where do I find my link?</summary>
                    <p>
                      Sign in to your Google Business Profile, open <b>Read reviews</b>, choose{" "}
                      <b>Get more reviews</b> or <b>Ask for reviews</b>, then copy the link.{" "}
                      <a
                        href="https://support.google.com/business/answer/16816815"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Google’s instructions ↗
                      </a>
                    </p>
                  </details>
                </>
              ) : (
                <label>
                  Town and state
                  <input
                    required
                    autoComplete="off"
                    maxLength={65}
                    placeholder="Missoula, MT"
                    value={town}
                    onChange={(e) => {
                      setTown(e.target.value);
                      setMatches([]);
                    }}
                  />
                </label>
              )}
              {!matches.length && (
                <button className="action-button" disabled={!mode}>
                  {manual ? "Make my QR code" : busy ? "Searching Google Maps…" : "Find my listing"}{" "}
                  {manual ? <ArrowRight size={18} /> : <Search size={18} />}
                </button>
              )}
            </fieldset>
            {error && (
              <p role="alert" className={r.error}>
                {error}
              </p>
            )}
            {!!matches.length && (
              <div className={s.matches}>
                <p role="status">Confirm your business before creating the link.</p>
                {matches.map((x) => (
                  <div key={x.id}>
                    <strong>{x.name}</strong>
                    <p>
                      {[x.phone, x.domain, x.category, x.total !== null ? x.total + " reviews" : ""]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    <a target="_blank" rel="noreferrer" href={"https://www.google.com/maps?cid=" + x.id}>
                      Check on Maps ↗
                    </a>
                    <button
                      className="action-button"
                      type="button"
                      onClick={() => {
                        setName(x.name);
                        setLink("https://search.google.com/local/writereview?placeid=" + x.placeId);
                        move();
                      }}
                    >
                      Use this listing <ArrowRight size={17} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {mode !== "example" ? (
              <button
                type="button"
                disabled={busy}
                className={s.text}
                onClick={() => {
                  setPaste(!paste);
                  setMatches([]);
                  setError("");
                }}
              >
                {manual ? "Search by business name" : "I already have a Google review link"}
              </button>
            ) : (
              <small role="status">Business search is offline. Your existing link works here.</small>
            )}
            <small>
              {manual
                ? "Your link and artwork stay in this browser."
                : "We send your business name and town to DataForSEO. Search results may be reused for 30 minutes."}
            </small>
          </form>
        </section>
      )}
    </div>
  );
}

function Editor({ initial, link, back }: { initial: string; link: string; back: () => void }) {
  const [d, update] = useState<Design>({
    name: initial,
    link,
    ink: colors[0][1],
    format: "letter",
    job: "general",
    logo: null,
  });
  const [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  const output = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active) output.current?.replaceChildren(artwork(d));
    });
    return () => {
      active = false;
    };
  }, [d]);
  function patch(changes: Partial<Design>) {
    update((x) => ({ ...x, ...changes }));
    setMessage("");
  }
  async function upload(file?: File) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5000000)
      return setMessage("Choose a PNG, JPG or WebP under 5 MB.");
    const logo = new Image();
    logo.src = URL.createObjectURL(file);
    try {
      await logo.decode();
      patch({ logo });
    } catch {
      setMessage("That image couldn’t be read. Try a PNG or JPG.");
    } finally {
      URL.revokeObjectURL(logo.src);
    }
  }
  const work = d.job === "repair" ? "the repair" : d.job === "visit" ? "your visit" : "our work";
  const sms =
    "Thanks for choosing " +
    d.name.trim() +
    ". How did " +
    (d.job === "repair" ? "the repair" : d.job === "visit" ? "your visit" : "we do") +
    (d.job === "general" ? "" : " go") +
    "? If you have a minute, here’s where you can leave an honest Google review. " +
    link;
  const email =
    "Thanks for choosing " +
    d.name.trim() +
    ". If you have a minute, would you share your experience with " +
    work +
    " on Google? It helps other customers know what to expect.\n\n" +
    link +
    "\n\nThanks for your time.";
  return (
    <section className={"stretch paper mist " + s.editor}>
      <div className={s.top}>
        <h1>Your review materials</h1>
        <button className={s.text} onClick={back}>
          Change listing
        </button>
      </div>
      <div className={s.columns}>
        <div>
          <h2>Check the link</h2>
          <p>
            Open it first. Make sure Google shows the right business before you print. You may need to sign
            in.
          </p>
          <div className={s.url}>{link}</div>
          <div className={s.buttons}>
            <a href={link} target="_blank" rel="noreferrer">
              Test link <ExternalLink size={15} />
            </a>
            <Clip value={link} label="Copy link" />
          </div>
          <h2>Make it yours</h2>
          <label>
            Business name
            <input maxLength={90} value={d.name} onChange={(e) => patch({ name: e.target.value })} />
          </label>
          <label>
            Customer message
            <select value={d.job} onChange={(e) => patch({ job: e.target.value })}>
              <option value="general">How did we do?</option>
              <option value="visit">How was your visit?</option>
              <option value="repair">How did the repair go?</option>
            </select>
          </label>
          <label>
            Logo (optional)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => {
                void upload(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          {d.logo && (
            <button className={s.text} onClick={() => patch({ logo: null })}>
              Remove logo
            </button>
          )}
          <div className={s.buttons} role="group" aria-label="Print color">
            {colors.map(([label, ink]) => (
              <button
                key={ink}
                style={{ color: ink }}
                aria-pressed={d.ink === ink}
                onClick={() => patch({ ink })}
              >
                <i style={{ background: ink }} />
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className={s.proof}>
          <label>
            Print format
            <select value={d.format} onChange={(e) => patch({ format: e.target.value as Design["format"] })}>
              <option value="letter">Sign · US Letter</option>
              <option value="counter">Counter sign · 5 × 7 in</option>
              <option value="cards">10 cards · 3½ × 2 in each</option>
            </select>
          </label>
          <div ref={output} role="img" aria-label={"Print preview for " + d.name} className={s.art} />
          <p>
            Print on US Letter at actual size.{d.format !== "letter" ? " Trim at the crop marks." : ""} Scan a
            test copy before printing a batch.
          </p>
          <div className={s.buttons}>
            <button
              className="action-button"
              disabled={busy || !d.name.trim()}
              onClick={async () => {
                setBusy(true);
                try {
                  await pdf(d);
                } catch {
                  setMessage("The PDF couldn’t be saved. Check your connection and retry.");
                } finally {
                  setBusy(false);
                }
              }}
            >
              <Download size={17} />
              {busy ? "Preparing…" : "Download PDF"}
            </button>
            <button
              className={s.text}
              onClick={() =>
                code(link).toBlob((b) =>
                  b ? save(b, "google-review-qr.png") : setMessage("Unable to save the QR code."),
                )
              }
            >
              QR code PNG
            </button>
          </div>
          <div role="status">{message}</div>
        </div>
      </div>
      <div className={s.columns}>
        {[sms, email].map((v, i) => (
          <div key={i}>
            <h2>{i ? "Follow-up email" : "Quick text"}</h2>
            <p className={s.message}>{v}</p>
            <Clip label={i ? "Copy email" : "Copy text"} value={v} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Goal() {
  const [values, set] = useState(["100", "4.3", "4.5"]);
  const result = ratingGoal(Number(values[0]), Number(values[1]), Number(values[2]));
  return (
    <div>
      <h2>How many more reviews?</h2>
      <p>Estimate how many new five-star reviews could move your displayed rating.</p>
      <div className={s.numbers}>
        {["Reviews", "Rating", "Goal"].map((label, i) => (
          <label key={i}>
            {label}
            <input
              type="number"
              min="1"
              max={i ? 5 : 10000000}
              step={i ? 0.1 : 1}
              value={values[i]}
              onChange={(e) => set(values.map((x, j) => (j === i ? e.target.value : x)))}
            />
          </label>
        ))}
      </div>
      <p role="status">
        {result ? (
          <>
            <strong>{result[0] === result[1] ? result[0] : result.join("–")} more</strong> if every new review
            is five stars.
          </>
        ) : (
          "Enter a valid count, a possible rating and a higher goal up to 5.0."
        )}
      </p>
      <p>
        We assume the average rounds to one decimal. The exact average is hidden, so the result can be a
        range. Ask every customer for honest feedback, regardless of rating.
      </p>
    </div>
  );
}
