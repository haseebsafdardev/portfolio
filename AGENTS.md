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

- Portfolio content comes only from `defaultContent` in `src/data/portfolio.ts` via `usePortfolio`; no content fetch, editor, or login routes — code changes are the sole publishing path for content.
- App auth middleware is intentionally absent while all remaining server functions are public; keep CSRF protection — avoids loading browser authentication just to send contact messages.
- Themes are `[data-theme]` values on `<html>` defined in `src/styles.css`, persisted in localStorage via `src/lib/theme.ts` with a pre-paint boot script.
- The default resume PDF is a static file in `public/downloads/` (fallback when the owner has not uploaded one), so downloads are same-origin and work in exported copies of the site; `/resume` shows pre-rendered page images of that file (embedded PDFs fail in sandboxed frames and on phones), so regenerate `resume-page-*.webp` whenever the bundled PDF changes.
- Project demos load lazily (`React.lazy` in `ProjectCard`, the project page, and for `QuranDemo` inside `ProjectDemo`); `hasDemo` lives in `demo-utils.ts` and the Amiri font is injected by `QuranDemo`, so other pages never download demo code or Arabic fonts.
- Contact messages go through the `submitContact` server function (validate with the shared `contact-schema`, insert with the admin client, forward to the owner via FormSubmit); visitors have no direct insert access, so spam limits are enforced in one place.
- Render the hero portrait as a normal image, retaining the rotating light but no cursor-following or drag deformation — preserves the real photo and removes continuous WebGL work.
- Reuse ServicesSection on home and the services route so menu navigation and home offerings remain consistent.
- Certificate pictures use asset pointers in defaultContent and mount only in bounded dialogs so certificates stay readable without full-screen PDFs.
- Contact forwarding must inspect the relay's JSON success and return a separate forwarding status so a saved backup is never presented as confirmed email delivery.
