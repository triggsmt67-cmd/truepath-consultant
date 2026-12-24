export type Business = {
  id: string;
  name: string;
  domain: string;
  category: string;
  rating: number | null;
  total: number | null;
};
export type Query = { name: string; town: string; service: string };
export type Options = { token: string; matches: Business[]; peers: Business[] };
export type Sample = {
  days: number[];
  size: number;
  written: number;
  mentions: number;
  latestMention: string | null;
  matches: string[];
  replies: number;
  topics: number[];
  incomplete: boolean;
};
export type Row = Business & { sample: Sample | null };
export type Report = { rows: Row[]; asOf: string; query: Query; demo?: boolean };
export type Review = { timestamp: string; review_text?: string | null; owner_answer?: string | null };
export const topics = ["Communication", "Timing", "Price", "Cleanup"];
const language = [
  /\b(called|call back|communication|explained|responsive|kept me informed|updates?|answered|texts?)\b/i,
  /\b(on time|punctual|late|early|same day|prompt|quickly|fast|timely|arrived)\b/i,
  /\b(price[sd]?|pricing|costs?|quote[sd]?|estimate[sd]?|affordable|expensive|bill)\b/i,
  /\b(clean(ed|up)?|tidy|spotless|mess|messy)\b/i,
];
const words = (s: string) => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];

export function serviceWords(service: string) {
  const generic = new Set(["my", "in", "the", "a", "and", "for", "of", "near", "me"]);
  return [...new Set(words(service).filter((w) => !generic.has(w)))];
}

// Only expand the whole requested service. A specific query such as "brake
// fluid flush" must not become a match for every review about brakes.
const services: [RegExp, RegExp][] = [
  [
    /^(?:auto )?brakes?(?: jobs?| work| replacement)?$/,
    /\b(?:brake pads?|brake lines?|brake service|brake jobs?|brakes?|braking|rotors?(?: and pads?)?|calipers?)\b/g,
  ],
  [
    /^(?:auto |car )?(?:ac|air condition(?:er|ing)s?)$/,
    /\b(?:ac|air conditioners?|air conditioning|no cold air|stopped cooling)\b/g,
  ],
  [
    /^(?:furnaces?|heating|heaters?)$/,
    /\b(?:furnaces?|no heat|heating system|house heater|heat went out)\b/g,
  ],
  [
    /^hvac$/,
    /\b(?:hvac|furnaces?|ac|air conditioning|air conditioners?|heat pumps?|mini splits?|ductwork)\b/g,
  ],
  [/^heat pumps?$/, /\bheat pumps?\b/g],
  [/^(?:ductless )?mini splits?$/, /\b(?:mini splits?|ductless systems?)\b/g],
  [
    /^(?:hot )?water heaters?$/,
    /\b(?:(?:hot )?water heaters?|hot water (?:tanks?|systems?)|tankless heaters?|no hot water)\b/g,
  ],
  [
    /^(?:drain (?:cleaning|unclogging)|clogged drains?|drains?)$/,
    /\b(?:drain cleaning|(?:clogged|blocked|slow|backed up) (?:kitchen |shower |bathroom )?(?:sinks?|drains?|tubs?)|(?:snaked|unclogged|cleared) (?:the |our |my )?(?:drain|sink)|drains? (?:was |were )?(?:clogged|blocked|backed up)|drain snake|hydro jetting)\b/g,
  ],
  [/^(?:sewer|sewer lines?)$/, /\b(?:sewers?|sewer lines?|sewage backup)\b/g],
  [
    /^(?:electric(?:al)? panels?|breaker (?:box|panels?)|panel upgrades?)(?: upgrade| replacement)?$/,
    /\b(?:breaker (?:boxes|box|panels?)|electric(?:al)? panels?|fuse box|panel upgrade|service panel)\b/g,
  ],
  [
    /^(?:electric vehicle|ev) charg(?:er|ing)s?$/,
    /\b(?:(?:ev|electric vehicle|tesla|level 2) chargers?|ev charging|wall connector)\b/g,
  ],
  [/^(?:roofing|roofs?)$/, /\b(?:roofs?|roofing|shingles?|reroof(?:ed|ing)?|re roofed|roof leaks?)\b/g],
  [/^(?:tire|tyre)s?$/, /\b(?:tires?|tyres?|flat tires?|blowouts?)\b/g],
  [/^(?:wheel |front end )?alignments?$/, /\balignments?\b/g],
  [/^oil changes?$/, /\b(?:oil changes?|changed (?:the |my |our )?oil|oil and filter)\b/g],
  [/^garage doors?$/, /\b(?:garage doors?|garage openers?|torsion springs?)\b/g],
  [/^(?:lawn care|lawn mowing|mowing)$/, /\b(?:lawn care|mowing|mowed|cut (?:the |our |my )?grass)\b/g],
  [
    /^(?:tree removal|tree cutting)$/,
    /\b(?:tree removal|(?:removed|cut down|took down) (?:a |our |the )?(?:dead |large )?trees?)\b/g,
  ],
];
function normalize(text: string) {
  return words(text)
    .join(" ")
    .replace(/\ba c\b/g, "ac")
    .replace(/\bminisplit/g, "mini split");
}
function base(word: string) {
  if (/^(repairs?|repaired|repairing|fix|fixes|fixed|fixing)$/.test(word)) return "repair";
  if (/^(replacements?|replace[ds]?|replacing)$/.test(word)) return "replace";
  if (/^(installations?|installs?|installed|installing)$/.test(word)) return "install";
  if (/^(flush|flushes|flushed|flushing)$/.test(word)) return "flush";
  if (/^servic(es?|ed|ing)$/.test(word)) return "service";
  return word.length > 3 ? word.replace(/([^su])s$/, "$1") : word;
}
function serviceMatcher(service: string) {
  const terms = serviceWords(normalize(service));
  const name = terms
    .join(" ")
    .replace(/^(?:repair|fix) /, "")
    .replace(/ (?:repairs?|services?)$/, "");
  const pattern = services.find(([query]) => query.test(name))?.[1];
  const required = terms.map(base);
  return (review: string) => {
    const text = normalize(review);
    // A roofer's name or a new roof alone is not evidence of a repair.
    if (name === "roof" || name === "roofing" || name === "roofs") {
      if (required.includes("repair")) {
        if (!/\b(?:roofs?|roofing|shingles?|flashing)\b/.test(text)) return [];
        return (
          text.match(
            /\b(?:repairs?|repaired|repairing|fixed|fixing|patched|patching|leaks?|leaking|leaky|replaced shingles?|missing shingles?)\b/g,
          ) ?? []
        );
      }
    }
    const matches = pattern && text.match(pattern);
    if (matches) return matches;
    const tokens = new Set(words(text).map(base));
    return required.length && required.every((term) => tokens.has(term)) ? [terms.join(" ")] : [];
  };
}

