import { Link } from "@tanstack/react-router";
import content from "@/lib/legal-content.json";
import { SiteFooter } from "./SiteFooter";

export type LegalKey = keyof typeof content;
export const legalTitle = (k: LegalKey) => content[k].title;

export function LegalPage({ k }: { k: LegalKey }) {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 pt-8">
        <Link to="/" className="font-display text-2xl font-black tracking-tighter">Stacks</Link>
        <Link to="/waitlist" className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background">Claim your username ↗</Link>
      </header>
      <article className="legal mx-auto max-w-3xl px-5 pb-24 pt-10" dangerouslySetInnerHTML={{ __html: content[k].html }} />
      <SiteFooter />
    </main>
  );
}
