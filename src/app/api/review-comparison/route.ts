import { mode, Limited, visitor, linkLookup, throttle, Notice, search, start, readReport } from "./provider";

export const maxDuration = 100;
const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
export function GET() {
  return reply({ mode });
}
export async function POST(req: Request) {
  if (mode === "example") return reply({ error: "Live checks are offline. Try the example report." }, 503);
  try {
    const origin = req.headers.get("origin");
    if (
      !origin ||
      new URL(req.url).host !== new URL(origin).host ||
      !req.headers.get("content-type")?.startsWith("application/json") ||
      (mode === "trial" && !["localhost", "127.0.0.1"].includes(new URL(origin).hostname))
    )
      return reply({}, 403);
    if (Number(req.headers.get("content-length")) > 1200) return reply({}, 413);
    const text = await req.text();
    if (text.length > 1200) return reply({}, 413);
    const body = JSON.parse(text);
    const visitorId = visitor(req.headers);
    await throttle(visitorId, body?.action === "search");
    if (!body) return reply({}, 400);
    if (body.action === "link") return reply({ matches: await linkLookup(body.name, body.town, visitorId) });
    if (body.action === "search") return reply(await search(body, visitorId));
    if (body.action === "start" && /^[a-f0-9-]{36}$/.test(body.token))
      return reply({ key: await start(body.token, body.ids, visitorId) });
    if (body.action === "read" && /^[a-f0-9]{64}$/.test(body.key)) return reply(await readReport(body.key));
    return reply({}, 400);
  } catch (error) {
    if (error instanceof Limited) return reply({ error: error.message }, 429);
    if (error instanceof SyntaxError) return reply({}, 400);
    if (error instanceof Notice) return reply({ error: error.message }, 400);
    return reply(
      { error: "We couldn’t reach the review service. Try again later or open the example." },
      503,
    );
  }
}
