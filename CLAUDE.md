# NexusNotes — CLAUDE.md

Markdown-first note-taking platform: Go backend services + Tauri/React desktop + Docker self-hosted stack.
This file is **context + rules only** — all tasks and progress live in [TODO.md](TODO.md).

---

## 1. Language policy

**Everything is written in English** so the project is uniform end to end:

- UI copy, labels, toasts, error messages
- Code comments, identifiers, log output
- Documentation (`docs/`, README, this file), commit messages, PR titles/bodies, test names

## 2. Branch strategy — three tiers

```
feature/<topic>  →  dev  →  staging  →  main
```

| Branch | Purpose | Who merges into it |
|---|---|---|
| `feature/<topic>` | Active development — one logical topic per branch | You, via PR |
| `dev` | Integration — always CI-green, shared ground truth | PRs from feature branches |
| `staging` | Production preparation — smoke tests, env hardening | PR from `dev` once a milestone is complete |
| `main` | Production — only ever updated from `staging` | PR from `staging` after sign-off |

**Rules:**
- A feature branch **never** targets `main` or `staging` directly.
- `staging` only receives merges from `dev` — never individual feature branches.
- `main` only receives merges from `staging` — never from `dev` or feature branches.
- **`main` and `staging` are permanent branches — never delete them.**
- A red CI on `dev` is everyone's problem — fix it before opening new PRs.
- The GitHub **default branch is `dev`**: new PRs target it by default.

## 2a. GitHub issues — every task is a trackable issue

Tasks live in two places that must stay in sync:

- **TODO.md** — the working checklist, grouped per branch (single source of truth for *progress*)
- **GitHub issues** — the trackable mirror of every open TODO item (single source of truth for *linking*: PRs, commits, discussion)

**Trigger table — when X happens, the agent does Y, immediately and unprompted:**

| Moment | Action |
|---|---|
| You add an actionable item to TODO.md | Create its GitHub issue and put the `(#N)` ref on the TODO line |
| You promote a backlog group to `feature/<topic>` | Verify every item in it has an issue; create any missing ones first |
| You discover a bug while working | Issue immediately (`type:bug`), then decide: fix now or backlog |
| You open a PR | One `Closes #N` line **per completed issue, each on its own line** in the PR body |
| The PR merges | Verify the issues auto-closed; move the group to Done in TODO.md |

**Rules:**

1. **Every actionable TODO item gets a GitHub issue** — at the latest when its backlog
   group is promoted to an active `feature/<topic>` group; bugs get one immediately.
   Create with `gh issue create --title "..." --body "..." --label type:<y>`.
