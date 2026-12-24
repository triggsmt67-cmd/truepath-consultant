"use client";

import { useState, useEffect, useRef } from "react";
import { Copy, Download, ExternalLink } from "lucide-react";
import { artwork, code, pdf, save, type Design } from "./art";
import s from "./studio.module.css";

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
export default function Editor({ initial, link, back }: { initial: string; link: string; back: () => void }) {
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
  const qr = useRef<HTMLCanvasElement | null>(null);
  // The editor is keyed by link, so typing a name never changes the encoded data.
  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (!active || !output.current) return;
      qr.current ??= code(link);
      output.current.replaceChildren(artwork(d, qr.current));
    });
    return () => {
      active = false;
    };
  }, [d, link]);
  function patch(changes: Partial<Design>) {
    update((x) => ({ ...x, ...changes }));
    setMessage("");
  }
  const [uploading, setUploading] = useState(false);
  async function upload(file?: File) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5000000)
      return setMessage("Choose a PNG, JPG or WebP under 5 MB.");
    setUploading(true);
    const logo = new Image();
    logo.src = URL.createObjectURL(file);
    try {
      await logo.decode();
      patch({ logo });
    } catch {
      setMessage("That image couldn’t be read. Try a PNG or JPG.");
    } finally {
      URL.revokeObjectURL(logo.src);
      setUploading(false);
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
              type="file" disabled={uploading}
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => {
                void upload(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          {d.logo && !uploading && (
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
              disabled={busy || uploading || !d.name.trim()}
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
