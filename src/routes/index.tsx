import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import logo from "@/assets/stacks-logo.png.asset.json";
import rust from "@/assets/beanie-rust-vintage.webp.asset.json";
import lamp from "@/assets/orange-lamp.png.asset.json";
import blue from "@/assets/beanie-blue-logo.webp.asset.json";
import cap from "@/assets/ramblin-cap.webp.asset.json";
import bird from "@/assets/beanie-burgundy-bird.webp.asset.json";
import samba from "@/assets/samba-shoe.webp.asset.json";
import green from "@/assets/beanie-green-stripe.webp.asset.json";
import coffee from "@/assets/coffee-machine.webp.asset.json";
import lilac from "@/assets/beanie-lilac-mountain.webp.asset.json";
import coral from "@/assets/beanie-coral-wave.webp.asset.json";
import avatar from "@/assets/alvin-yakatori-avatar.webp.asset.json";

const WAITLIST = "https://stacks.spot/waitlist";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stacks — Save what catches your eye" },
      { name: "description", content: "Save products and ideas from shopping sites, social apps, photos or barcodes, then make a shareable wishlist." },
      { property: "og:title", content: "Stacks — Save what catches your eye" },
      { property: "og:description", content: "Save products from anywhere into stacks and share your wishlist." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const spring = { type: "spring" as const, stiffness: 400, damping: 18 };

function Cta({ children, big }: { children: React.ReactNode; big?: boolean }) {
  return (
    <motion.a
      href={WAITLIST}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.92 }}
      transition={spring}
      className={`gradient-ring inline-block rounded-full p-[3px] ${big ? "text-lg" : "text-sm"}`}
    >
      <span className={`flex items-center gap-2 rounded-full bg-background font-semibold text-foreground ${big ? "px-8 py-4" : "px-4 py-2"}`}>
        {children}
      </span>
    </motion.a>
  );
}

function Nav() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...spring, delay: 0.1 }}
      className="fixed inset-x-0 top-4 z-50 mx-auto flex w-[min(92%,640px)] items-center justify-between rounded-2xl bg-muted/90 px-4 py-2.5 backdrop-blur-md"
    >
      <a href="/" className="flex items-center gap-2">
        <img src={logo.url} alt="" className="h-8 w-auto" />
        <span className="font-display text-3xl uppercase leading-none tracking-tight">Stacks</span>
      </a>
      <Cta>Claim your username ↗</Cta>
    </motion.header>
  );
}

