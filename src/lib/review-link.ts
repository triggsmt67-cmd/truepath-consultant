// Accept direct Google destinations, never arbitrary redirectors or Maps share links.
export function reviewURL(raw: string) {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:" || u.port || u.username || u.password || u.hash) return "";
    if (u.hostname === "g.page" && /^\/(?:r\/)?[\w-]{3,160}\/review\/?$/.test(u.pathname))
      return u.origin + u.pathname;
    if (u.hostname === "search.google.com" && u.pathname === "/local/writereview") {
      const id = u.searchParams.get("placeid");
      if (id && /^[\w-]{10,180}$/.test(id)) return u.origin + u.pathname + "?placeid=" + id;
    }
    if (
      u.hostname === "www.google.com" &&
      /^\/maps\/place\/\/data=!4m3!3m2!1s0x[\da-f]+:0x[\da-f]+!12e1$/i.test(u.pathname)
    )
      return u.origin + u.pathname;
  } catch {}
  return "";
}
export function ratingGoal(count: number, rating: number, target: number) {
  if (
    !Number.isSafeInteger(count) ||
    count < 1 ||
    count > 10000000 ||
    rating < 1 ||
    target > 5 ||
    target <= rating ||
    ![rating, target].every((x) => Number.isInteger(x * 10))
  )
    return null;
  // A displayed rating rounded to one decimal covers several possible star totals.
  const low = Math.max(count, Math.ceil((count * (20 * rating - 1)) / 20));
  const high = Math.min(count * 5, Math.ceil((count * (20 * rating + 1)) / 20) - 1);
  if (low > high) return null;
  const needed = (sum: number) =>
    Math.max(0, Math.ceil(((target * 10 - 0.5) * count - 10 * sum) / (50.5 - target * 10)));
  return [needed(high), needed(low)];
}
