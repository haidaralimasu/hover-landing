// ponytail: in-memory per server instance (lost on cold start, not shared between instances). Enough to stop a
// single script hammering the form; upgrade = a Vercel WAF rate-limit rule or Upstash if it gets distributed.
const hits = new Map<string, number[]>();
export function overLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}
export function resetHelpLimits() {
  hits.clear();
}

