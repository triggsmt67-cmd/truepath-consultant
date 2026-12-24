"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChartNoAxesCombined, Check, LoaderCircle } from "lucide-react";
import { MountainSky, RangeLabel, Ridgeline, Road } from "@/components/Landscape";
import type { Business, Options, Report as Data } from "@/lib/review-comparison";
import { exampleOptions, exampleQuery, exampleRows } from "./example";
import Report from "./Report";
import s from "./reviews.module.css";

const api = "/api/review-comparison";
async function call(body: object) {
  const res = await fetch(api, {
    method: "POST",
    signal: AbortSignal.timeout(98000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res
    .json()
    .catch(() => ({ error: "The review service didn’t respond. Try again later." }));
  if (!res.ok || data.error) throw Error(data.error || "That request didn’t go through. Please try again.");
  return data;
}
function message(error: unknown) {
  if (error instanceof Error && error.name === "Error") return error.message;
  return "The connection was interrupted. Check your connection or try the example report.";
}
function Listing({ shop }: { shop: Business }) {
  return (
    <span className={s.listing}>
      <strong>{shop.name}</strong>
      <small>
        {[
          shop.domain,
          shop.category,
          shop.rating ? shop.rating.toFixed(1) + " stars" : "",
          shop.total !== null ? shop.total + " reviews" : "",
        ]
          .filter(Boolean)
          .join(" · ")}
      </small>
    </span>
  );
}
export default function Checker() {
  const [mode, setMode] = useState("");
  const [query, setQuery] = useState({ name: "", town: "", service: "" });
  const [options, setOptions] = useState<Options>();
  const [own, setOwn] = useState("");
  const [peers, setPeers] = useState<string[]>([]);
  const [report, setReport] = useState<Data>();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(0);
  const [job, setJob] = useState("");
  const [paused, setPaused] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const run = useRef(0);
  const demo = options?.token === "example";

  useEffect(() => {
    fetch(api)
      .then((r) => r.json())
      .then((d) => setMode(d.mode))
      .catch(() => setMode("example"));
    const counter = run;
    return () => {
      counter.current++;
    };
  }, []);
  function focus() {
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    });
  }
  function clear() {
    run.current++;
    setBusy("");
    setError("");
    setReport(undefined);
    setPending(0);
    setPaused(false);
    setJob("");
  }
  function choose(list: Options) {
    clear();
    setOptions(list);
    setOwn(list.matches.length === 1 ? list.matches[0].id : "");
    setPeers(
      list.peers
        .filter((x) => x.id !== list.matches[0].id)
        .slice(0, 3)
        .map((x) => x.id),
    );
    focus();
  }
  function showExample() {
    choose(exampleOptions);
    setReport({ demo: true, query: exampleQuery, rows: exampleRows.slice(0, 4), asOf: "" });
  }
  async function search() {
    if (busy) return;
    setBusy("Finding profiles on Google Maps…");
    setError("");
    try {
      choose(await call({ action: "search", ...query }));
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy("");
    }
  }
  async function compare(existing = "") {
    if (!options || busy) return;
    const ids = [own, ...peers];
    if (demo) {
      setReport({
        demo: true,
        query: exampleQuery,
        rows: ids.map((id) => exampleRows.find((x) => x.id === id)!),
        asOf: "",
      });
      focus();
      return;
    }
    const attempt = ++run.current;
    setPaused(false);
    setError("");
    setBusy("Requesting the newest reviews…");
    let key = existing;
    try {
      if (!key) key = (await call({ action: "start", token: options.token, ids })).key;
      if (attempt !== run.current) return;
      setJob(key);
      setBusy("Checking review dates and service terms…");
      for (let i = 0; i < 14; i++) {
        const data = await call({ action: "read", key });
        if (attempt !== run.current) return;
        setReport(data);
        setPending(data.pending);
        setBusy("");
        if (!i) focus();
        if (!data.pending) return;
        await new Promise((resolve) => setTimeout(resolve, 6500));
        if (attempt !== run.current) return;
      }
      setPaused(true);
    } catch (e) {
      if (attempt === run.current) {
        setError(
          key && !(e instanceof Error && e.name === "Error")
            ? "Your report was requested. Check its progress without starting a new comparison."
            : message(e),
        );
        setPaused(!!key);
      }
    } finally {
      if (attempt === run.current) setBusy("");
    }
  }
  const alert = error && (
    <div role="alert" className={s.error}>
      <p>{error}</p>
      {options && (
        <button className={s.link} onClick={showExample}>
          Explore an example report
        </button>
      )}
    </div>
  );
  const reset = () => {
    clear();
    setOptions(undefined);
    focus();
  };
  const other = options?.peers.filter((x) => x.id !== own) ?? [];
  return (
    <div ref={panel} tabIndex={-1} className={s.panel}>
      {!options ? (
        <section className={`stretch ${s.hero}`}>
          <MountainSky />
          <Road bend="pass" />
          <div>
            <RangeLabel>Free Google review comparison</RangeLabel>
            <h1>
              How do your <em>Google reviews compare?</em>
            </h1>
            <p>
              Compare your business with up to three local competitors. See who’s getting reviews lately and
              whether customers mention the work you want more of.
            </p>
            <button className={s.example} type="button" onClick={showExample} disabled={!!busy}>
              <ChartNoAxesCombined aria-hidden /> Explore an example report{" "}
              <ArrowRight size={17} aria-hidden />
            </button>
          </div>
          <form
            className={`paper ${s.sheet}`}
            onSubmit={(e) => {
              e.preventDefault();
              void search();
            }}
          >
            <h2>Find your business</h2>
            <p>Free. No email, phone number or sign-up required.</p>
            {(
              [
                ["name", "Business name", "Name on Google Maps", 90],
                ["town", "Town and state", "Missoula, MT", 65],
                ["service", "What work do you want more of?", "Water heater repair", 55],
              ] as const
            ).map(([key, label, hint, max]) => (
              <label key={key}>
                {label}
                <input
                  autoComplete="off"
                  value={query[key]}
                  required
                  disabled={!!busy}
                  minLength={2}
                  maxLength={max}
                  placeholder={hint}
                  onChange={(e) => setQuery({ ...query, [key]: e.target.value })}
                />
              </label>
            ))}
            <button className="action-button" disabled={!!busy || !mode || mode === "example"}>
              {busy || "Find my Google profile"}{" "}
              {busy ? (
                <LoaderCircle aria-hidden className="motion-safe:animate-spin" />
              ) : (
                <ArrowRight size={18} aria-hidden />
              )}
            </button>
            <small>
              Your results appear right here. We don’t track you for ads, add you to a list or contact you
              about your search.{" "}
              <a
                href="#review-privacy"
                onClick={() => document.getElementById("review-privacy")?.setAttribute("open", "")}
                className="underline underline-offset-4"
              >
                How we use your information
              </a>
            </small>
            {mode === "example" && (
              <small role="status">Live searches are offline. Try the example report.</small>
            )}
            {alert}
          </form>
          <Ridgeline horizon="mist" />
        </section>
      ) : !report ? (
        <section className={`stretch ${s.selection}`}>
          <MountainSky />
          <Road bend="pass" />
          <RangeLabel>{demo ? "Example" : "Google review comparison"}</RangeLabel>
          <h1>Which businesses would a customer consider?</h1>
          <p>
            {(demo ? exampleQuery : query).service} · {(demo ? exampleQuery : query).town}
          </p>
          <div className={`paper ${s.sheet}`}>
            <fieldset disabled={!!busy || !!job}>
              <legend>Confirm your listing</legend>
              {options.matches.length > 1 && (
                <p>Several names came up. Check the website and review count before choosing yours.</p>
              )}
              {options.matches.map((shop) => (
                <label key={shop.id} className={s.choice}>
                  <input
                    type="radio"
                    name="own"
                    checked={shop.id === own}
                    onChange={() => {
                      setOwn(shop.id);
                      setPeers(peers.filter((id) => id !== shop.id));
                    }}
                  />
                  <Listing shop={shop} />
                </label>
              ))}
              {!demo && own && (
                <a href={"https://www.google.com/maps?cid=" + own} target="_blank" rel="noreferrer">
                  Check selected listing on Google Maps ↗
                </a>
              )}
            </fieldset>
            <fieldset disabled={!!busy || !!job}>
              <legend>Choose up to three competitors</legend>
              <p>
                Pick businesses that take the same jobs in the same area. Skip chains or unrelated services if
                they’re a poor fit.
              </p>
              {other.map((shop) => (
                <label key={shop.id} className={s.choice}>
                  <input
                    type="checkbox"
                    disabled={peers.length === 3 && !peers.includes(shop.id)}
                    checked={peers.includes(shop.id)}
                    onChange={(e) =>
                      setPeers(e.target.checked ? [...peers, shop.id] : peers.filter((id) => id !== shop.id))
                    }
                  />
                  <Listing shop={shop} />
                </label>
              ))}
              {!other.length && <p>No other profiles found. Try a broader service or a nearby town.</p>}
            </fieldset>
            <button
              disabled={!!busy || !own || !peers.length}
              className="action-button"
              onClick={() => compare(job)}
            >
              {busy || (job ? "Check report progress" : "Compare Google reviews")}{" "}
              <Check size={18} aria-hidden />
            </button>
            <small role="status">
              {busy ? (
                <>
                  <LoaderCircle aria-hidden size={16} className="inline motion-safe:animate-spin" /> {busy}
                </>
              ) : job ? (
                "Checking again uses your existing report."
              ) : !own ? (
                "Choose your listing to continue."
              ) : (
                peers.length +
                " of 3 competitors selected" +
                (demo ? "" : " · Check your choices before you compare. Free reports are limited.")
              )}
            </small>
            {alert}
            {!job && (
              <button className={s.link} onClick={reset} disabled={!!busy}>
                Start over
              </button>
            )}
          </div>
        </section>
      ) : (
        <>
          <Report
            report={report}
            pending={pending}
            paused={paused}
            refresh={() => compare(job)}
            change={() => {
              clear();
              focus();
            }}
            reset={reset}
          />
          {alert && <div className="paper px-8 pb-8">{alert}</div>}
        </>
      )}
    </div>
  );
}
