import { createHash, createHmac, randomUUID } from "node:crypto";
import {
  serviceWords,
  summarize,
  type Review,
  type Query,
  type Business,
  type Options,
  type Row,
} from "@/lib/review-comparison";

const env = process.env;
const preview = env.NODE_ENV === "development" && !!env.REVIEW_PREVIEW_TOKEN;
const enabled =
  env.REVIEW_LIVE === "true" &&
  !!env.DATAFORSEO_LOGIN &&
  !!env.DATAFORSEO_PASSWORD &&
  !!env.UPSTASH_REDIS_REST_URL &&
  !!env.UPSTASH_REDIS_REST_TOKEN;
export const mode = preview ? "trial" : enabled ? "live" : "example";
export class Notice extends Error {}
const memory = new Map<string, { value: string; expires: number }>();
const prefix = "tp:reviews:v1:";
const hash = (value: string) => createHash("sha256").update(value).digest("hex");

async function redis(...command: (string | number)[]) {
  const res = await fetch(env.UPSTASH_REDIS_REST_URL!, {
    method: "POST",
    cache: "no-store",
    headers: { Authorization: "Bearer " + env.UPSTASH_REDIS_REST_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(4500),
  });
  if (!res.ok) throw Error();
  const data = await res.json();
  if (data.error) throw Error();
  return data.result;
}
async function get<T>(key: string): Promise<T | null> {
  const entry = memory.get(key);
  const value = preview
    ? entry && entry.expires > Date.now() && entry.value
    : await redis("GET", prefix + key);
  return value ? JSON.parse(value) : null;
}
async function set(key: string, value: unknown, ttl = 3600, once = false) {
  const json = JSON.stringify(value);
  if (!preview) return !!(await redis("SET", prefix + key, json, "EX", ttl, ...(once ? ["NX"] : [])));
  for (const [k, v] of memory) if (v.expires <= Date.now()) memory.delete(k);
  if (once && memory.has(key)) return false;
  memory.set(key, { value: json, expires: Date.now() + ttl * 1000 });
  return true;
}

// Atomically check every limit before incrementing any of them. Reserve before
// dispatch because a timeout can still incur a charge. Never fail open.
const reserveScript = `
for i,k in ipairs(KEYS) do
 local j = 3*i
 if tonumber(redis.call('GET',k) or 0)+tonumber(ARGV[j-2])>tonumber(ARGV[j-1]) then return 0 end
end
for i,k in ipairs(KEYS) do
 local j = 3*i
 redis.call('INCRBY',k,ARGV[j-2])
 redis.call('EXPIRE',k,ARGV[j])
end
return 1`;
type Limit = [key: string, increment: number, maximum: number, ttl: number];
export class Limited extends Notice {}
async function enforce(limits: Limit[], message: string) {
  if (preview) {
    const now = Date.now();
    const entries = limits.map(([key, increment, max, ttl]) => {
      const entry = memory.get(key);
      const value = Number(entry && entry.expires > now ? entry.value : 0) + increment;
      if (value > max) throw new Limited(message);
      return { key, value: String(value), expires: now + ttl * 1000 };
    });
    for (const { key, ...entry } of entries) memory.set(key, entry);
    return;
  }
  const ok = await redis(
    "EVAL",
    reserveScript,
    limits.length,
    ...limits.map(([key]) => prefix + key),
    ...limits.flatMap(([, ...args]) => args),
  );
  if (ok !== 1) throw new Limited(message);
}

export function visitor(headers: Headers) {
  // Only trust the platform's address. Outside Vercel share a single bucket.
  const ip = !preview && env.VERCEL === "1" ? headers.get("x-vercel-forwarded-for") : null;
  const day = new Date().toISOString().slice(0, 10);
  return createHmac("sha256", preview ? env.REVIEW_PREVIEW_TOKEN! : env.UPSTASH_REDIS_REST_TOKEN!)
    .update(day + ":" + (ip || "shared"))
    .digest("hex");
}

export async function throttle(id: string, searching: boolean) {
  const minute = Math.floor(Date.now() / 60000);
  await enforce(
    [
      ["requests:" + minute + ":" + id, 1, 30, 120],
      ["requests:" + minute, 1, 240, 120],
    ],
    "Too many requests at once. Please wait a minute.",
  );
  if (searching)
    await enforce(
      [["searches:" + id, 1, 4, 86400]],
      "This network has reached today’s search limit. You can still explore the example report.",
    );
}

// Estimated USD millionths, based on depth 10 Maps and depth 20 priority reviews.
async function reserve(id: string, amount: number, report = false) {
  const day = new Date().toISOString().slice(0, 10);
  const limits: Limit[] = [
    [day, amount, 250000, 172800],
    [day.slice(0, 7), amount, 5000000, 2764800],
    ["spend:" + id, amount, 40000, 86400],
  ];
  if (report) limits.push(["reports:" + id, 1, 2, 86400]);
  await enforce(
    limits,
    "Free comparisons are limited. Please check back later or explore the example report.",
  );
}
type Item = {
  type: string;
  cid: string;
  title: string;
  place_id?: string;
  phone?: string;
  domain?: string;
  category?: string;
  rating?: { value: number; votes_count: number };
};
type Task = {
  id: string;
  status_code: number;
  result?: { cid?: string; items?: (Item & Review)[]; reviews_count?: number }[];
};
async function request(path: string, tasks?: object[]): Promise<Task[]> {
  const auth = preview
    ? "Bearer " + env.REVIEW_PREVIEW_TOKEN
    : "Basic " + Buffer.from(env.DATAFORSEO_LOGIN + ":" + env.DATAFORSEO_PASSWORD).toString("base64");
  const res = await fetch((preview ? "http://127.0.0.1:41837" : "https://api.dataforseo.com") + path, {
    method: tasks ? "POST" : "GET",
    cache: "no-store",
    redirect: "error",
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: tasks ? JSON.stringify(tasks) : undefined,
    signal: AbortSignal.timeout(45000),
  });
  if (res.status === 402)
    throw new Notice("Live comparisons are temporarily unavailable. Try the example report.");
  if (res.status === 429)
    throw new Notice("Live checks are paused. You can still explore the example report.");
  if (!res.ok) throw Error();
  const data = await res.json();
  if (data.status_code !== 20000 || !data.tasks?.length) throw Error();
  if (data.tasks.every((task: Task) => task.status_code === 40200))
    throw new Notice("Live comparisons are temporarily unavailable. Try the example report.");
  return data.tasks;
}
function clean(v: unknown, max: number) {
  if (
    typeof v !== "string" ||
    v.length > max ||
    !/^[\p{L}\p{N} &'’.,-]+$/u.test(v) ||
    !/[\p{L}]{2}/u.test(v) ||
    /\b(OR|AND|NOT|AROUND)\b/.test(v)
  )
    throw new Notice(
      "Use the business name, town and service in plain words. Leave out web links and search operators.",
    );
  return v.trim().replace(/\s+/g, " ");
}
type Listing = Business & { placeId?: string; phone?: string };
export async function linkLookup(name: string, town: string, visitorId: string) {
  const keyword = clean(name, 90) + " " + clean(town, 65);
  await enforce(
    [["link-searches:" + visitorId, 1, 5, 86400]],
    "Today’s search limit has been reached. Paste your Google review link instead.",
  );
  const matches = await lookup(keyword, visitorId, true);
  return matches.filter((m) => m.placeId);
}
async function lookup(keyword: string, visitorId: string, links = false) {
  const key = (links ? "link-maps:" : "maps:") + hash(keyword.toLowerCase());
  const cached = await get<Listing[]>(key);
  if (cached) return cached;
  if (!(await set(key + ":lock", 1, 55, true)))
    throw new Notice("That search is already running. Please try again in a minute.");
  if (links) {
    const day = new Date().toISOString().slice(0, 10);
    await enforce(
      [
        ["link-day:" + day, 2000, 200000, 172800],
        ["link-month:" + day.slice(0, 7), 2000, 3000000, 2764800],
      ],
      "Business search is paused. Paste your Google review link instead.",
    );
  } else await reserve(visitorId, 2000);
  const [task] = await request("/v3/serp/google/maps/live/advanced", [
    { keyword, location_code: 2840, language_code: "en", device: "desktop", depth: 10 },
  ]);
  if (task.status_code !== 20000 && task.status_code !== 40102) throw Error();
  const shops = new Map<string, Listing>();
  for (const item of task.result?.[0]?.items ?? []) {
    if (item.type !== "maps_search" || !item.title || !/^\d+$/.test(item.cid) || shops.has(item.cid))
      continue;
    shops.set(item.cid, {
      id: item.cid,
      ...(links && item.place_id && /^[\w-]{10,180}$/.test(item.place_id)
        ? { placeId: item.place_id, phone: item.phone }
        : {}),
      name: item.title,
      domain: item.domain ?? "",
      category: item.category ?? "",
      rating: item.rating?.value ?? null,
      total: item.rating?.votes_count ?? null,
    });
  }
  const result = [...shops.values()];
  await set(key, result, 1800);
  return result;
}
type Search = Options & { query: Query };
export async function search(input: Query, visitorId: string): Promise<Options> {
  const query = {
    name: clean(input.name, 90),
    town: clean(input.town, 65),
    service: clean(input.service, 55),
  };
  if (!serviceWords(query.service).length)
    throw new Notice("Enter the kind of work you want, such as brake repair.");
  const matches = await lookup(query.name + " " + query.town, visitorId);
  if (!matches.length)
    throw new Notice("No matching profiles came back. Try the name on Google Maps and include the state.");
  const peers = await lookup(query.service + " " + query.town, visitorId);
  const token = randomUUID();
  await set(token, { query, token, matches, peers });
  return { matches, peers, token };
}
type Job = { query: Query; rows: Row[]; ids: (string | null)[]; asOf: string };
const reviews = "/v3/business_data/google/reviews/";
export async function start(token: string, ids: string[], visitorId: string) {
  const s = await get<Search>(token);
  if (!s || !Array.isArray(ids) || ids.length < 2 || ids.length > 4 || new Set(ids).size !== ids.length)
    throw new Notice(
      "Choose your profile and one to three different businesses. Start over if your search expired.",
    );
  const rows = ids.map((id, i) => {
    const shop = (i ? s.peers : s.matches).find((x) => x.id === id);
    if (!shop) throw new Notice("Please confirm each profile again.");
    return { ...shop, sample: null };
  });
  const key = hash(
    JSON.stringify([
      "service-v3",
      s.query.service.toLowerCase(),
      s.query.town.toLowerCase(),
      ids[0],
      ids.slice(1).sort(),
    ]),
  );
  if (await get(key)) return key;
  if (await get(key + ":submitted"))
    throw new Notice(
      "We couldn’t confirm this report. Please wait an hour before retrying or view the example.",
    );
  if (!(await set(key + ":lock", 1, 90, true)))
    throw new Notice("This comparison is already being prepared.");
  const chosen = rows.filter((x) => x.total !== 0);
  const job: Job = {
    rows,
    ids: rows.map(() => null),
    query: { ...s.query, name: rows[0].name },
    asOf: new Date().toISOString(),
  };
  if (chosen.length) {
    await reserve(visitorId, 3000 * chosen.length, true);
    // A timeout may occur after the provider accepted the batch. Keep a
    // reservation through the full cache window to prevent a second charge.
    if (!(await set(key + ":submitted", 1, 3600, true)))
      throw new Notice(
        "We couldn’t confirm that report. Please wait an hour before retrying. You can still view the example.",
      );
    const tasks = await request(
      reviews + "task_post",
      chosen.map((x) => ({
        cid: x.id,
        location_code: 2840,
        language_code: "en",
        depth: 20,
        priority: 2,
        sort_by: "newest",
      })),
    );
    if (!tasks.some((task) => task.status_code === 20100 && task.id))
      throw new Notice(
        "We couldn’t get the reviews. Try the example report while live comparisons are unavailable.",
      );
    tasks.forEach((task, i) => {
      if (task.status_code === 20100 && chosen[i]) job.ids[ids.indexOf(chosen[i].id)] = task.id;
    });
  }
  await set(key, job);
  return key;
}
// The cache transition and the daily total are one operation. No separate
// identifiers or search details enter the counter. Only count complete reports.
const finishScript = `
if redis.call('GET',KEYS[1]) ~= ARGV[1] then return 0 end
if ARGV[3] == '1' then
 redis.call('INCR',KEYS[2])
 redis.call('EXPIRE',KEYS[2],7776000)
end
redis.call('SET',KEYS[1],ARGV[2],'EX',3600)
return 1`;
export async function readReport(key: string) {
  const job = await get<Job>(key);
  if (!job) throw new Notice("This comparison has expired. Please start a new search.");
  if (job.ids.some(Boolean) && (await set(key + ":poll", 1, 5, true))) {
    const before = JSON.stringify(job);
    await Promise.all(
      job.ids.map(async (id, i) => {
        if (!id) return;
        try {
          const [task] = await request(reviews + "task_get/" + encodeURIComponent(id));
          if ([40601, 40602, 40603].includes(task.status_code)) return;
          const data = task.result?.[0],
            row = job.rows[i];
          if (task.status_code === 20000 && data?.cid === row.id && data.items?.length) {
            row.sample = summarize(
              data.items,
              data.reviews_count ?? row.total,
              job.query.service,
              Date.now(),
            );
          }
          job.ids[i] = null;
        } catch {
          /* Keep pending tasks for the next read. Never re-submit. */
        }
      }),
    );
    const after = JSON.stringify(job);
    if (preview) await set(key, job);
    else if (before !== after) {
      const complete = !job.ids.some(Boolean) && job.rows.every((row) => row.sample || row.total === 0);
      await redis(
        "EVAL",
        finishScript,
        2,
        prefix + key,
        prefix + "completed:" + new Date().toISOString().slice(0, 10),
        before,
        after,
        complete ? 1 : 0,
      );
    }
  }
  return { rows: job.rows, query: job.query, asOf: job.asOf, pending: job.ids.filter(Boolean).length };
}
