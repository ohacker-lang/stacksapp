import { AnimatePresence, motion, type MotionValue } from "framer-motion";
import { useState } from "react";
import type { Stack, Item, Profile } from "@/lib/stacks";

export function Avatar({ p, className = "h-7 w-7" }: { p: Profile; className?: string }) {
  return p.avatar
    ? <img src={p.avatar} alt={`${p.name}'s profile`} className={`${className} shrink-0 rounded-full object-cover`} />
    : <span style={{ background: p.color }} className={`${className} flex shrink-0 items-center justify-center rounded-full text-[0.7em] font-black text-foreground`}>{p.name.split(" ").map((w) => w[0]).join("")}</span>;
}

export function ItemView({ item, stack, onBack }: { item: Item; stack: Stack; onBack: () => void }) {
  return (
    <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="absolute inset-0 z-10 flex flex-col bg-card px-4 pb-4 pt-2">
      <button onClick={onBack} aria-label="Back" className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-lg shadow-md">‹</button>
      <motion.img layoutId={item.img} src={item.img} alt={item.name} className="mx-auto mt-3 h-40 object-contain drop-shadow-xl" />
      <h3 className="mt-4 text-center text-2xl font-extrabold leading-tight tracking-tighter">{item.name}</h3>
      <div className="mt-4 divide-y divide-border rounded-2xl bg-muted text-sm">
        <div className="flex justify-between px-4 py-3"><span className="text-xs tracking-widest text-muted-foreground">BRAND</span><b>{item.brand}</b></div>
        <div className="flex justify-between px-4 py-3"><span className="text-xs tracking-widest text-muted-foreground">STACK</span><b>{stack.title}</b></div>
      </div>
      <a href="#" onClick={(e) => e.preventDefault()} className="mt-auto flex items-center justify-between rounded-full bg-foreground px-5 py-3 text-sm font-bold text-background">
        View at {item.shop} <span>↗</span>
      </a>
    </motion.div>
  );
}

export function StackScreen({ stack, itemStyle, initial = null }: { stack: Stack; initial?: Item | null; itemStyle?: (i: number) => { x?: MotionValue<number>; y?: MotionValue<number>; rotate?: MotionValue<number>; opacity?: MotionValue<number> } }) {
  const [open, setOpen] = useState<Item | null>(initial);
  return (
    <div className="relative h-full overflow-y-auto overflow-x-hidden pb-6 text-left">
      <div className="px-4">
        <h2 className="text-4xl font-black tracking-tighter">{stack.title}</h2>
        <div className="mt-2 flex items-center justify-between border-b border-border pb-3">
          <span className="flex min-w-0 items-center gap-2 text-xs"><Avatar p={stack.owner} />{stack.owner.name}</span>
          <span className="text-right text-[10px] leading-tight text-muted-foreground">Last update<br />{stack.updated}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
          {stack.items.map((it, i) => (
            <motion.button key={it.name} style={itemStyle?.(i) ?? {}} whileTap={{ scale: 0.9 }} onClick={() => setOpen(it)} aria-label={`Open ${it.name}`}
              className="flex aspect-square items-center justify-center p-1">
              <motion.img layoutId={it.img} src={it.img} alt={it.name} className="max-h-full object-contain drop-shadow-lg" />
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>{open && <ItemView item={open} stack={stack} onBack={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}