function Sticker({ src, className, rotate, delay }: { src: string; className: string; rotate: number; delay: number }) {
  return (
    <motion.img
      src={src}
      alt=""
      drag
      dragSnapToOrigin
      initial={{ y: -300, opacity: 0, rotate: rotate * 3 }}
      animate={{ y: 0, opacity: 1, rotate }}
      transition={{ type: "spring", stiffness: 180, damping: 12, delay }}
      whileHover={{ scale: 1.12, rotate: rotate + 8 }}
      whileTap={{ scale: 0.9, cursor: "grabbing" }}
      className={`absolute z-20 cursor-grab drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)] ${className}`}
    />
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const words = ["SAVE WHAT", "CATCHES", "YOUR EYE."];
  return (
    <section ref={ref} className="relative overflow-hidden px-4 pt-32 pb-10 text-center">
      <div className="relative mx-auto max-w-6xl">
        <Sticker src={rust.url} rotate={-12} delay={0.6} className="left-[2%] top-[4%] w-24 md:w-40" />
        <Sticker src={samba.url} rotate={10} delay={0.75} className="right-[0%] top-[38%] w-32 md:w-60" />
        <Sticker src={lamp.url} rotate={6} delay={0.9} className="left-[4%] bottom-[2%] w-20 md:w-32" />
        <Sticker src={cap.url} rotate={-8} delay={1.05} className="right-[6%] -top-[2%] w-24 md:w-44" />
        <h1 className="font-display text-[17vw] uppercase leading-[0.86] tracking-tight md:text-[10.5rem]">
          {words.map((w, i) => (
            <motion.span
              key={w}
              className="block"
              initial={{ y: 120, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.15 + i * 0.12 }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mx-auto mt-8 max-w-lg text-lg text-muted-foreground"
      >
        Save products and ideas from shopping sites, social apps, photos, or barcodes — then make a shareable wishlist or keep them for inspiration.
      </motion.p>
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 0.8 }} className="mt-8">
        <Cta big>Claim your username ↗</Cta>
      </motion.div>
      <motion.div style={{ y: phoneY }} className="mt-16">
        <Phone />
      </motion.div>
    </section>
  );
}

function Phone() {
  const items = [rust, green, blue, bird, lilac, coral];
  return (
    <motion.div
      initial={{ y: 200, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.9 }}
      className="relative mx-auto w-[320px] rounded-[3rem] border-[10px] border-foreground bg-card p-5 text-left shadow-[0_40px_120px_-20px_var(--pop-pink)]"
    >
      <div className="mx-auto mb-4 h-7 w-28 rounded-full bg-foreground" />
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>9:41</span>
        <span className="rounded-full bg-pop-lime px-2 py-0.5 text-xs">6 saved</span>
      </div>
      <p className="mt-4 text-2xl font-bold">‹ Beanies</p>
      <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
        <img src={avatar.url} alt="" className="h-6 w-6 rounded-full" /> Aliva Yakatori · Sep 23
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {items.map((it, i) => (
          <motion.div
            key={it.url}
            whileHover={{ scale: 1.08, rotate: i % 2 ? 3 : -3 }}
            whileTap={{ scale: 0.9 }}
            className="flex aspect-square items-center justify-center rounded-2xl bg-muted p-2"
          >
            <img src={it.url} alt="Beanie" className="max-h-full" loading="lazy" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

const BOARD = [
  { src: rust.url, name: "Rust Beanie", x: "6%", y: "8%", w: "w-28 md:w-36" },
  { src: lamp.url, name: "Orange Lamp", x: "30%", y: "4%", w: "w-24 md:w-32" },
  { src: cap.url, name: "Ramblin Cap", x: "58%", y: "6%", w: "w-36 md:w-48" },
  { src: coffee.url, name: "Coffee Machine", x: "80%", y: "12%", w: "w-24 md:w-32" },
  { src: bird.url, name: "Bird Beanie", x: "14%", y: "50%", w: "w-28 md:w-36" },
  { src: samba.url, name: "Samba", x: "40%", y: "44%", w: "w-40 md:w-56" },
  { src: green.url, name: "Stripe Beanie", x: "72%", y: "52%", w: "w-28 md:w-36" },
  { src: blue.url, name: "Logo Beanie", x: "46%", y: "76%", w: "w-24 md:w-28" },
  { src: coral.url, name: "Wave Beanie", x: "84%", y: "74%", w: "w-24 md:w-28" },
];

function Board() {
  const [stack, setStack] = useState<string[]>([]);
  const toggle = (n: string) => setStack((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="relative h-[680px] rounded-[2.5rem] bg-card">
          {BOARD.map((b, i) => {
            const on = stack.includes(b.name);
            return (
              <motion.button
                key={b.name}
                drag
                dragMomentum={false}
                onTap={() => toggle(b.name)}
                aria-label={`Save ${b.name}`}
                aria-pressed={on}
                initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: i * 0.06 }}
                whileHover={{ scale: 1.1, rotate: i % 2 ? 6 : -6 }}
                whileTap={{ scale: 0.88 }}
                style={{ left: b.x, top: b.y }}
                className="absolute cursor-grab"
              >
                <motion.img
                  src={b.src}
                  alt=""
                  draggable={false}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: "easeInOut" }}
                  className={`${b.w} drop-shadow-[0_8px_10px_rgba(0,0,0,0.15)]`}
                />
                <span className={`absolute -left-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition-colors ${on ? "border-foreground bg-pop-pink text-primary-foreground" : "border-foreground bg-card"}`}>
                  {on ? "✓" : i + 1}
                </span>
              </motion.button>
            );
          })}
          <div className="absolute bottom-6 left-6 max-w-xs text-left">
            <p className="font-serif text-4xl italic underline decoration-1 underline-offset-4">Make a stack!</p>
            <p className="mt-2 text-sm">
              <span className="rounded-full border border-foreground px-2">Click</span> the things that catch your eye. Drag them around too.
            </p>
          </div>
          <AnimatePresence>
            {stack.length > 0 && (
              <motion.div
                initial={{ y: 40, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={spring}
                className="absolute bottom-6 right-6 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                <motion.span key={stack.length} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="inline-block">
                  {stack.length}
                </motion.span>{" "}
                in your stack ↗
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">Click around to see how Stacks works ↗</p>
      </div>
    </section>
  );
}

const STEPS = [
  { t: "Save", d: "Grab products from any shop, social app, photo or barcode.", img: samba.url, c: "bg-pop-yellow" },
  { t: "Stack", d: "Sort what you find into boards that look like you.", img: green.url, c: "bg-pop-lime" },
  { t: "Share", d: "Send a wishlist link or keep it all for inspiration.", img: lamp.url, c: "bg-pop-pink" },
];

function How() {
  return (
    <section className="px-4 py-24">
      <h2 className="text-center font-display text-6xl uppercase leading-none md:text-8xl">How Stacks works</h2>
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.t}
            initial={{ y: 80, opacity: 0, rotate: i - 1 }}
            whileInView={{ y: 0, opacity: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 100, damping: 14, delay: i * 0.1 }}
            whileHover={{ y: -10, rotate: i % 2 ? 1.5 : -1.5 }}
            className={`overflow-hidden rounded-[2rem] ${s.c} p-8`}
          >
            <img src={s.img} alt="" loading="lazy" className="mx-auto h-48 object-contain drop-shadow-xl" />
            <h3 className="mt-6 font-display text-5xl uppercase">{s.t}</h3>
            <p className="mt-2 text-base font-medium">{s.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Together() {
  const all = [rust, lamp, blue, cap, bird, samba, green, coffee, lilac, coral];
  return (
    <section className="overflow-hidden py-24">
      <motion.h2
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
        className="px-4 text-center font-display text-[14vw] uppercase leading-[0.88] md:text-[9rem]"
      >
        Everything you find, together.
      </motion.h2>
      <div className="mt-14 flex w-max animate-marquee gap-12">
        {[...all, ...all].map((a, i) => (
          <img key={i} src={a.url} alt="" loading="lazy" className="h-32 w-auto object-contain md:h-40" />
        ))}
      </div>
      <div className="mt-16 text-center">
        <Cta big>Claim your username ↗</Cta>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground">
      <Nav />
      <Hero />
      <Board />
      <How />
      <Together />
      <footer className="flex flex-col items-center gap-3 border-t border-border px-4 py-10 text-sm text-muted-foreground md:flex-row md:justify-between">
        <span className="font-display text-2xl uppercase text-foreground">Stacks</span>
        <span>© {new Date().getFullYear()} Stacks. Save what catches your eye.</span>
      </footer>
    </main>
  );
}
