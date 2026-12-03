<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Landing page lives in src/routes/index.tsx; animations use framer-motion (springs, drag, scroll reveals) to match the ugly.cash-inspired feel.
- Product cutouts and logo are Lovable Assets pointers in src/assets; waitlist CTA links to the existing stacks.spot/waitlist (no backend yet).
- Product cutouts live in src/assets/cutouts and are loaded via import.meta.glob in src/lib/stacks.ts; example stack data lives there too (shared by / and /explore).
- Fonts use the system SF Pro stack with Inter fallback (SF Pro can't be web-hosted).
- /waitlist proxies to the old stacks.spot waitlist API via server functions (src/lib/waitlist.functions.ts) so signups land in the existing list.
- Legal pages (privacy, terms, affiliate, privacy-choices, security, support) render HTML copied from stacks.spot, stored in src/lib/legal-content.json.