2. **Title** = the TODO line, imperative. **Body** = context, acceptance criteria, affected files.
3. **Labels:** one `type:*` label (bug/feature/refactor/test/docs/ci).
4. **TODO.md items carry their issue ref:** `- [ ] Fix X (#12)`.
5. **PR bodies close their issues:** each completed issue must appear as its own `Closes #N` line — never comma-separated on one line (`Closes #1, #2` only auto-links the first in GitHub's Development panel).
6. An issue is only ever closed by a merged PR — or manually with a comment.
7. Open issues are the **backlog**, not a failure signal.

## 2b. The iteration loop (follow for every unit of work)

A "unit" = one function, feature, fix, or refactor — the smallest shippable slice.

1. **Pick** the next unticked item from the active branch group in TODO.md.
2. **Read context** before touching code: the codebase map below + the matching doc.
3. **Write tests first** (TDD): write or outline tests for the expected behavior before implementing.
4. **Implement** the slice. Match surrounding style; reuse existing patterns.
5. **Run tests** and verify they pass.
6. **Document it**: update the affected doc(s); new files also update the codebase map in this file.
7. **Tick TODO.md** for the item (add follow-up items you discovered to the backlog).
8. **Commit** — one small commit containing the code + tests + docs + TODO tick.
9. **Push** — `git push` after every commit.
10. Repeat 1–9 until the branch group is fully ticked.

**Branch finish protocol** (after the last item on a feature branch):
1. Run CI locally: `make test && make lint` — both must pass.
2. Push the final state and open a PR **targeting `dev`**.
3. **Wait for CI to pass on the PR** — a red PR is not done.
4. After merge: move the branch group in TODO.md to the Done section.

**Promoting `dev` → `staging` → `main`:**
1. Open a PR `dev → staging` only when a full milestone is complete. Wait for CI.
2. After merge to `staging`, verify CI passes on staging push.
3. Open a PR `staging → main` only after step 2 is signed off. Wait for CI.
4. After merge to `main`: tag the release (`git tag vX.Y.Z`) and push the tag.

## 3. Commit rules

- **One logical change per commit.** If the message needs "and", split it.
  Code + its tests + its docs + its TODO tick belong *together* in that commit.
- Never mix refactoring with behavior changes; never mix dependency bumps with code.
- Format: `type(scope): imperative summary` — body explains *why* when non-obvious.
  - **Types:** `feat` `fix` `docs` `chore` `refactor` `test` `ci`
  - **Scopes:** `sync` `search` `github` `desktop` `mobile` `clipper` `shared` `db` `infra` `docs`
  - Examples: `feat(sync): add note CRUD endpoints`, `ci(infra): add GitHub Actions workflow`.
- Before every commit: verify tests pass and linting is clean.

## 4. Testing rules

- **Go backend:** standard `go test ./...`, files named `*_test.go` next to source.
- **Desktop (React):** Vitest for unit tests, colocated `*.test.ts(x)` files.
- **New backend logic => unit tests required** (handlers, validators, sync logic).
- **Bug fixes:** when feasible, write the test that catches the bug first (TDD).
- **Integration tests:** Docker Compose test target for database-dependent tests.

## 5. Documentation rules — which doc owns what

**No database code in documentation.** Docs must never contain SQL DDL,
migration snippets, index definitions or column-level schema listings — a
readable schema dump makes it easier for an attacker to map the data model
and hunt for gaps. Describe *what* is stored and *why* in prose (entity-level
relationship diagrams without columns are fine); the schema's source of truth
is the migrations directory.

| You changed... | Update |
|---|---|
| Services, endpoints, sync protocol, infra topology | [docs/architecture.md](docs/architecture.md) |
| Auth, sessions, secrets, security concerns | [docs/security.md](docs/security.md) |
| Docker, CI/CD, deployment | [docs/deployment.md](docs/deployment.md) |
| API endpoints, request/response formats | [docs/api.md](docs/api.md) |
| New/moved/renamed files, new commands, new gotchas | **This file** (map in section 7) |
| Setup / how-to-run instructions | README.md |
| Product copy, colours, logo usage | [docs/brand.md](docs/brand.md) |
| Tasks, progress, follow-ups | [TODO.md](TODO.md) — and *only* there |

## 6. Commands

| What | Command (repo root) |
|---|---|
| Dev: full stack + web UI (browser) | `./scripts/dev-web.sh` |
| Dev: full stack + native app (Tauri) | `./scripts/dev-app.sh` |
| Start all services (Docker) | `docker compose up` |
| Start all services (dev) | `docker compose -f docker-compose.dev.yml up` |
| Run Go tests | `cd services/sync-service && go test ./...` |
| Run desktop dev | `cd desktop && npm run dev` |
| Run desktop tests | `cd desktop && npm test` |
| Lint Go | `cd services/sync-service && golangci-lint run` |
| MCP server: test / run | `cd services/mcp-service && go test ./...` / `NEXUSNOTES_TOKEN=nn_… go run ./cmd/nexusnotes-mcp` |
| Lint desktop | `cd desktop && npm run lint` |
| Build desktop | `cd desktop && npm run build` |
| DB migrations | `cd services/sync-service && go run cmd/migrate/main.go` |

## 6a. Navigate with graphify first

A knowledge graph of the whole repo (code, docs, config) lives in `graphify-out/`
(`graph.json`, `GRAPH_REPORT.md`, `graph.html`). **Use it before grepping around blindly** —
it is what it exists for:

- Orientation / "how does X work", "what calls Y", "where does Z live": run
  `/graphify query "<question>"` (or `graphify query "..."`), `/graphify path "A" "B"` or
  `/graphify explain "<node>"` first, then open only the files it points to.
- Skim `graphify-out/GRAPH_REPORT.md` (god nodes, communities, surprising connections) at the
  start of a larger task.
- Reach for Grep/Glob only for exact-string lookups or when the graph has no answer.
- The graph is a snapshot: after a batch of code changes refresh it with `/graphify . --update`
  (incremental, AST-only for code so it costs no tokens).
- `graphify-out/` is generated output — never hand-edit it.

## 7. Codebase map — where is what

### services/sync-service (Go)
| Path | Contents |
|---|---|
| `cmd/server/main.go` | Entry point: HTTP server, WebSocket upgrade, graceful shutdown |
| `cmd/migrate/main.go` | Database migration runner |
| `internal/config/` | Environment-based configuration |
| `internal/handler/` | HTTP handlers (notes, vaults, auth, sync) |
| `internal/model/` | Domain models (Note, Vault, Device, Version) |
| `internal/repository/` | PostgreSQL data access layer; `note_trash.go` holds the only reads of trashed notes (#569) |
| `internal/service/` | Business logic (sync, conflict detection, versioning); `trash.go` + `trashpurge.go` = trash/restore and the retention purge job (#569) |
| `internal/middleware/` | Auth, logging, CORS, rate limiting, gzip for JSON responses (`Compress`, #461), per-route `Deadlines` for long transfers, `NoStore` (default `Cache-Control: private, no-store` on `/api/`, #553) |
| `internal/ws/` | WebSocket hub and client management; `Hub.Shutdown` sends 1001 close frames on server shutdown |
| `internal/fieldcrypt/` | Encryption at rest (#352): AES-256-GCM field envelopes under `DATA_ENCRYPTION_KEY` (+ old keys for rotation), legacy-plaintext passthrough, HMAC blind index |
| `internal/storage/` | S3/MinIO attachment store: files are sealed with the data key on `Put`, opened on `Get`; `EncryptExisting` backfills old objects |
| `internal/buildinfo/` | Build version (`-ldflags`-injected, `dev` locally) and the `/health` (liveness) and `/ready` (database reachable) handlers |
| `internal/mail/` | SMTP mailer with a log-only fallback for transactional auth emails |
| `migrations/` | SQL migration files |

### services/mcp-service (Go, #221)
| Path | Contents |
|---|---|
| `cmd/nexusnotes-mcp/main.go` | Entry point: stdio (token from `NEXUSNOTES_TOKEN`) or stateless Streamable HTTP (`--http`, token per request; `Origin` checked against `MCP_ALLOWED_ORIGINS`, none = non-browser client = allowed) |
| `internal/nexus/` | REST client for the sync service; sends the MCP token and the `X-MCP-Tool` audit header |
| `internal/server/` | The MCP tools (list/read/search/graph/tags/daily/create/update/append/delete), e2ee refusal, wiki-link graph |

### desktop (Tauri + React)
| Path | Contents |
|---|---|
| `src-tauri/` | Tauri backend (Rust config, commands) |
| `src/` | React frontend |
| `src/App.tsx` | Root component, workspace layout, keyboard shortcuts |
| `src/components/Auth.tsx` + `AuthBackground.tsx` | Login/signup screen; animated mouse-reactive node-graph background |
| `src/components/Workspace/` | Shell chrome: top bar (breadcrumb, window controls), activity rail, panel styles |
| `src/components/Workspace/StartPage.tsx` + `src/lib/startPage.ts` | Start page while no note is open (#619): greeting, cards for the notes to continue in, quick actions |
| `src/components/Editor/AttachmentImage.tsx` + `src/lib/imageEmbed.ts` | Images in the preview: placeholder, resize by the edge, caption (#628). Syntax `![[file\|caption\|width]]`; `imageEmbed.ts` is the only parser/writer, and `remarkImageEmbeds.ts` passes the embed's place in the text along so the right one is rewritten |
| `src/components/Editor/ImageViewer.tsx` + `src/lib/imageZoom.ts` | Full-size image viewer (#627): grows out of the image, zoom and pan maths kept pure in `imageZoom.ts` |
| `src/components/Editor/ImageMenu.tsx` | Images button in the note's title bar (#626): insert images, add/change/remove the cover |
| `src/components/NoteCover.tsx` + `src/lib/noteCover.ts` | Cover photo (#629): `cover: "[[file]]"` in the front matter, shown above the note and on start page cards; `hideFrontmatter` blanks properties in the preview without moving text offsets |
| `src/lib/useAttachmentUrl.ts` | Object URL of an attachment by id, loaded once and revoked after use (images and covers) |
| `src/components/Workspace/WindowControls.tsx` | Native minimize/maximize/close controls (reused by top bar + login screen) |
| `src/components/Editor/` | Markdown editor with live preview; `LinkPreview.tsx` + `src/lib/linkPreview.ts` show a [[link]]'s target on hover (#425) |
| `src/lib/outline.ts` + `src/lib/headingJump.ts` | Headings of a note (`parseOutline`, `findHeading`) and going to one (#558, #610): the outline panel, `[[Note#Section]]` and `[[#Section]]` links all send a `HeadingRequest` to the editor, which scrolls the reading pane and puts the caret on the heading's line in the source pane (`lib/textareaMeasure.ts` measures where a line sits) |
| `src/components/Editor/FindBar.tsx` + `src/lib/findReplace.ts` | Find and replace in the open note (#547): Ctrl+F bar (count, Enter/Shift+Enter, match case, whole word), matches marked in the highlight layer; Replace / Replace all edit the textarea with `execCommand("insertText")` (`src/lib/textareaEdit.ts`, shared) so Ctrl+Z undoes them and autosave sees them |
| `src/components/Editor/LinkSuggest.tsx` + `src/lib/linkSuggest.ts` | [[link]] autocomplete (#548): typing `[[` opens a listbox at the caret with ranked note titles (exact > prefix > fuzzy, folder hint) or, after `Title#`, that note's headings; inserts via `lib/textareaEdit.ts` (undoable); in-memory notes only, so e2ee vaults never ask the server |
| `src/lib/editorKeys.ts` | Editor basics (#571), pure: the edit a key makes in the source pane (Enter continues a list/task/quote, Tab / Shift+Tab indent, Ctrl+B, Ctrl+I, Ctrl+K); `Editor.tsx` applies it through `lib/textareaEdit.ts` so Ctrl+Z undoes it. Tab moves the focus only right after Esc. The editor claims Ctrl+B for bold (`preventDefault`); App's sidebar toggle skips a claimed Ctrl+B and always answers Ctrl+Shift+B |
| `src/components/Sidebar/` | Left panel: file tree, filters, tag chips, in-vault search |
| `src/lib/activeHeading.ts` | Which heading the preview is scrolled to; drives the outline marker (#620) |
| `src/components/RightPanel/` | Right panel: outline, backlinks, local graph, Files (attachments, #238), note info |
| `src/components/Search/Snippet.tsx` + `src/lib/snippet.ts` | Renders search snippets as text with `<em>` highlights (snippets are raw note text; never render them as HTML) |
| `src/components/Editor/CodeBlock.tsx` | A fenced code block in the reading view: language label and a Copy button (#615) shown on hover or keyboard focus |
| `src/components/Skeleton.tsx` | Loading placeholders (#434-#437): file tree rows, note lines, graph nodes; the shared CSS-only `.skeleton` shimmer lives in index.css |
| `src/lib/toast.ts` + `src/components/Toaster.tsx` | Toast notifications (#429): call `toast(message, { kind, key, action })` from anywhere (an optional `action` adds one button, e.g. "Open"); the Toaster (mounted once in App) slides them in bottom-right, auto-dismisses (paused on hover/focus) |
| `src/lib/shortcuts.ts` + `src/components/Help/ShortcutsDialog.tsx` | All keyboard shortcuts in one grouped list (keep in step with App.tsx's handlers) and the `?` reference dialog (#452) |
| `src/components/EmptyState.tsx` | Empty views with a small decorative illustration, guidance and an optional action (#450): empty vault, graph without links, search without results |
| `src/components/Tip.tsx` + `src/lib/tips.ts` | One-time contextual tips (#448) for the graph, palette, backlinks and tag filter; dismissed ids in localStorage |
| `public/legal/` + `src/lib/consent.ts` + `src/components/ConsentBanner.tsx` | Policy page templates (operators fill in and get reviewed), storage consent store (`hasConsent()` gate for any future optional storage) and the one-time notice / Cookie preferences (#289) |
| `src/components/CommandPalette.tsx` | Unified palette: quick-open notes + `>` command mode |
| `src/components/Conflict/` | Conflict resolution (#225): side-by-side comparison dialog (keep mine / use theirs / merge by hand) and the notice above the editor; `DeletedElsewhereDialog` asks keep-as-new-note / discard when the open note with unsaved text was deleted on another device (#561) |
| `src/lib/useDeletedElsewhere.ts` | State and actions behind that dialog: recognises this device's own deletes, creates the replacement note through the vault's encryption, discards only on request |
| `src/components/Encryption/` | E2EE vault UI: encryption choice (EncryptionSetup, on by default with an opt-out warning), new-vault dialog, one-time recovery-code dialog, unlock dialog, ConvertVaultForm (encrypt an existing vault) |
| `src/lib/api.ts` | API client for sync service |
| `src/lib/sync.ts` | WebSocket sync client |
| `src/lib/syncEvents.ts` | Checks for pushed sync events before they touch state: does a note belong to the open vault (#562), is a note-list load still the latest (#563), what to do when the open note is deleted elsewhere (#561) |
| `src/lib/useNoteSave.ts` | Saving the open note: serialised PUTs per note, edit-version race guard, conflict/network-retry handling, local draft mirror (sealed for e2ee vaults, #549), sealing/forgetting a vault's unsaved text on lock |
| `src/lib/sealedDrafts.ts` | Encrypted local drafts of e2ee notes (#549): AES-GCM under the vault key, note/vault id as additional data, opaque per-note name; serialised writes, unreadable drafts kept |
| `src/lib/useTrash.ts` + `src/lib/trash.ts` | The active vault's Trash (#569): list (titles/folders decrypted on the device, dropped on a lock), restore with an "Open" toast, delete for good, empty; role limits (`trashActions`), age wording, and the sync events App feeds it |
| `src/components/Trash/TrashDialog.tsx` | Trash panel (#569): trashed notes with folder and "deleted X ago · removed in N days", Restore, Delete permanently and Empty Trash (each confirmed in the danger style), actions hidden by role, `EmptyState` when empty |
| `src/lib/useCloseGuard.ts` | Closing a tab/window or signing out with unsaved text (in any note): waits for the save result, keeps the dialog open with the reason on failure (#283) |
| `src/components/Workspace/CloseConfirmDialog.tsx` | Unsaved-changes dialog: save & close / close without saving / cancel, plus its failed-save form (retry / keep editing); kind `lock` is the failed vault lock (#545), which never offers to drop the text |
| `src/components/Workspace/DeleteConfirmDialog.tsx` + `src/lib/useDeleteConfirm.ts` | Every note delete is asked first (#568) and moves the notes to the Trash (#569): one note with the single-note call, a selection or a folder's notes in one batch call; names the note, folder or count, Cancel is the default; a failed move keeps the rest in the dialog with the reason |
| `src/lib/prefs.ts` | Persisted workspace preferences (panels, view mode, font size) |
| `src/lib/stats.ts` | Word count, reading time, cursor position, relative time |
| `src/lib/motion.ts` | Reduced motion, single source of truth: resolves the OS `prefers-reduced-motion` + the Motion setting (System/Reduced/Full) and applies it to CSS (`data-rm` on `<html>`) and framer-motion (`skipAnimations`) |
| `src/lib/appearance.ts` + `src/components/Settings/AccentPicker.tsx` | Accent colours (#618) and line spacing (#617): the choices, put on `<html>` as `data-accent` / `data-leading`; the values live in index.css. Mix every accent tint with `color-mix(in srgb, var(--accent) N%, transparent)`, never a hard-coded rgba |
| `src/lib/motion-tokens.ts` | Shared motion tokens: springs (`snappy`/`smooth`/`bounce`), 120-320 ms durations, exit = 65% of entry, overlay enter/exit presets (mirrored by the `--duration-*`/`--easing-*` CSS tokens) |
| `src/components/Sidebar/VaultLockIcon.tsx` | Encrypted-vault lock in the sidebar header: open shackle while unlocked, swings shut and wobbles on each lock/unlock; `VaultLockButton` makes it lock the vault (or ask for the passphrase while locked, #545) |
| `src/components/motion/OverlayMotion.tsx` | Enter/exit wrapper for anything floating above the workspace: applies an `overlayMotion` preset and stops catching the pointer while it animates out (render it under `AnimatePresence` with a key) |
| `src/lib/platform.ts` + `src/components/LegalLink.tsx` | Runtime environment check (`isTauriWindow`); `blockBrowserFind` (called from `main.tsx`) keeps Ctrl+F/F3 from opening the webview's own find bar in the packaged app; `openBundledPage` opens a bundled policy page (only `/legal/<name>.html`, see `legalPagePath`) through the native `open_policy_page` command in the packaged app, a tab in a browser; `LegalLink` is the link component for those pages |
| `src-tauri/src/policy.rs` | `open_policy_page` command: fixed list of bundled policy pages, opens/focuses a capability-less `legal-<name>` window that cannot navigate away from those pages |
| `src/lib/folders.ts` | Per-vault empty-folder persistence (localStorage) for the file tree; sealed under the vault key for e2ee vaults (`openFolders` on unlock, `forgetFolders` on lock) |
| `src/lib/recent.ts` | Per-vault recently-opened notes (localStorage) for the sidebar Recent section |
| `src/lib/stars.ts` | Starred-notes helpers: `migrateLegacyPins` moves legacy localStorage pins to server-side stars, dropping a pin only once the server took (or permanently rejected) it |
| `src/lib/crypto.ts` | E2EE crypto core: Argon2id derivation, AES-GCM note encryption, key wrapping, recovery codes (see docs/encryption.md) |
| `src/lib/vaultKeys.ts` | Vault key management on top of crypto.ts: setup/unlock/recover/rewrap, in-memory unlocked-key session, note-level encrypt/decrypt helpers |
| `src/lib/useVaultLock.ts` | Locking an e2ee vault (#545) by hand or after the idle time in prefs: saves its notes first, then drops the key and App clears every decrypted copy; a failed save keeps it unlocked (failed-save form / postponed auto-lock). `keepUnsavedTextWhileLocked` is the seam for encrypted drafts (#549) |
| `src/lib/lockedVaultCleanup.ts` | `clearLockedVault`: the list of workspace state a vault lock empties (notes, tabs, editor, folders, filters, dialogs); add new state that can hold a vault's plaintext here |
| `src/lib/attachmentCrypto.ts` + `attachmentClient.ts` | E2EE attachments (#238): files encrypted on the device under an opaque `e2ee.<…>.bin` name; the client lists/uploads/opens attachments through the vault's encryption (use it, not `api.attachments`, in UI code) |
| `src/lib/linkedFiles.ts` | Linked files through the vault's encryption (#364): seals name/source/annotations in e2ee vaults, sends the decrypted URL to the proxy (use it, not `api.links`, in UI code) |
| `src/lib/vaultConvert.ts` | Converts a standard vault to e2ee (#361): new vault key, every note encrypted on the device, one atomic `POST /api/vaults/{id}/encryption/convert`, retry on 409 |
| `src/lib/legacyMeta.ts` | One-time sealing of e2ee notes whose title/path the server still holds in plaintext (pre-#362), run when their vault is unlocked |
| `src/lib/passphrase.ts` | Vault passphrase validation (min length, confirm match) for the E2EE flows |
| `src/lib/clientSearch.ts` | Client-side full-text search over decrypted in-memory notes (e2ee vaults; server search only sees ciphertext) |
| `src/lib/mdHighlight.ts` | Source-pane syntax highlighting (#267): line tokenizer into class-named text segments, rendered behind the transparent editor textarea (no HTML strings; off above 150 k chars) |
| `src/lib/remarkCallouts.ts` | remark plugin: `> [!NOTE]` blockquotes → styled callout blocks in the preview (#223) |
| `src/lib/tagTree.ts` | Builds the nested tag tree (grouped on `/`) for the sidebar tag panel |
| `src/lib/tagRename.ts` | Renames a tag across note content (inline + front-matter, cascades to nested children) |
| `src/lib/graphLayout.ts` | Graph view start layout (#439): new nodes seeded in a cloud at the centre, known nodes keep their position across re-renders, capped stagger for the fade-in; folder colour slots per vault in sorted order (#593, palette checked by `components/Graph/graphPalette.test.ts`); the fit keeps nodes clear of the floating chrome (`overlayInsets`, #594) |
| `src/lib/rafThrottle.ts` | Coalesces a fast event stream (zoom, drag) into at most one call per animation frame with the latest value; the graph's zoom slider uses it |
| `src/lib/diff.ts` | Line diff (Myers) between two versions of a note, side-by-side rows, numbering and folding of unchanged runs, and a merge draft with conflict markers (#225) |
| `src/components/History/` + `src/lib/versionHistory.ts` | Version history (#415-#417): snapshot list per day/device, diff against the current text or another version (side by side / inline), restore (server-side, as a new version); versions are decrypted on the device for e2ee vaults |
| `src/components/Settings/AutoLockSetting.tsx` + `Segmented.tsx` | Settings > Sync > Auto-lock (#545): Off / 5 / 15 / 60 idle minutes (`prefs.autoLockMinutes`); the shared segmented control |
| `src/components/Settings/AIAccessSettings.tsx` + `src/lib/mcpConfig.ts` | Settings > AI Access (#221): MCP tokens (value shown once), copy-ready client config, last used, activity log |
| `src/components/Workspace/SharingDialog.tsx` | Vault sharing panel: invite by email, per-member roles, leave (#55) |
| `src/components/Workspace/LinkedFilesDialog.tsx` | Linked files panel: link a URL, read-only viewer, per-user annotations (#60-64) |
| `src/lib/periodic.ts` | Periodic notes (#240): daily/ISO-weekly/monthly titles, their folders and default templates |
| `src/lib/templates.ts` | Note templates: Templates-folder discovery, {{date}}/{{time}}/{{title}} substitution, default daily template |
| `src/lib/export.ts` | Note export (#152): front-matter strip, standalone HTML via the preview's markdown pipeline, vault zip, print-to-PDF |
| `src/lib/zip.ts` | Dependency-free store-only ZIP writer (CRC32) used by the client-side vault export |
| `src/lib/checklist.ts` + `src/components/Sidebar/GettingStarted.tsx` | First-launch checklist (#447): started when a new account's first vault is seeded, ticked from App (create, link, graph, palette), localStorage per device |
| `src/lib/importNotes.ts` | Import of existing Markdown (#451): plans notes from a picked folder (keeps structure, skips hidden app folders) or loose .md files; App creates them through the vault's encryption |
| `src/lib/welcome.ts` | Sample notes seeded into a new account's first vault (onboarding) |
| `src/lib/version.ts` | App version (`APP_VERSION`, from package.json) and `assessHealth`: classifies the server as ok / unreachable / version-mismatch from `/health` |
| `src/lib/connection.ts` + `useServerStatus.ts` | Server-status wording (`describeServerStatus`) and the polling hook that feeds the connection banner |
| `src/lib/session.ts` | `restoreFailureAction`: decides whether a failed session restore waits (server down/5xx) or signs out (401/403/404) |
| `src/components/ConnectionBanner.tsx` | Persistent "server unreachable / version mismatch" banner and the full-screen `ServerUnavailable` state (session is kept, not signed out) |
| `src-tauri/capabilities/` | Tauri v2 permission capabilities (window controls) |

### Infrastructure
| Path | Contents |
|---|---|
| `scripts/dev-web.sh` / `scripts/dev-app.sh` | One-command dev startup (infra + backend + web/native UI); share `scripts/_stack.sh` |
| `.devcontainer/` | Dev container: Go + Node + Postgres/Redis sharing the dev container's network (`NEXUS_DEVCONTAINER=1` makes `_stack.sh` skip host Docker) |
| `VERSION` | Single source of truth for the release version (pre-1.0 semver); `scripts/set-version.sh` syncs it into package.json, tauri.conf.json, Cargo.toml + lockfiles |
| `CHANGELOG.md` | Release notes per version |
| `docker-compose.yml` | Production stack: required secrets (no defaults), only the web UI published, pinned images, memory limits |
| `docker-compose.monitoring.yml` | Optional Prometheus + Grafana overlay for the production stack (loopback-only ports) |
| `.env.production.example` | Template for the production `.env` (the REQUIRED secrets) |
| `docker-compose.dev.yml` | Development stack with hot reload (the packaged app only takes MinIO from it) |
| `docker-compose.app.yml` | The packaged app's own Postgres + Redis (project `nexusnotes-app`, ports 5433/6380, per-install passwords) (#277) |
| `.github/workflows/validate.yml` | CI pipeline: lint, test, build |
| `.github/workflows/release.yml` | Release on a `v*` tag (#557): builds the Windows installers (sidecar bundled) and publishes them with `SHA256SUMS.txt` as a GitHub release; run by hand = dry run, no release |
| `db/migrations/` | Shared SQL migrations |

## 8. Conventions & gotchas

- Go services follow standard project layout: `cmd/` for entry points, `internal/` for private packages.
- PostgreSQL is the primary data store; Redis for caching and WebSocket session state.
- MinIO provides S3-compatible attachment storage — accessed via standard AWS SDK.
- Checksums are SHA-256, computed server-side — never trust client-provided checksums.
- MCP API tokens (`nn_…`, #221) never reach `protectedMux`: `middleware.Auth` serves them from the `mcpRead` / `mcpWrite` allowlists in `cmd/server/main.go`. Adding a route there exposes it to AI clients; note writes from a token are refused in e2ee vaults (`mcpWriteDenied`).
- WebSocket connections are authenticated with a short-lived, single-use ticket from `POST /api/ws/ticket` (never the JWT in the URL), and the Origin must be on the same allowlist as CORS.
- All timestamps are UTC, stored as `TIMESTAMPTZ` in PostgreSQL.
- Note content is stored in PostgreSQL (not as files on disk), encrypted at rest by `NoteRepo` (versions too): never read or match `notes.content` / `note_versions.content` in SQL, always go through the repository.
- Trashed notes (#569) keep their row, only marked as trashed: every live read of notes must leave them out (lists, get-by-id, search, links, tags, stars, attachments). Only `repository/note_trash.go` reads trashed notes; a new query that forgets the filter leaks the trash.
- Vault paths use forward slashes regardless of client OS.
- The packaged app owns its backend: `src-tauri/src/lib.rs` runs `supervise_backend` on a background thread (reuses a healthy :8080 backend without touching Docker, warns the UI via the `backend-exposed` event when that backend is reachable from the network, otherwise waits for Docker and starts the sidecar; a watchdog restarts a sidecar that fails 3 health checks in a row, with backoff). Never block Tauri's `setup` on Docker or the backend. The sidecar gets a per-install JWT secret (`jwt-secret` in the app's local data dir, `load_or_create_secret`) — never hardcode one. The same goes for its database and Redis passwords (`db-password`, `redis-password`): the app re-keys the Postgres role on every start and copies a pre-#277 install's notes out of the shared dev database once (`migrate_legacy_database`).
- The frontend must not treat an unreachable or failing server as "signed out": only an explicit rejection (401/403, or 404 = account gone) clears the session — see `restoreFailureAction` in `src/lib/session.ts`.
- Reduced motion only goes through `useReducedMotion` in `src/lib/motion.ts` (`data-rm` on `<html>` + framer's `skipAnimations`). Never add a bare `@media (prefers-reduced-motion)` rule: the in-app "Full" choice must be able to override the OS, because Windows reports reduced motion whenever its own animations are off.
- User data is encrypted at rest with `DATA_ENCRYPTION_KEY` (`internal/fieldcrypt`); the backend refuses to start without it. Dev scripts keep it in the repo-root `.env` (generated on first run), the packaged app in `data-encryption-key` in its local data dir. Since #277 they no longer share a database (the app copied the old shared one once), but notes copied from the dev database are only readable if the keys matched. Never replace a key: move it to `DATA_ENCRYPTION_OLD_KEYS`. A repository that starts encrypting a new column must also add it to `encryptedColumns` in `internal/repository/backfill.go`, or existing rows stay plaintext.
- Never spread a byte array into a function call (`String.fromCharCode(...bytes)`): it throws `RangeError` from ~150 KB. Use `bytesToBase64` / `base64ToBytes` from `desktop/src/lib/crypto.ts`.
