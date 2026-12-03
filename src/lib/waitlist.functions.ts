import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const BASE = "https://stacks.spot/api/waitlist";
const username = z.string().trim().toLowerCase().regex(/^[a-z0-9_]{3,30}$/);

export const checkUsername = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ username }).parse(d))
  .handler(async ({ data }) => {
    try {
      const r = await fetch(`${BASE}/availability?username=${encodeURIComponent(data.username)}`);
      const j = (await r.json()) as { available?: boolean; error?: string };
      if (!r.ok) return { ok: false as const, error: j.error ?? "Could not check right now." };
      return { ok: true as const, available: !!j.available };
    } catch {
      return { ok: false as const, error: "Could not check right now." };
    }
  });

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ username, email: z.string().trim().email().max(254), company: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    try {
      const r = await fetch(BASE, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = (await r.json()) as { status?: string; error?: string };
      return { status: j.status ?? "error", error: j.error ?? (r.ok ? "" : "Could not save your spot right now.") };
    } catch {
      return { status: "error", error: "Could not save your spot right now." };
    }
  });
