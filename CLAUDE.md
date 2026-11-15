# AI Workspace — project instructions for Claude Code

## What this is

A multi-project AI workspace ("Jarvis"). Users give tasks; a queue worker runs them through
the Claude API with tool use; risky actions wait in Approvals; results are logged and
streamed to the dashboard. Each project has its own Brain (memory), agents, tasks and
integrations, plus a Shared brain used by all projects.

Design reference: the design canvas (one artboard per screen, plus the shared sidebar):
https://claude.ai/artifact/FQwdw8EVucZ6UC7hs8Gmsp — BUILD_PLAN's `docs/design/*.png` names map to its artboards.
Architecture: `docs/architecture.md` (not written yet).
Build order: `BUILD_PLAN.md` (project root) — work one phase at a time.

## Stack

- Backend: Laravel 13, PHP 8.3, MySQL 8 (app data; MariaDB 10.11 locally via `DB_CONNECTION=mariadb`)
    - PostgreSQL with pgvector (memories, from Phase 4). Auth: Fortify (from the React starter kit).
- Frontend: Inertia 3 + React 19 + TypeScript, Tailwind 4, shadcn/ui, lucide-react, Wayfinder
  (typed route helpers in `@/routes`, generated — never edit `resources/js/{routes,actions,wayfinder}`)
- Queues: Redis + Laravel Horizon. Real-time: Laravel Reverb + Echo
- AI: Claude Messages API (tool use) called from PHP services. Embeddings via a separate API.
- Tests: Pest

## Commands

Local machine is Windows: `php`/`composer` on PATH are Laragon's PHP 8.1 — always use PHP 8.3:
`$php = C:\xampp_8.3\php\php.exe`, Composer = `$php C:\laragon\bin\composer\composer.phar`.

- Web: XAMPP Apache vhost http://ai-office.test → `public/` (in `C:\xampp_8.3\apache\conf\extra\httpd-vhosts.conf`).
  MySQL is XAMPP's MariaDB; Redis is Laragon's `redis-server.exe` (XAMPP has none).
- Dev: `$php artisan dev` — runs queue:listen, reverb:start, redis and vite (see `AppServiceProvider`;
  `.env` `DEV_EXCEPT=server` skips `artisan serve` because Apache serves the site)
- Queue: locally `$php artisan queue:work` (Horizon needs pcntl, which Windows lacks);
  on Ubuntu `php artisan horizon` (it replaces queue:listen in `artisan dev` automatically)
- Tests: `$php artisan test` — run after every change; all must pass. Run `npm run build` first
  when pages were added (tests render through the Vite manifest).
- Lint: `$php vendor/bin/pint` and `npm run check` (`npm run check:fix` to auto-fix)
- Types: `npm run types:check` (tsc --noEmit)
- Routes changed: `$php artisan wayfinder:generate --with-form` (the Vite plugin also does it)
- `laravel/pao` changes Pest/artisan output when it detects an AI agent; for raw Pest CLI options
  (e.g. `--drift`) run with the `CLAUDECODE`/`AI_AGENT` env vars unset.

## Architecture rules

- Every domain table has `project_id`; always scope queries to the current project.
  Use a `BelongsToProject` trait / global scope. Shared memories have `scope='shared'` and null `project_id`.
- Claude calls live ONLY in `app/Services/Claude/` (client, AgentRunner, ToolRegistry).
  Controllers never call the API directly.
- Each agent tool is one class in `app/Agents/Tools/` implementing `ToolContract`
  (`name()`, `description()`, `inputSchema()`, `handle(array $input, Task $task)`).
- Tools that send, publish, message new contacts or spend money MUST create an `Approval`
  row instead of acting. Only `ExecuteApproval` jobs perform those actions.
- Agent loop: recall memories → call Claude → run tools → repeat (max steps from settings)
  → check rules → save result → write episodic memory. Log every step to `task_steps`
  with input/output tokens.
- Brain memory types: working (Redis, TTL), episodic, semantic, procedural (Postgres `memories`).
- Long work goes in queued jobs, never in HTTP requests.

## Security

- Secrets only in `.env` (`ANTHROPIC_API_KEY`, etc.). Never hard-code or log keys.
- Integration credentials use Laravel `encrypted` casts.
- Never commit `.env`. Never run destructive DB commands (`migrate:fresh`, `db:wipe`) without asking.

## Code style

- PHP: typed properties and return types, Form Requests for validation, small services.
- React: function components + hooks, typed props, pages in `resources/js/pages/<Module>/`.
  Sidebar items and module metadata live in `resources/js/config/modules.ts` (single source).
  Starter-kit account pages (profile/security/appearance) are `pages/account/*` under `/account/*`;
  `/settings` is the workspace Settings module.
- Match the dark theme in the design canvas (amber accent #E8893A on #0E0D0C). Tokens are in
  `resources/css/app.css` (`.dark`), incl. `bg-tile`/`text-tile-foreground` and `bg-badge`. Fonts: Inter
  (body), Space Grotesk (`font-display`, headings).

## Workflow

- Start each phase in plan mode; wait for approval before editing.
- Keep changes scoped to the current phase. Write or update Pest tests with each feature.
- When finished, summarise what changed and what to test manually.
