import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { STACKS } from "@/lib/stacks";
import { StackScreen } from "@/components/StackScreen";

export const Route = createFileRoute("/explore")({
  head: () => ({ meta: [{ title: "Explore stacks — Stacks" }, { name: "description", content: "Browse example stacks made with Stacks." }] }),
  component: Explore,
});

function Explore() {
  const [sel, setSel] = useState(STACKS[0]!.slug);
  const stack = STACKS.find((s) => s.slug === sel)!;
  return (
    <main className="min-h-screen bg-background px-4 pb-24 pt-10 font-sans text-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link to="/" className="font-display text-2xl font-black tracking-tighter">← Stacks</Link>
        <a href="https://stacks.spot/waitlist" className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background">Claim your username ↗</a>
      </div>
      <h1 className="mx-auto mt-12 max-w-6xl font-display text-6xl font-black uppercase tracking-tighter md:text-8xl">Explore</h1>
      <div className="mx-auto mt-10 grid max-w-6xl gap-10 md:grid-cols-[1fr_340px]">
        <div className="grid grid-cols-2 gap-4">
          {STACKS.map((s, i) => (
            <motion.button key={s.slug} onClick={() => setSel(s.slug)} whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} whileTap={{ scale: 0.95 }}
              className={`rounded-[2rem] bg-card p-5 text-left ring-2 ${sel === s.slug ? "ring-foreground" : "ring-transparent"}`}>
              <div className="relative h-36">
                {s.items.slice(0, 3).map((it, k) => (
                  <img key={it.img} src={it.img} alt="" style={{ left: `${k * 28}%`, transform: `rotate(${(k - 1) * 10}deg)` }} className="absolute top-2 h-28 w-auto object-contain drop-shadow-lg" />
                ))}
              </div>
              <p className="mt-3 text-2xl font-black tracking-tighter">{s.title}</p>
              <p className="text-sm text-muted-foreground">{s.items.length} items · {s.owner}</p>
            </motion.button>
          ))}
        </div>
        <div className="relative mx-auto h-[600px] w-[310px] rounded-[3rem] border-[10px] border-foreground bg-card pt-3 md:sticky md:top-8">
          <div className="mx-auto mb-3 h-6 w-24 rounded-full bg-foreground" />
          <div className="h-[calc(100%-2.25rem)] overflow-hidden rounded-b-[2.3rem]"><StackScreen key={sel} stack={stack} /></div>
        </div>
      </div>
    </main>
  );
}
