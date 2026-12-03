import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "framer-motion";
import logo from "@/assets/stacks-logo.png.asset.json";
import { Link } from "@tanstack/react-router";
import { cut, cutList, shuffle, STACKS } from "@/lib/stacks";
import { SiteFooter, AppStoreCta } from "@/components/SiteFooter";
import { useIsMobile } from "@/hooks/use-mobile";

const MotionLink = motion.create(Link);

function useShuffled(n: number, seed: string[]) {
  const [list, setList] = useState(seed.slice(0, n));
  useEffect(() => setList(shuffle(cutList).slice(0, n)), [n]);
  return list;
}
import { StackScreen } from "@/components/StackScreen";
import { CursorTrail } from "@/components/CursorTrail";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stacks — Save what catches your eye" },
      { name: "description", content: "Save things from anywhere and make them into a shareable wishlist, or just keep them for inspo." },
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
    <MotionLink
      to="/waitlist"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.92 }}
      transition={spring}
      className={`gradient-ring inline-block rounded-full p-[3px] ${big ? "text-lg" : "text-sm"}`}
    >
      <span className={`flex items-center gap-2 whitespace-nowrap rounded-full bg-background font-semibold text-foreground ${big ? "px-8 py-4" : "px-3 py-2 text-xs sm:px-4 sm:text-sm"}`}>
        {children}
      </span>
    </MotionLink>
  );
}

function Nav() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...spring, delay: 0.1 }}
      className="fixed inset-x-0 top-4 z-50 mx-auto flex w-[min(94%,640px)] items-center justify-between rounded-2xl bg-muted/90 px-3 py-2.5 backdrop-blur-md sm:px-4"
    >
      <a href="/" className="flex items-center gap-2">
        <img src={logo.url} alt="" className="h-7 w-auto sm:h-8" />
        <span className="font-display text-xl font-black leading-none tracking-tighter sm:text-2xl">Stacks</span>
      </a>
      <div className="flex items-center gap-2 sm:gap-3">
        <Link to="/explore" className="text-xs font-semibold hover:underline sm:text-sm">Explore</Link>
        <Cta>Claim your username ↗</Cta>
      </div>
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
  const st = useShuffled(4, [cut["diet-coke"], cut["skateboard"], cut["disco-ball"], cut["lost-patch"]]);
  const words = ["SAVE WHAT", "CATCHES", "YOUR EYE."];
  return (
    <CursorTrail>
      <section className="relative overflow-hidden px-4 pt-28 pb-0 text-center md:pt-32 md:pb-16">
        <div className="relative mx-auto max-w-6xl">
          <Sticker key={st[0]} src={st[0]!} rotate={-12} delay={0.6} className="left-[-2%] top-[2%] w-12 md:left-[2%] md:top-[4%] md:w-32" />
          <Sticker key={st[1]} src={st[1]!} rotate={10} delay={0.75} className="right-[-3%] top-[48%] w-16 md:right-[0%] md:top-[42%] md:w-48" />
          <Sticker key={st[2]} src={st[2]!} rotate={6} delay={0.9} className="left-[0%] bottom-[-14%] w-12 md:left-[4%] md:bottom-[2%] md:w-32" />
          <Sticker key={st[3]} src={st[3]!} rotate={-8} delay={1.05} className="right-[1%] -top-[8%] w-14 md:right-[6%] md:-top-[2%] md:w-48" />
          <h1 className="relative z-30 font-display text-[15vw] font-black uppercase leading-[0.86] tracking-tighter md:text-[9.5rem]">
            {words.map((w, i) => (
              <motion.span key={w} className="block" initial={{ y: 120, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.15 + i * 0.12 }}>{w}</motion.span>
            ))}
          </h1>
        </div>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mx-auto mt-8 hidden max-w-lg text-lg text-muted-foreground md:block">
          Save things from anywhere and make them into a shareable wishlist, or just keep them for inspo.
        </motion.p>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 0.8 }} className="mt-8 hidden md:block">
          <Cta big>Claim your username ↗</Cta>
        </motion.div>
        <p className="mt-6 hidden text-xs text-muted-foreground md:block">Move your mouse around ✦</p>
      </section>
    </CursorTrail>
  );
}

const START = [[-260, -220, -30], [260, -260, 25], [-320, 40, 40], [300, 80, -35], [-240, 300, 20], [260, 320, -20]];

function useFly(p: MotionValue<number>, i: number) {
  const [sx, sy, sr] = START[i % START.length] ?? [0, 0, 0];
  const a = 0.08 + i * 0.09, b = a + 0.22;
  return {
    x: useTransform(p, [a, b], [sx, 0], { clamp: true }),
    y: useTransform(p, [a, b], [sy, 0], { clamp: true }),
    rotate: useTransform(p, [a, b], [sr, 0], { clamp: true }),
    opacity: useTransform(p, [a, a + 0.05], [0, 1], { clamp: true }),
  };
}

function PhoneSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({ target: ref, offset: isMobile ? ["start end", "end end"] : ["start start", "end end"] });
  const stack = STACKS[0]!;
  const flies = [useFly(scrollYProgress, 0), useFly(scrollYProgress, 1), useFly(scrollYProgress, 2), useFly(scrollYProgress, 3), useFly(scrollYProgress, 4), useFly(scrollYProgress, 5)];
  const hint = useTransform(scrollYProgress, [0.75, 0.85], [0, 1]);
  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center gap-0 px-4 md:gap-6">
        <h2 className="hidden text-center font-display text-4xl font-black tracking-tighter md:block md:text-6xl">Your stack, filling up.</h2>
        <div className="relative h-[600px] w-[310px] rounded-[3rem] border-[10px] border-foreground bg-card pt-3 shadow-[0_40px_120px_-20px_var(--pop-electric)]">
          <div className="mx-auto mb-3 h-6 w-24 rounded-full bg-foreground" />
          <div className="h-[calc(100%-2.25rem)] overflow-hidden rounded-b-[2.3rem]">
            <StackScreen stack={stack} itemStyle={(i) => flies[i] ?? {}} />
          </div>
        </div>
        <motion.p style={{ opacity: hint }} className="hidden text-sm text-muted-foreground md:block">Tap a beanie to open it ↗</motion.p>
      </div>
    </section>
  );
}

const BOARD = [
  { src: cut["sprite"], name: "Sprite Can", x: "4%", y: "6%", w: "w-24 md:w-32" },
  { src: cut["museum-sticker"], name: "Museum Sticker", x: "24%", y: "4%", w: "w-32 md:w-44" },
  { src: cut["cap-ny"], name: "Yankees Cap", x: "52%", y: "6%", w: "w-28 md:w-36" },
  { src: cut["guitar"], name: "Guitar", x: "84%", y: "4%", w: "w-16 md:w-24" },
  { src: cut["beetle"], name: "Beetle", x: "14%", y: "46%", w: "w-20 md:w-28" },
  { src: cut["converse"], name: "Chuck Taylors", x: "36%", y: "38%", w: "w-32 md:w-44" },
  { src: cut["perfume"], name: "Tom Ford Oud", x: "64%", y: "44%", w: "w-20 md:w-28" },
  { src: cut["lemon"], name: "Sticker Lemon", x: "50%", y: "74%", w: "w-20 md:w-24" },
  { src: cut["one-way"], name: "One Way Sign", x: "74%", y: "76%", w: "w-32 md:w-40" },
];

function Board() {
  const imgs = useShuffled(BOARD.length, BOARD.map((b) => b.src));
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
                  src={imgs[i] ?? b.src}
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
  { t: "Save", d: "Grab products from any shop, social app, photo or barcode.", imgs: [cut["converse"], cut["sneakers"]] },
  { t: "Stack", d: "Sort what you find into boards that look like you.", imgs: [cut["cap-ny"], cut["perfume"], cut["football"]] },
  { t: "Share", d: "Send a wishlist link or keep it all for inspiration.", imgs: [cut["diet-coke"], cut["coke-cap"]] },
];

function How() {
  return (
    <section className="liquid-stage px-4 py-24">
      <h2 className="text-center font-display text-6xl font-black uppercase tracking-tighter leading-none md:text-8xl">How Stacks works</h2>
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.t}
            initial={{ y: 80, opacity: 0, rotate: i - 1 }}
            whileInView={{ y: 0, opacity: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 100, damping: 14, delay: i * 0.1 }}
            whileHover={{ y: -10, rotate: i % 2 ? 1.5 : -1.5 }}
            className="liquid-glass overflow-hidden rounded-[2rem] p-8"
          >
            <div className="relative flex h-48 items-center justify-center">
              {s.imgs.map((im, k) => (
                <img key={im} src={im} alt="" loading="lazy" style={{ transform: `translateX(${(k - (s.imgs.length - 1) / 2) * 60}px) rotate(${(k % 2 ? 8 : -8)}deg)`, zIndex: k }} className="absolute h-40 w-auto object-contain drop-shadow-xl" />
              ))}
            </div>
            <h3 className="mt-6 font-display text-5xl font-black uppercase tracking-tighter">{s.t}</h3>
            <p className="mt-2 text-base font-medium">{s.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Together() {
  const all = useShuffled(cutList.length, cutList);
  return (
    <section className="overflow-hidden py-24">
      <motion.h2
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
        className="px-4 text-center font-display text-[13vw] font-black uppercase tracking-tighter leading-[0.88] md:text-[9rem]"
      >
        Everything you find, together.
      </motion.h2>
      <div className="mt-14 flex w-max animate-marquee gap-12">
        {[...all, ...all].map((a, i) => (
          <img key={i} src={a} alt="" loading="lazy" className="h-32 w-auto object-contain md:h-40" />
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
      <PhoneSection />
      <Board />
      <How />
      <Together />
      <AppStoreCta />
      <SiteFooter />
    </main>
  );
}
