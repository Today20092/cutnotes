# Cutnotes

Self-hosted video review for small production teams. TanStack Start on Cloudflare Workers (D1 with Drizzle), Clerk for auth, Mux for video, Bun for scripts.

- `src/routes/`: pages. `src/server/`: server logic. `src/components/`: UI. `src/auth/`: Clerk wiring.
- `migrations/`: D1 migrations. `scripts/`: setup and Node launcher.
- `test/seam1/`: Seam 1, Vitest in the Workers runtime with local D1. `e2e/`: Seam 2, Playwright. `test/player/` and `test/setup/`: `bun test`.
- Setup, `.dev.vars` and the dev server: see `docs/development.md`. Self-hosting: `docs/setup.md`.

## Boundaries

- Run tools through `bun run <script>`, not `vite`, `vitest` or `playwright` directly: the scripts launch them with the pinned Node via `scripts/node.ts`.
- Never commit or print values from `.dev.vars` (git-ignored; Clerk and Mux keys).
- Never hand-edit `src/routeTree.gen.ts`: TanStack Router regenerates it.
- Do not upgrade the Cloudflare tools (`wrangler`, `workerd`, the Vite and Vitest plugins) without reading the `workerd` pin note in `docs/development.md`.

Before starting branch work, integrating changes, promoting a release or removing a worktree, read [the Git workflow](docs/branch-workflow.md). Use a scoped branch and worktree for each agent task.

Before provisioning services, changing environment bindings, applying remote migrations or preparing a deployment, read [the setup and release guide](docs/setup.md). Merging to `main` authorizes automatic production deployment after Check passes; no second approval is required. A human runs initial setup. Keep staging data and credentials separate from production.

## UI components

Before using ui-sdk (`@ui-sdk/react`, `@ui-sdk/core`), follow the `ui-sdk` skill (`.claude/skills/ui-sdk`) and read `node_modules/@ui-sdk/react/docs/llms.txt`. To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it.

Use cnippet by default: `npx shadcn@latest add @cnippet/<name>`. Use `@shadcn` only when cnippet has no equivalent. Never overwrite `src/components/ui/button.tsx` or `input.tsx` without checking the diff: they carry local accessibility changes.

## Mobile

Below 64rem the Video page pins the picture (`.review-picture`: sticky, `z-index: 10`), and the viewport meta sets `interactive-widget=resizes-content`, so the on-screen keyboard shrinks the layout. Build for both:

- Overlays that can reach the picture (previews, menus, sheets) sit at `z-20` or higher.
- Size bottom-pinned and full-height UI with `dvh`, so it stays above the keyboard.
- Assert overlays with `expectUncovered` (`e2e/support/uncovered.ts`): `toBeVisible()` also passes for an element painted over.

The `phone` Playwright project is desktop Chromium at phone size: it never opens an on-screen keyboard. Before merging a UI change, tap through the changed screens on a real phone screen, with the keyboard open on every input: the Android emulator through the T3 device tools when it is installed; until then, list the screens for the user to check on their phone. The `browse` MCP drives the user's desktop Helium browser; use it to check the deployed site while signed in.

## Testing

`bun run check` is the normal check and does not start a browser: it runs typecheck, lint (Oxlint), format check (Oxfmt), unused code (Knip, `bun run knip`; config in `knip.jsonc`), `test:player`, `test:setup`, `test:structure` and Seam 1. Run `bun run fmt` to fix formatting. CI also runs `bun run audit`. Use focused browser specs while editing. The Git workflow defines full-suite gates for integration and release; inspect `.github/workflows/check.yml` for the gates CI actually runs.

Server functions check browser input in the handler, after the Access check, with Valibot `parse(schema, data)` or `id()`/`text()` from `src/server/access.ts`; `test:structure` enforces it. Browser components and routes must not import `@/server/db/*` or `@/server/mux/*` at runtime; type imports are allowed. `test:structure` checks server functions for Access helpers, with an explicit exception for token-authorized public Invite previews. `bun install` enables the pre-commit hook for lint and formatting.

Run one test while working:

- Browser: only the affected specs on one screen size, `bun run test:seam2 --project=phone e2e/members.spec.ts`. Set `E2E_PORT` to avoid a port clash (default 5199).
- Seam 1: `bun run test:seam1 test/seam1/complete.test.ts`.
- Player or setup: `bun test test/player/drawing.test.ts`.

## Agent skills

### Issue tracker

Issues and specs live in this repository's GitHub Issues, using the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root (`docs/adr/` is created with the first ADR). See `docs/agents/domain.md`.
