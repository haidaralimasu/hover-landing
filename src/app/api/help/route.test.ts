import { beforeEach, describe, expect, it, vi } from "vitest";

// help-spam SPEC H1-H8 (founder 2026-12-12).
const send = vi.fn<(msg: Record<string, string>) => Promise<{ error: null }>>(async () => ({ error: null }));
vi.mock("resend", () => ({ Resend: class { emails = { send }; } }));
const bot = { isBot: false };
vi.mock("botid/server", () => ({ checkBotId: vi.fn(async () => bot) }));

process.env.RESEND_API_KEY = "test";
const { POST } = await import("./route");
const { resetHelpLimits } = await import("@/lib/help-limits");

let ip = 0;
function req(body: Record<string, unknown>, headers: Record<string, string> = {}) {
  return new Request("https://www.hover.money/api/help", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host: "www.hover.money",
      origin: "https://www.hover.money",
      "x-forwarded-for": `10.0.0.${++ip}`,
      ...headers,
    },
    body: JSON.stringify(body),
  });
}
const good = { name: "Ada Obi", email: "ada@example.com", message: "My transfer is stuck.", elapsed: 9000 };

beforeEach(() => {
  vi.stubEnv("NODE_ENV", "production"); // the live rules (http only allowed in local dev)
  send.mockClear();
  bot.isBot = false;
  resetHelpLimits();
});

describe("POST /api/help", () => {
  it("H8: a real message reaches the team and gets a confirmation", async () => {
    const res = await POST(req(good));
    expect(res.status).toBe(201);
    expect(send).toHaveBeenCalledTimes(2);
    expect(send.mock.calls[0][0]).toMatchObject({ to: "tech@hover.money", replyTo: "ada@example.com" });
  });

  it("H7: the confirmation never repeats anything the sender typed", async () => {
    await POST(req({ ...good, name: "Ada Obi" }));
    const confirmation = send.mock.calls[1][0];
    expect(confirmation.to).toBe("ada@example.com");
    for (const part of [confirmation.subject, confirmation.html, confirmation.text]) {
      expect(part).not.toContain("Ada");
      expect(part).not.toContain("transfer is stuck");
    }
  });

  it.each([
    ["another site", { origin: "https://evil.example" }],
    ["no origin (a script)", { origin: "" }],
    ["a look-alike host", { origin: "https://www.hover.money.evil.example" }],
    ["plain http", { origin: "http://www.hover.money" }],
  ])("H1: a post from %s is refused and sends nothing", async (_why, headers) => {
    const res = await POST(req(good, headers));
    expect(res.status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("H2: a bot (BotID) is refused and sends nothing", async () => {
    bot.isBot = true;
    const res = await POST(req(good));
    expect(res.status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("H3: a filled trap field looks like success but sends nothing", async () => {
    const res = await POST(req({ ...good, company: "Spam LLC" }));
    expect(res.status).toBe(201);
    expect(send).not.toHaveBeenCalled();
  });

  it.each([[0], [1500], [undefined]])("H4: a form sent %s ms after opening looks like success but sends nothing", async (elapsed) => {
    const res = await POST(req({ ...good, elapsed }));
    expect(res.status).toBe(201);
    expect(send).not.toHaveBeenCalled();
  });

  it("H5: more than 3 messages from one address in 10 minutes are refused", async () => {
    const same = { "x-forwarded-for": "203.0.113.7" };
    for (let i = 0; i < 3; i++) expect((await POST(req({ ...good, email: `u${i}@example.com` }, same))).status).toBe(201);
    const res = await POST(req({ ...good, email: "u9@example.com" }, same));
    expect(res.status).toBe(429);
    expect(send).toHaveBeenCalledTimes(6); // only the first three
  });

  it("H5: more than 3 messages for one email in a day are refused, from any address", async () => {
    for (let i = 0; i < 3; i++) expect((await POST(req(good))).status).toBe(201);
    expect((await POST(req({ ...good, email: "ADA@example.com" }))).status).toBe(429);
  });

  it.each(["Click http://spam.example", "visit www.spam.example", "<b>Ada</b>"])(
    "H6: a name with a link or markup (%s) is refused",
    async (name) => {
      const res = await POST(req({ ...good, name }));
      expect(res.status).toBe(422);
      expect(send).not.toHaveBeenCalled();
    },
  );

  it("H6: real names with dots and initials are accepted", async () => {
    for (const name of ["J.Com", "Dr. A. N. Other", "Mary-Jane O'Neil"]) {
      expect((await POST(req({ ...good, name, email: `${name.length}@example.com` }))).status).toBe(201);
    }
  });

  it("H6: a message with more than 2 links is refused; 2 are fine", async () => {
    const two = "See https://a.example and https://b.example";
    expect((await POST(req({ ...good, message: two }))).status).toBe(201);
    const res = await POST(req({ ...good, email: "b@example.com", message: `${two} and https://c.example` }));
    expect(res.status).toBe(422);
  });

  it("keeps the existing validation", async () => {
    expect((await POST(req({ ...good, email: "nope" }))).status).toBe(422);
    expect((await POST(req({ ...good, message: "" }))).status).toBe(422);
  });
});
