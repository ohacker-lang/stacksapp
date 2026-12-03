import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { cutList } from "@/lib/stacks";

type Drop = { id: number; x: number; y: number; src: string; r: number; dx: number };

export function CursorTrail({ children, className }: { children: ReactNode; className?: string }) {
  const [drops, setDrops] = useState<Drop[]>([]);
  const last = useRef({ x: -999, y: -999 });
  const n = useRef(0);
  return (
    <div
      className={`relative ${className ?? ""}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const b = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - b.left, y = e.clientY - b.top;
        const dx = x - last.current.x, dy = y - last.current.y;
        if (dx * dx + dy * dy < 70 * 70) return;
        last.current = { x, y };
        const id = ++n.current;
        const d: Drop = { id, x, y, src: cutList[id % cutList.length] ?? "", r: (Math.random() - 0.5) * 50, dx: Math.max(-80, Math.min(80, dx * 0.6)) };
        setDrops((s) => [...s.slice(-18), d]);
        setTimeout(() => setDrops((s) => s.filter((q) => q.id !== id)), 1500);
      }}
    >
      {children}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        <AnimatePresence>
          {drops.map((d) => (
            <motion.img
              key={d.id} src={d.src} alt=""
              initial={{ x: d.x - 50, y: d.y - 50, scale: 0, rotate: 0, opacity: 1 }}
              animate={{ x: d.x - 50 + d.dx, y: [d.y - 50, d.y - 80, d.y + 420], scale: 1, rotate: d.r * 4, opacity: [1, 1, 0] }}
              transition={{ duration: 1.4, ease: [0.4, 0, 0.9, 0.6], times: [0, 0.2, 1], scale: { type: "spring", stiffness: 500, damping: 15 } }}
              className="absolute left-0 top-0 w-[100px] object-contain drop-shadow-lg"
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
