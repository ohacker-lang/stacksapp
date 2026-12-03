import { Link } from "@tanstack/react-router";

const LINKS = [
  { to: "/privacy", label: "Privacy" }, { to: "/terms", label: "Terms" }, { to: "/affiliate", label: "Affiliate disclosure" },
  { to: "/privacy-choices", label: "Privacy choices" }, { to: "/security", label: "Security" }, { to: "/support", label: "Support" },
] as const;

export function SiteFooter() {
  return (
    <footer className="flex flex-col items-center gap-4 border-t border-border px-4 py-10 text-sm text-muted-foreground md:flex-row md:justify-between">
      <Link to="/" className="font-display text-2xl font-black tracking-tighter text-foreground">Stacks</Link>
      <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        {LINKS.map((l) => <Link key={l.to} to={l.to} className="hover:text-foreground">{l.label}</Link>)}
      </nav>
      <span>© {new Date().getFullYear()} Stacks</span>
    </footer>
  );
}

export function AppStoreCta() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-foreground px-6 py-16 text-center text-background">
        <p className="rounded-full border border-background/30 px-3 py-1 text-xs font-semibold tracking-widest">STACKS FOR IPHONE</p>
        <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter md:text-7xl">Get the iOS app.</h2>
        <p className="max-w-md text-background/70">Save from any app with the share sheet, scan barcodes, and build stacks on the go. Claim your username to get it first.</p>
        <Link to="/waitlist" className="flex items-center gap-3 rounded-2xl bg-background px-6 py-3 text-left text-foreground transition-transform active:scale-95">
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.47-3.71zM14.07 5.85c.64-.78 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.39-.59.68-1.11 1.77-.97 2.82 1.03.08 2.07-.52 2.71-1.29z"/></svg>
          <span><span className="block text-[10px] leading-none">Coming soon on the</span><span className="text-lg font-bold leading-tight">App Store</span></span>
        </Link>
      </div>
    </section>
  );
}
