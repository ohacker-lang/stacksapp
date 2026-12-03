import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { STACKS, TRENDING, PROFILES, type Item, type Stack } from "@/lib/stacks";
import { StackScreen, Avatar } from "@/components/StackScreen";
import { SiteFooter, AppStoreCta } from "@/components/SiteFooter";

export const Route = createFileRoute("/explore")({
  head: () => ({ meta: [{ title: "Explore stacks — Stacks" }, { name: "description", content: "Browse trending items and stacks made with Stacks." }] }),
  component: Explore,
});

type View = { stack: Stack; item: Item | null; key: number } | null;

function Feed({ open }: { open: (s: Stack, i?: Item) => void }) {
  return (
    <div className="h-full overflow-y-auto px-4 pb-8 text-left">
      <div className="flex items-center justify-between">
        <p className="text-xl font-black tracking-tighter">Explore</p>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">🔔 3</span>
      </div>
      <div className="-mx-4 mt-3 flex gap-3 overflow-x-auto px-4 pb-1">
        {STACKS.slice(0, 6).map((s) => (
          <button key={s.slug} onClick={() => open(s)} className="flex w-16 shrink-0 flex-col items-center gap-1">
            <span className="rounded-full p-[2px] gradient-ring"><span className="block rounded-full bg-card p-[2px]"><Avatar p={s.owner} className="h-12 w-12 text-base" /></span></span>
            <span className="w-full truncate text-[10px]">{s.owner.handle}</span>
          </button>
        ))}
      </div>
      {STACKS.map((s) => (
        <button key={s.slug} onClick={() => open(s)} className="mt-4 block w-full rounded-3xl bg-muted p-3 text-left">
          <span className="flex items-center gap-2 text-xs"><Avatar p={s.owner} className="h-6 w-6" /><b>{s.owner.name}</b><span className="text-muted-foreground">· {s.saves} saves</span></span>
          <span className="relative mt-2 block h-28">
            {s.items.slice(0, 3).map((it, k) => (
              <img key={it.img} src={it.img} alt="" style={{ left: `${k * 30}%`, transform: `rotate(${(k - 1) * 9}deg)` }} className="absolute top-1 h-24 w-auto max-w-[45%] object-contain drop-shadow-md" />
            ))}
          </span>
          <span className="block text-lg font-black tracking-tighter">{s.title}</span>
        </button>
      ))}
    </div>
  );
}

function Explore() {
  const [view, setView] = useState<View>(null);
  const open = (stack: Stack, item: Item | null = null) => setView({ stack, item, key: Date.now() });
  return (
    <main className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-4 z-50 mx-auto flex w-[min(94%,640px)] items-center justify-between rounded-2xl bg-muted/90 px-3 py-2.5 backdrop-blur-md sm:px-4">
        <Link to="/" className="font-display text-xl font-black tracking-tighter sm:text-2xl">Stacks</Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/explore" className="text-xs font-semibold underline sm:text-sm">Explore</Link>
          <Link to="/waitlist" className="whitespace-nowrap rounded-full bg-foreground px-3 py-2 text-xs font-semibold text-background sm:px-4 sm:text-sm">Claim your username ↗</Link>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-32 md:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <h1 className="font-display text-6xl font-black uppercase leading-[0.88] tracking-tighter md:text-8xl">Explore</h1>
          <p className="mt-3 max-w-md text-muted-foreground">See what people are stacking right now. Tap anything to open it on the phone.</p>

          <h2 className="mt-12 text-sm font-bold tracking-widest text-muted-foreground">PEOPLE</h2>
          <div className="mt-3 flex gap-4 overflow-x-auto pb-2">
            {Object.values(PROFILES).map((p) => {
              const s = STACKS.find((x) => x.owner.handle === p.handle)!;
              return (
                <motion.button key={p.handle} whileTap={{ scale: 0.92 }} onClick={() => open(s)} className="flex w-24 shrink-0 flex-col items-center gap-1 text-center">
                  <Avatar p={p} className="h-20 w-20 text-2xl" />
                  <span className="text-sm font-semibold leading-tight">{p.name}</span>
                  <span className="text-xs text-muted-foreground">@{p.handle}</span>
                </motion.button>
              );
            })}
          </div>

          <h2 className="mt-12 text-sm font-bold tracking-widest text-muted-foreground">TRENDING ITEMS</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TRENDING.map(({ item, stack }, n) => (
              <motion.button key={item.img} onClick={() => open(stack, item)} whileHover={{ y: -6, rotate: n % 2 ? 2 : -2 }} whileTap={{ scale: 0.93 }}
                aria-label={`Open ${item.name}`} className="rounded-3xl bg-card p-3 text-left">
                <span className="flex aspect-square items-center justify-center"><img src={item.img} alt="" loading="lazy" className="max-h-full object-contain drop-shadow-lg" /></span>
                <span className="mt-2 block truncate text-sm font-bold">{item.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{item.brand} · #{n + 1} this week</span>
              </motion.button>
            ))}
          </div>

          <h2 className="mt-12 text-sm font-bold tracking-widest text-muted-foreground">ALL STACKS</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {STACKS.map((s, n) => (
              <motion.button key={s.slug} onClick={() => open(s)} initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
                whileHover={{ y: -6, rotate: n % 2 ? 1 : -1 }} whileTap={{ scale: 0.96 }}
                className={`overflow-hidden rounded-[2rem] bg-card p-5 text-left ring-2 ${view?.stack.slug === s.slug ? "ring-foreground" : "ring-transparent"}`}>
                <span className="relative block h-36">
                  {s.items.slice(0, 4).map((it, k) => (
                    <img key={it.img} src={it.img} alt="" loading="lazy" style={{ left: `${k * 22}%`, transform: `rotate(${(k - 1.5) * 8}deg)` }} className="absolute top-2 h-28 w-auto max-w-[45%] object-contain drop-shadow-lg" />
                  ))}
                </span>
                <span className="mt-3 block text-2xl font-black tracking-tighter">{s.title}</span>
                <span className="mt-1 flex items-center gap-2 text-sm text-muted-foreground"><Avatar p={s.owner} className="h-5 w-5" />{s.owner.name} · {s.items.length} items · {s.saves} saves</span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="relative mx-auto h-[620px] w-[310px] md:sticky md:top-28">
          <div className="relative h-full rotate-[-3deg] rounded-[3rem] border-[10px] border-foreground bg-card pt-3 shadow-[0_40px_120px_-20px_var(--pop-electric)]">
            <div className="mx-auto mb-3 h-6 w-24 rounded-full bg-foreground" />
            <div className="relative h-[calc(100%-2.25rem)] overflow-hidden rounded-b-[2.3rem]">
              <Feed open={open} />
              <AnimatePresence>
                {view && (
                  <motion.div key={view.key} initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 32 }} className="absolute inset-0 bg-card">
                    <button onClick={() => setView(null)} className="ml-4 text-sm font-semibold">‹ Explore</button>
                    <div className="h-[calc(100%-1.5rem)]"><StackScreen stack={view.stack} initial={view.item} /></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <AppStoreCta />
      <SiteFooter />
    </main>
  );
}