export function summarize(items: Review[], total: number | null, service: string, time: number): Sample {
  const match = serviceMatcher(service);
  const matches = new Set<string>();
  let latestMention: string | null = null;
  const days: number[] = [];
  const counts = topics.map(() => 0);
  let mentions = 0,
    written = 0,
    replies = 0;
  for (const item of items) {
    const date = Date.parse(item.timestamp.replace(" ", "T").replace(" +", "+"));
    if (Number.isFinite(date) && date <= time) days.push(Math.floor((time - date) / 86400000));
    if (item.owner_answer?.trim()) replies++;
    const text = item.review_text?.trim();
    if (!text) continue;
    written++;
    const hits = match(text);
    if (hits.length) {
      mentions++;
      for (const hit of hits) if (matches.size < 4) matches.add(hit);
      if (Number.isFinite(date) && date <= time && (!latestMention || date > Date.parse(latestMention)))
        latestMention = new Date(date).toISOString();
    }
    language.forEach((pattern, i) => {
      if (pattern.test(text)) counts[i]++;
    });
  }
  return {
    size: items.length,
    days: days.sort((a, b) => a - b),
    written,
    mentions,
    latestMention,
    matches: [...matches],
    replies,
    topics: counts,
    incomplete: total === null || total > items.length || days.length < items.length,
  };
}

export function recent(row: Row, period: number) {
  const s = row.sample;
  if (!s?.days.length) return row.total === 0 ? "0" : "—";
  const n = s.days.filter((d) => d < period).length;
  return String(n) + (s.incomplete && n === s.days.length ? "+" : "");
}

export function median(rows: Row[]) {
  const values = rows.flatMap((x) => (x.total === null ? [] : [x.total])).sort((a, b) => a - b);
  const mid = Math.floor(values.length / 2);
  return values.length ? (values[mid] + values[Math.floor((values.length - 1) / 2)]) / 2 : null;
}
