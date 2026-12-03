import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { checkUsername, joinWaitlist } from "@/lib/waitlist.functions";
import { cut } from "@/lib/stacks";
import { CursorTrail } from "@/components/CursorTrail";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/waitlist")({
  head: () => ({ meta: [{ title: "Claim your username · Stacks" }, { name: "description", content: "Choose your Stacks username and save your spot on the waitlist." }] }),
  component: Waitlist,
});

const MSG: Record<string, string> = {
  username_taken: "That username was just taken. Please choose another.",
  already_taken: "That username or email is already on the waitlist.",
  invalid_username: "Use 3–30 letters, numbers, or underscores.",
  invalid_email: "Enter a valid email address.",
};

function Waitlist() {
  const check = useServerFn(checkUsername);
  const join = useServerFn(joinWaitlist);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [checked, setChecked] = useState("");
  const [status, setStatus] = useState<{ t: string; err?: boolean }>({ t: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function doCheck() {
    const u = name.trim().toLowerCase();
    if (!/^[a-z0-9_]{3,30}$/.test(u)) return setStatus({ t: "Use 3–30 letters, numbers, or underscores.", err: true });
    setBusy(true); setStatus({ t: "Checking…" });
    const r = await check({ data: { username: u } }).catch(() => ({ ok: false as const, error: "Could not check right now." }));
    setBusy(false);
    if (!r.ok) return setStatus({ t: r.error, err: true });
    if (!r.available) return setStatus({ t: "That username isn't available. Try another.", err: true });
    setChecked(u); setName(u); setStatus({ t: `@${u} is available. Add your email to save it.` });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!checked) return doCheck();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setStatus({ t: "Enter a valid email address.", err: true });
    setBusy(true); setStatus({ t: "Saving your spot…" });
    const r = await join({ data: { username: checked, email: email.trim(), company } }).catch(() => ({ status: "error", error: "Could not save your spot right now." }));
    setBusy(false);
    if (r.status === "joined") return setDone(true);
    setStatus({ t: MSG[r.status] ?? (r.error || "Could not save your spot right now."), err: true });
    if (r.status === "username_taken") setChecked("");
  }

  const stickers = [cut["star-keychain"], cut["pink-cybershot"], cut["converse"], cut["disco-ball"]];
  return (
    <main className="min-h-screen bg-background font-sans text-foreground">
      <CursorTrail>
        <header className="mx-auto flex max-w-5xl items-center justify-between px-5 pt-8">
          <Link to="/" className="font-display text-2xl font-black tracking-tighter">Stacks</Link>
          <Link to="/explore" className="text-sm font-semibold hover:underline">Explore</Link>
        </header>
        <section className="relative mx-auto max-w-5xl px-5 pb-24 pt-16 text-center">
          {stickers.map((s, i) => (
            <motion.img key={s} src={s} alt="" drag dragSnapToOrigin initial={{ y: -200, opacity: 0 }} animate={{ y: 0, opacity: 1, rotate: [-12, 10, -6, 14][i] ?? 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.3 + i * 0.1 }}
              className={`absolute hidden w-28 cursor-grab drop-shadow-xl md:block ${["left-0 top-10", "right-0 top-16", "left-6 bottom-24", "right-8 bottom-16"][i]}`} />
          ))}
          <p className="text-xs font-semibold tracking-widest text-muted-foreground">STACKS FOR IPHONE</p>
          <h1 className="mt-3 font-display text-6xl font-black uppercase leading-[0.88] tracking-tighter md:text-8xl">Claim your<br />username.</h1>
          <p className="mx-auto mt-5 max-w-md text-muted-foreground">Choose your name, then add your email to save your spot on the waitlist.</p>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mx-auto mt-10 max-w-md rounded-[2rem] bg-pop-lime p-8">
                <h2 className="text-3xl font-black tracking-tighter">You're on the list.</h2>
                <p className="mt-2">@{checked} is reserved for the email you entered. We'll contact you about launch.</p>
                <Link to="/explore" className="mt-5 inline-block rounded-full bg-foreground px-5 py-3 text-sm font-bold text-background">Explore a Stack ↗</Link>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate className="mx-auto mt-10 max-w-md space-y-3 rounded-[2rem] bg-card p-6 text-left shadow-[0_30px_80px_-30px_var(--pop-electric)]">
                <label htmlFor="wl-user" className="text-sm font-semibold">Your username</label>
                <div className="flex items-center rounded-2xl bg-muted px-4">
                  <span className="text-lg font-bold text-muted-foreground">@</span>
                  <input id="wl-user" value={name} onChange={(e) => { setName(e.target.value); setChecked(""); setStatus({ t: "" }); }}
                    onKeyDown={(e) => { if (e.key === "Enter" && !checked) { e.preventDefault(); void doCheck(); } }}
                    autoCapitalize="none" spellCheck={false} maxLength={30} placeholder="yourname" className="w-full bg-transparent px-1 py-3 text-lg font-semibold outline-hidden" />
                </div>
                <p className="text-xs text-muted-foreground">3–30 letters, numbers, or underscores.</p>
                {checked ? (
                  <>
                    <label htmlFor="wl-email" className="text-sm font-semibold">Email address</label>
                    <input id="wl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} placeholder="you@example.com" autoFocus className="w-full rounded-2xl bg-muted px-4 py-3 text-lg outline-hidden" />
                    <input value={company} onChange={(e) => setCompany(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                    <motion.button whileTap={{ scale: 0.95 }} disabled={busy} type="submit" className="w-full rounded-full bg-foreground py-3 font-bold text-background disabled:opacity-60">Save my spot ↗</motion.button>
                  </>
                ) : (
                  <motion.button whileTap={{ scale: 0.95 }} disabled={busy} type="button" onClick={() => void doCheck()} className="w-full rounded-full bg-foreground py-3 font-bold text-background disabled:opacity-60">Check username ↗</motion.button>
                )}
                <p role="status" aria-live="polite" className={`min-h-5 text-sm ${status.err ? "text-destructive" : "text-muted-foreground"}`}>{status.t}</p>
                <p className="text-xs text-muted-foreground">We'll use your email for the waitlist and launch updates, not unrelated marketing. Email ownership may be checked before your username is connected to an app account. <Link to="/privacy" className="underline">Privacy</Link></p>
              </motion.form>
            )}
          </AnimatePresence>
        </section>
      </CursorTrail>
      <SiteFooter />
    </main>
  );
}
