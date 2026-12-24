import { useState } from "react";
import Link from "@/components/SiteLink";
import { Printer, Star, ArrowRight, RefreshCw } from "lucide-react";
import { MountainSky, RangeLabel, Road } from "@/components/Landscape";
import { median, recent, topics, type Report as Data, type Row } from "@/lib/review-comparison";
import { auditServiceSchema } from "@/lib/marketing-audit";
import s from "./reviews.module.css";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
function latest(row: Row) {
  const n = row.sample?.days[0];
  return n === undefined ? "—" : n === 0 ? "Today" : n === 1 ? "1 day ago" : n + " days ago";
}
function count(row: Row) {
  return row.total?.toLocaleString("en-US") ?? "—";
}
function Name({ row }: { row: Row }) {
  return /^\d+$/.test(row.id) ? (
    <a target="_blank" rel="noreferrer" href={"https://www.google.com/maps?cid=" + row.id}>
      {row.name} ↗
    </a>
  ) : (
    <>{row.name}</>
  );
}
function Bar({ pct, own }: { pct: number; own: boolean }) {
  return (
    <span aria-hidden className={s.track}>
      <span style={{ width: pct + "%" }} data-own={own} />
    </span>
  );
}
function advice(row: Row, mid: number | null, job: string, asOf: string) {
  const sample = row.sample;
  if (row.total === 0)
    return "Start with the next finished job. Give every customer an easy way to leave honest feedback, then check the link on your phone.";
  if (!sample?.days.length)
    return "I’d check the newest review on your Google profile before setting a target. The total alone can’t tell you when customers last heard from someone who hired you.";
  if (sample.days[0] >= 90)
    return "It’s been at least three months since the latest review we found. Look at the last ten completed jobs. Did everyone get a working review link after the job was done?";
  if (!sample.written)
    return "The reviews we could check were star ratings without comments. Ask the office what customers most often say after a job. Does your website answer those questions?";
  if (
    !sample.mentions ||
    (sample.latestMention && Date.parse(asOf) - Date.parse(sample.latestMention) >= 90 * 86400000)
  )
    return `Pull the last ten invoices for ${job}. Did those customers get the same review link as everyone else? If anyone gets missed, add the link to every final receipt. Let customers describe the work in their own words.`;
  const context =
    mid !== null && row.total !== null && row.total < mid
      ? "You have fewer reviews than the middle count in this group. "
      : "";
  return (
    context +
    "Customers are already writing about " +
    job +
    ". Before chasing a bigger number, try requesting that work from your Google profile on a phone. Does the request reach the right person?"
  );
}
export default function Report({
  report,
  pending,
  paused,
  refresh,
  change,
  reset,
}: {
  report: Data;
  pending: number;
  paused: boolean;
  refresh: () => void;
  change: () => void;
  reset: () => void;
}) {
  const [period, setPeriod] = useState(90);
  const { rows, query, demo } = report;
  const own = rows[0],
    sample = own.sample,
    mid = median(rows.slice(1));
  const missing = rows.filter((row) => !row.sample && row.total !== 0);
  const max = Math.max(1, ...rows.map((r) => r.total ?? 0));
  const date = demo
    ? "Illustrative data"
    : new Date(report.asOf).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  return (
    <div className={s.report}>
      <section className={`stretch ${s.banner}`}>
        <MountainSky />
        <Road bend="pass" />
        <RangeLabel>
          {demo ? "Example report · Fictional businesses" : "Your Google review comparison"}
        </RangeLabel>
        <h1>{own.name}</h1>
        <p>
          {query.service} · {query.town} · {date}
        </p>
        <div className={s.actions}>
          {demo && <button onClick={change}>Change example competitors</button>}
          <button onClick={() => window.print()}>
            <Printer size={16} aria-hidden /> Print / Save PDF
          </button>
        </div>
      </section>
      <section className={`paper mist stretch ${s.results}`}>
        <Road bend="river" />
        <div className={s.stats}>
          <div>
            <small>Google rating</small>
            <strong>
              {own.rating?.toFixed(1) ?? "—"} <Star size={25} fill="currentColor" aria-hidden />
            </strong>
            out of 5
          </div>
          <div>
            <small>Total reviews</small>
            <strong>{count(own)}</strong>Across all services
          </div>
          <div>
            <small>Last 30 days</small>
            <strong>{recent(own, 30)}</strong>
            {own.sample ? "Latest · " + latest(own) : "Recent reviews"}
          </div>
          <div>
            <small>Reviews about this work</small>
            <strong>{sample?.written ? sample.mentions + " / " + sample.written : "—"}</strong>Written reviews
            sampled
          </div>
        </div>
        <div role="status">
          {pending > 0 && (
            <div className={s.notice}>
              <progress
                className="mr-3 max-w-full align-middle accent-current"
                aria-label="Profiles checked"
                max={rows.length}
                value={rows.length - pending}
              />
              {rows.length - pending} of {rows.length} profiles checked.{" "}
              {paused
                ? "The rest are taking longer. Checking again uses this same report."
                : "Checking review dates and service terms…"}{" "}
              {paused && (
                <button onClick={refresh} className={s.link}>
                  <RefreshCw size={16} aria-hidden /> Check again
                </button>
              )}
            </div>
          )}
          {!pending && missing.length > 0 && (
            <p className={s.notice}>
              We couldn’t verify recent reviews for {missing.map((row) => row.name).join(", ")}. A dash means
              the number is unknown. Select a business name below to check Google Maps directly.
            </p>
          )}
        </div>
        <div className={s.block}>
          <div className={s.top}>
            <div>
              <span className={s.kicker}>01 / Reputation</span>
              <h2>How do you compare?</h2>
            </div>
            {mid !== null && (
              <p>
                Competitor median <strong>{mid.toLocaleString("en-US")} reviews</strong>
              </p>
            )}
          </div>
          {rows.map((row, i) => (
            <div key={row.id} className={s.barRow}>
              <span>
                <Name row={row} />
                {!i && <b className={s.tag}>You</b>}
              </span>
              <span className={s.stars}>★ {row.rating?.toFixed(1) ?? "—"}</span>
              <Bar own={!i} pct={(100 * (row.total ?? 0)) / max} />
              <strong>{count(row)}</strong>
            </div>
          ))}
          <p className={s.caption}>
            Bars show lifetime review counts. The median uses only the selected competitors with available
            totals. This is a local sample, not a ranking target.
          </p>
        </div>
        <div className={s.block}>
          <div className={s.top}>
            <div>
              <span className={s.kicker}>02 / Freshness</span>
              <h2>When did reviews come in?</h2>
            </div>
            <div className={s.switch} role="group" aria-label="Review timeline">
              {[30, 90, 365].map((n) => (
                <button key={n} aria-pressed={period === n} onClick={() => setPeriod(n)}>
                  {n} days
                </button>
              ))}
            </div>
          </div>
          <p className={s.caption}>
            Each column covers {period === 365 ? "about a month" : period === 30 ? "3 days" : "9 days"}.
            Taller columns mean more reviews. All rows use the same scale.
          </p>
          <Timeline rows={rows} period={period} />
          <p className={s.caption}>
            Up to 20 newest reviews per profile. A + means there may be more in that period. Stripes mark time
            outside the sample. A dash means unavailable.
          </p>
        </div>
        <div className={s.block}>
          <span className={s.kicker}>03 / {query.service}</span>
          <h2>When did customers last mention this work?</h2>
          <p className={s.caption}>
            {pending && !sample ? (
              "Your review check is still in progress."
            ) : !sample?.written ? (
              "We need written reviews to check for this service."
            ) : !sample.mentions ? (
              `We didn’t find a clear match for ${query.service} in the ${sample.written} written reviews we checked for your business.`
            ) : (
              <>
                We found{" "}
                <strong>
                  {sample.mentions} {sample.mentions === 1 ? "review" : "reviews"} related to {query.service}
                </strong>{" "}
                in your sample.
                {sample.latestMention && (
                  <>
                    {" "}
                    The latest was <strong>{formatDate(sample.latestMention)}</strong>.
                  </>
                )}
                {sample.latestMention &&
                  sample.days[0] < 30 &&
                  Date.parse(report.asOf) - Date.parse(sample.latestMention) >= 90 * 86400000 &&
                  " You’ve had a review in the past month, but none mentioning this work in the past 90 days."}
              </>
            )}
          </p>
          {rows.map((r, i) => (
            <div className={s.mention} key={r.id}>
              <span>
                <Name row={r} />
                {!i && <b className={s.tag}>You</b>}
                <small>
                  {r.sample?.mentions
                    ? "Latest match · " +
                      (demo
                        ? r.sample.days[1] + " days ago"
                        : r.sample.latestMention
                          ? formatDate(r.sample.latestMention)
                          : "Date unavailable")
                    : !r.sample && r.total !== 0
                      ? pending
                        ? "Waiting for reviews"
                        : "Reviews unavailable"
                      : r.sample?.written
                        ? "No match in sample"
                        : "No written sample"}
                </small>
              </span>
              <div className={s.evidence}>
                <span aria-hidden className={s.tiles}>
                  {Array.from({ length: r.sample?.written ?? 0 }, (_, j) => (
                    <i key={j} data-hit={j < (r.sample?.mentions ?? 0)} data-own={!i} />
                  ))}
                </span>
                {!!r.sample?.matches?.length && <small>Matched terms · {r.sample.matches.join(", ")}</small>}
              </div>
              <strong>{r.sample?.written ? r.sample.mentions + " of " + r.sample.written : "—"}</strong>
            </div>
          ))}
          <p className={s.caption}>
            Each square represents one written review. Colored squares show matches, including related terms.
            We check up to 20 recent reviews per business, so the dates covered can differ. A mention can be a
            complaint and doesn’t prove the business did the work.
          </p>
          {sample && (
            <div className={s.themes}>
              <div>
                <h3>What else came up?</h3>
                <p>
                  These counts look for common words in your reviews. A mention can be praise or a complaint.
                </p>
                <p>
                  Owner replies appeared on{" "}
                  <strong>
                    {sample.replies} of {sample.size}
                  </strong>{" "}
                  sampled reviews.
                </p>
              </div>
              <div>
                {topics.map((topic, i) => (
                  <div key={topic}>
                    <span>{topic}</span>
                    <Bar pct={(100 * sample.topics[i]) / Math.max(1, sample.written)} own />
                    <strong>{sample.topics[i]}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className={s.takeaway}>
          <h2>What I’d check first</h2>
          <p>
            {pending && !sample
              ? "The detailed recommendation will appear when your review history is ready."
              : advice(own, mid, query.service, report.asOf)}
          </p>
          <p className={s.caption}>
            {demo
              ? "Fictional example for exploring the tool."
              : "Google Maps via DataForSEO · " + date + " · Search results vary by location and time."}
          </p>
          {demo ? (
            <button className={s.link} onClick={reset}>
              Check your own business <ArrowRight aria-hidden size={18} />
            </button>
          ) : (
            <button className={s.link} onClick={() => window.print()}>
              <Printer aria-hidden size={18} /> Print or save this report
            </button>
          )}
        </div>
        <div className={`print:hidden ${s.audit}`}>
          <p>
            Can customers reach you from your listing? Check your hours, service details and booking path in
            ten steps.
          </p>
          <Link href="/google-business-profile-audit">Start the free profile audit →</Link>
        </div>
        <div className={`print:hidden ${s.audit}`}>
          <p>
            My one-time ${auditServiceSchema.offers.price} marketing audit includes two agreed fixes and a
            written 90-day plan.
          </p>
          <Link href="/marketing-audit">See what’s included ↗</Link>
        </div>
      </section>
    </div>
  );
}

function Timeline({ rows, period }: { rows: Row[]; period: number }) {
  const bins = period === 365 ? 12 : 10;
  const series = rows.map((r) => {
    const buckets = Array<number>(bins).fill(0);
    for (const d of r.sample?.days ?? [])
      if (d < period) buckets[bins - 1 - Math.floor((d * bins) / period)]++;
    return buckets;
  });
  const max = Math.max(1, ...series.flat());
  return (
    <div aria-live="polite">
      {rows.map((row, i) => {
        const last = row.sample?.days.at(-1);
        return (
          <div className={s.timeRow} key={row.id}>
            <span>
              {row.name}
              <small>Latest · {latest(row)}</small>
            </span>
            <div className={s.hist} aria-hidden>
              {series[i].map((n, j) => (
                <span
                  key={j}
                  data-missing={
                    row.total !== 0 &&
                    (last === undefined ||
                      (!!row.sample?.incomplete && ((bins - j - 1) * period) / bins > last))
                  }
                >
                  <i data-own={!i} style={{ height: (n / max) * 100 + "%" }} />
                </span>
              ))}
            </div>
            <strong>
              {recent(row, period)}
              <small>in {period} days</small>
            </strong>
          </div>
        );
      })}
      <div className={s.axis}>
        <span>{period} days ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}
