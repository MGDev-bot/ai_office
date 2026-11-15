# Build plan — prompts for Claude Code

Paste one phase at a time into the Claude Code panel in plan mode. Review the plan,
approve it, review the diffs, run the app, commit, then `/clear` before the next phase.

---

## Phase 0 — Foundation

> Read CLAUDE.md and docs/architecture.md. Set up the base: Pest, Pint, Horizon, Reverb,
> spatie/laravel-permission, spatie/laravel-activitylog. Create the app layout with the
> sidebar from docs/design/sidebar.png (Command: Jarvis, Projects, Brain, Goals, AI Chat,
> AI Team; Content: Content, Proven, Research, Creators, Approvals, Posts, Emails, Graphics;
> System: Access, Playbook, Settings) and an empty Inertia page for each item.

## Phase 1 — Projects

> Build Projects: migration, model, policy, CRUD pages matching docs/design/projects.png.
> Add a current-project switcher in the sidebar stored in the session, and a
> BelongsToProject trait with a global scope. Add Pest tests that one project cannot see
> another project's data.

## Phase 2 — Claude client + AI Chat

> Create app/Services/Claude/ClaudeClient.php that calls the Messages API with the key from
> .env, with retries and token logging. Build AI Chat (docs/design/chat.png): conversations
> and messages tables, streaming replies to the page. No tools yet.

## Phase 3 — Tools + agent loop

> Add ToolContract, ToolRegistry and AgentRunner. Implement the tool-use loop with a
> max-steps limit. Create tasks and task_steps tables and a RunAgentTask queued job.
> First tools: playbook.get and tasks.create. Show tool calls as chips in the chat.

## Phase 4 — Brain

> Build the Brain (docs/design/brain.png). PostgreSQL connection with pgvector, a memories
> table (type, scope, project_id, content, embedding, metadata), an EmbeddingService, and
> MemoryService with recall() and remember(). Working memory in Redis with TTL. Add the
> recall step before each Claude call and the learn step after each task. Brain page shows
> the six regions with counts and a memory browser, plus This project / Shared toggle.

## Phase 5 — Approvals

> Build Approvals (docs/design/approvals.png): approvals table, approve/edit/reject actions,
> ExecuteApproval job, rejection note sent back to the agent. Any tool flagged
> requiresApproval creates an approval instead of acting. Live badge count via Reverb.

## Phase 6 — Jarvis home + AI Team + Goals

> Home dashboard (docs/design/home.png) with live task queue via Reverb and the
> "Give Jarvis a task" box. AI Team: agents table (prompt, allowed tools, active toggle).
> Goals with weekly tasks and recurring tasks via the scheduler.

## Phase 7 — Integrations (Access)

> Access page: integrations table with encrypted credentials. Implement the CRM connector
> and tools crm.search_leads / crm.update_lead, then email sending (email.send runs only
> from ExecuteApproval). Team members and roles with spatie/laravel-permission.

## Phase 8 — Content modules

> One per session: Emails (sequences), Content (kanban with @dnd-kit), Posts (calendar),
> Proven, Research (web search tool), Creators, Graphics.

## Phase 9 — Settings + hardening

> Settings: model choice, monthly budget with alerts, max steps, approval toggles.
> Add rate limiting, error alerts, a usage report, and deployment notes for Ubuntu
> (Nginx, PHP-FPM, Supervisor for Horizon and Reverb).
