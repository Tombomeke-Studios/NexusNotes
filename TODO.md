# NexusNotes - TODO

Single source of truth for all planned work. Each item should link to a GitHub issue.
Feature groups map to Git branches. Completed items are moved to the Done section at the bottom.

Primary focus: desktop application (Tauri + React) and its backend (Go sync service).

---

## Sprint 1 (from 2026-10-15) - client requirements R1-R8

> Agreed between the client and the middleman. Each line is one branch and one PR; a PR
> ticks only its own line. Merge order matters where two lines touch the same files.

### Desktop developer (in order)
- [x] `fix/graph-link-contrast`: visible graph links, zoom bar, link-style toggles (#543)
- [ ] `fix/legal-links-desktop`: policy-page links open in the packaged app, bundled `/legal/` pages only (#544)
- [x] `feature/vault-lock`: lock an encrypted vault manually and auto-lock it when idle (#545)
- [x] `feature/e2ee-share-warning`: warn before inviting someone to an encrypted vault (#546)
- [x] `feature/find-replace`: Ctrl+F find and replace in the open note (#547)
- [x] `feature/link-autocomplete`: autocomplete wiki-links while typing `[[` (#548)
- [ ] `feature/server-url`: server URL field, default unchanged, no CSP change in this sprint (#500, #504)

### Backend and data developer (in order)
- [x] `test/email-normalisation`: acceptance tests for email normalisation, then close (#342)
- [x] `feature/export-attachments`: include attachments in the vault export (#550)
- [x] `feature/import-attachments`: import non-markdown files as attachments; merges before `feature/vault-lock` (#551)
- [x] `fix/no-store-api`: `Cache-Control: no-store` on authenticated API responses (#553)
- [x] `fix/mcp-origin`: check the Origin header on the MCP HTTP transport (#556)
- [x] `test/mcp-client`: MCP client tests and a full-flow integration test (#552)
- [x] `feature/version-paging`: paginate the version history, History panel loads more on scroll (#555)
- [x] `ci/release-workflow`: Windows installer and checksums on version tags, unsigned until #529 (#557)
- [x] `feature/e2ee-drafts`: encrypted local drafts in encrypted vaults; starts after `feature/vault-lock` merges (#549)

### Sprint 2 candidates (agreed)
- [ ] Offline read access first: it gates opening registration (#227)
- [ ] Click-to-load remote images, no `https:` in `img-src` (#519)
- [ ] Invite-only registration (#521), drop Redis from production (#514)
- [x] Navigate to `[[Note#Section]]` across notes, and `[[#Section]]` within one (#558)
- [ ] Serve admin stats on the internal metrics listener (#554)

### Scout findings (approved by the client and the middleman)
- [x] `fix/task-toggle`: ticking a checkbox in reading view can toggle the wrong line; backend and data developer, after #342 (#560)
- [x] `fix/embed-ghost-links`: attachment embeds create ghost links in the graph; backend and data developer (#565)
- [x] Case-insensitive unique note titles, inside `feature/import-attachments` (#567)
- [x] `fix/sync-event-handling`: one PR, one commit per bug; desktop developer, after `feature/vault-lock` (#561, #562, #563)
- [x] `fix/delete-confirm`: confirm before deleting with the Delete key or a multi-select; desktop developer, after `fix/sync-event-handling` (#568)
- [x] `fix/delete-confirm-polish`: delete dialog follow-ups: a 404 counts as deleted, untitled notes, listed titles, red button, error wording; desktop developer (#586)
- [x] `fix/graph-narrow-toolbar`: in a narrow graph pane the toolbar moves below the search box and the tip below both; desktop developer, after `fix/sync-event-handling` (#580)
- [x] `fix/graph-folder-colours`: each folder gets its own colour-blind-safe graph colour, assigned per vault in sorted order; desktop developer (#593)
- [x] `fix/graph-tip-placement`: compact graph tip, and the graph fits into the space the top and bottom chrome leave free; desktop developer (#594)
- [x] `fix/idle-and-toast-polish`: a postponed auto-lock backs off instead of saving every 15 s (#603); the import progress toast turns into the summary (#604)
- [ ] `fix/rename-echo`: tag rename and note moves go through the save path; backend and data developer, after `feature/e2ee-drafts` (#564)
- [x] Sprint 2: Trash with 30-day restore, first after offline (#569) — backend (`feature/trash-backend`: trash/restore/purge API, retention job, MCP delete trashes) and desktop (`feature/trash-desktop`: delete moves to the Trash, Trash panel, sync events, conversion refusal)
- [x] Outline panel works in the source-only view and targets the clicked heading (#610)
- [x] Sprint 2: links to attached files save the file instead of creating an empty note (#566)
- [ ] Sprint 2: update links on rename (#570), editor basics after a keymap decision (#571), rename folders and Move to… (#573)
- [x] `feature/editor-basics`: Enter continues lists, tasks and quotes; Tab / Shift+Tab indent; Ctrl+B bold, Ctrl+I italic, Ctrl+K link; the sidebar toggle moved to Ctrl+Shift+B and keeps Ctrl+B outside the editor (#571)
- [x] `feature/spell-check`: Check spelling toggle in Settings > Appearance, off by default (#572)

---

## `feature/desktop-redesign` - Workspace redesign (NexusNotes Redesign.dc.html)

> Full desktop UI overhaul implementing the approved Claude Design mockup
> (`NexusNotes Redesign.dc.html`): darker shell, activity rail, tabbed editing,
> right-hand context panel, unified command palette, daily notes, and settings.

- [x] Add design tokens and global shell styles for desktop redesign (#93)
- [x] Redesign authentication screen (#94)
- [x] Build workspace shell: top bar, activity rail, resizable side panels (#95)
- [x] Rebuild left panel: file tree, tag chips, filter and sort popover, vault search (#96)
- [x] Add note tab bar with multiple open notes and graph tab (#97)
- [x] Redesign editor: mode switcher, draggable split view, restyled preview (#98)
- [x] Add right panel with Outline, Links, and Info tabs (#99)
- [x] Unify command palette and quick switcher with command mode (#100)
- [x] Add daily notes calendar popover and Ctrl+D shortcut (#101)
- [x] Add vault switcher menu and note context menu (#102)
- [x] Add settings modal with appearance, sync, and shortcuts tabs (#103)
- [x] Convert graph view to a workspace tab with redesigned styling (#104)

---

## `fix/production-hardening` - Production hardening (#264)

- [x] Production compose: fail fast on unset secrets, remove weak defaults, publish only public ports, pin images, resource limits (#326)
- [x] Sync service image: non-root user, HEALTHCHECK, `/ready` endpoint that pings Postgres (Redis is unused), keep `/metrics` internal (#327)
- [x] Auth config: minimum JWT secret length, pin HS256, require the Bearer scheme and a minimum length for the admin token (#328)
- [x] Tauri: strict webview CSP and a shell capability limited to the sidecar (#329)
- [x] Web UI: send the same Content Security Policy from nginx (#382)
- [x] Tauri supervisor follow-ups: no compose polling while a foreign backend is healthy, handle `RunEvent::Exit`, re-check shutdown after spawn, restart on failing health (#330)
- [x] CI: build both Dockerfiles so an unbuildable image is caught (#331)
- [x] Graceful shutdown: drain the WebSocket hub, per-route write deadlines (#332)
- [x] Run and document the chaos experiments (Postgres restart mid-sync, Redis loss, sidecar crash) (#333)
- [x] Retry pending saves as soon as the server is reachable again (#477)
- [x] Migrate the packaged app's database password without losing data (#277)
- [x] Dev scripts: random JWT secret and localhost-only binding, like the packaged app (#334)
- [x] `BIND_ADDR`: refuse a value that is set but lists no addresses (today it falls back to all interfaces) (#335)
- [x] Packaged app supervisor: do not reuse a foreign backend on :8080 that listens on all interfaces (#336)
- [x] Linked-file fetches: limit concurrent fetches; decide whether `::ffff:0:0/96` counts as private (#337)
- [x] Sweep orphaned attachment files from object storage (#316)
- [x] DB-backed tests for `RefreshRepo.Rotate` (rollback, double rotate, concurrent rotate) (#338)
- [x] Fix the web UI Docker image build (#339)

---

## `feature/encryption-at-rest` - Server-side encryption at rest (#352)

> User data must not be readable from the database. Field-level AES-256-GCM with a
> server-held data key, always on, under E2EE by default (`feature/e2ee-default`).

- [x] Add field-level encryption with a required server data key (#353)
- [x] Encrypt note content and note versions at rest (#354)
- [x] Encrypt vault names, linked files, annotations, display names and device names at rest (#355)
- [x] Encrypt email addresses at rest with a blind index for lookups (#356)
- [x] Encrypt existing rows on startup (backfill) (#357)
- [x] Encrypt attachment files at rest in object storage (#358)
- [x] Serialise concurrent migration runs (fresh-database CI race) (#368)
- [x] Keep note content in the search index encrypted at rest: encrypted volume, out of backups, rebuilt on startup (#365)

---

## `feature/e2ee-default` - End-to-end encryption by default (#359)

> New vaults are end-to-end encrypted by default; turning it off is possible after a
> clear warning. Every vault is encrypted at rest regardless (#352). Supersedes #349.

- [x] Default new vaults to end-to-end encryption and warn when it is turned off (#360)
- [x] Encrypt attachment bytes on the client before upload (#238)
- [x] Let owners convert a standard vault to end-to-end encryption (#361)
- [x] Encrypt note titles, folder paths, tags and aliases on the client in e2ee vaults (#362)
- [ ] Share end-to-end encrypted vaults with per-user key exchange (#363)
- [x] End-to-end encrypt linked files and their annotations (#364)
- [x] Seal existing linked files when a vault becomes end-to-end encrypted (#410)

---

## `feature/backend-scalability` - Backend scalability (#265)

> Complements `feature/db-performance` (#220).

- [x] Search fallback: `EXISTS` for tags/aliases (#354); a trigram/full-text index on content is no longer possible, as content is encrypted at rest
- [x] Paginate or slim the note list (#461)
- [x] Cap and prune `note_versions` (keep the newest 50 per note) (#387)
- [x] Indexing worker queue with retry and shutdown drain; one shared helper (#401; the shared doc builder came with #365)
- [x] WebSocket hub: resync/evict slow clients, close `Send` on unregister, document or remove the single-instance limit (#388)
- [x] Rate limiter: periodic purge and trusted-proxy client IP (#373)
- [x] Distinguish not-found from database errors in handlers (#386)
- [x] Search fallback: honour `tag` when `q` is set and do not return unfiltered notes when both are empty (#385)
- [x] Vault update: answer 404 when no row matched instead of 200 (delete done in #290) (#384)
- [x] Test the `/api/auth/me` failure path (500 vs 404) (#374)

## `feature/frontend-quality` - Frontend quality (#266)

- [ ] Decompose `App.tsx` into hooks (`useNoteSave`, `useTabs`, `useVaults`, `useStars`, `useCloseGuard`, ...) and `Workspace` / `ModalHost` components
- [x] Tests for `lib/sync.ts` (fake WebSocket + timers) and the save/decrypt/encrypt paths (#466)
---

- [x] Stars: cancel the load effect on logout; drain legacy pins only after the POSTs succeed (#377)
- [x] E2E: replace `waitForTimeout` waits with real signals (the two left are deliberate: proving nothing happens, and a push with no visible effect)
- [x] Settings: show the app and server versions instead of a hard-coded string (PR #255)
- [x] Remark plugins: replace `push(...expand())` spreads with loops (overflow on pathological text nodes) (#376)
- [x] Attachment download chip: delay `revokeObjectURL` so WebKit downloads are not cancelled (also the account and vault exports) (#392)
- [x] Two windows refreshing at once trip refresh-token reuse detection; add a cross-window lock or a short grace period (#393)

---

## `feature/design-polish` - Design polish (#267)

> Measured on the running UI: `--text-muted` 3.36:1, `--text-faint` 2.46:1, `--text-ghost` 1.80:1 on the base
> surface (4.5:1 needed) and a 1.71:1 focus ring (3:1 needed). Overlaps #217 / #236.

- [x] Raise muted text tokens and the focus ring to accessible contrast, keeping the Catppuccin identity (#313)
- [ ] Move the 105 hard-coded hex literals to tokens; add z-index, spacing, type and radius scales; drop legacy aliases
- [x] Markdown syntax highlighting in the editor source pane (#472)
- [x] Graph view: fit to view on open, legend (folder colours, unresolved node), higher-contrast labels, token colours, keyboard/list alternative, graph controls in the right panel (#470)
- [x] Composed empty states with a call to action; skeleton loaders instead of spinners
- [x] Button press feedback, `tabular-nums` counters, `text-wrap: balance/pretty`, one overlay enter/exit motion pair, OS `prefers-reduced-motion` for infinite loops (#468)
- [x] Dialog focus trap and focus return audit; skip link

---

## `feature/release-readiness` - Release readiness toward 1.0 (#268)

- [x] README rewrite around what ships, hero image and screenshots, docs index (#474)
- [x] `docs/brand.md`: name spelling, tagline, palette, logo rules; check the Tauri icons against the logo (#475)
- [x] CHANGELOG: date 0.5.0 and add compare links (links resolve once v0.5.0 is tagged)
- [x] API stability promise for the pre-1.0 window
- [x] Backup/restore and upgrade guide for self-hosters
- [ ] Signed installer and an update path (moved to `feature/release-pipeline`)
- [x] Cut or mark the mobile app and web clipper as post-1.0 (also the MCP and GitHub services, which do not exist yet; Redis documented as unused)

---

## Hosted service and desktop-only product (docs/hosted-service.md)

> Decision record: [docs/hosted-service.md](docs/hosted-service.md). Desktop only; the same
> installer talks to the maintainer's hosted server or to a self-hosted Docker stack.
> Order: server URL (closed-beta form) → deep links → remove sidecar → hosting → offline →
> release pipeline → legal. Rust transport follows the beta; it gates unlocking the field.

### `docs/hosted-service` - Documentation (this branch)

- [x] Write the decision record `docs/hosted-service.md` (#495)
- [x] Drop the mobile app and web clipper from README and architecture docs (#496)
- [ ] Rewrite deployment.md and security.md for the final topology as each step below lands (#497)
- [ ] Document that self-hosters build the app with their own origin until `feature/rust-transport` unlocks the server field (#498)
- [ ] Update the codebase map in CLAUDE.md when files are removed or added (#499)

### `feature/server-url` - Configurable server URL, closed-beta form

- [ ] Settings/login: server URL field with the hosted API as default, validated and stored in app data (#500)
- [ ] Pin `connect-src` (and `devCsp`) to the hosted API origin (`https` + `wss`) and lock the field in the beta build (#501)
- [ ] Accept the Tauri origin (`http://tauri.localhost`) or a missing Origin in the CORS and WebSocket allowlists (#502)
- [ ] Version check against the configured server (extends `assessHealth`), with a support-window policy for old clients (#503)
- [ ] Use the configured origin for the WebSocket ticket and sync client (#504)

### `feature/email-deep-links` - E-mail links without a web UI

- [ ] Register `nexusnotes://` with the Tauri deep-link and single-instance plugins (Windows installer registration) (#505)
- [ ] Static `/open` page on the reverse proxy: reads the URL fragment, builds the deep link; `Referrer-Policy: no-referrer`, strict CSP, `Cache-Control: no-store` (#506)
- [ ] Mail templates: HTTPS link with the token in the fragment plus a copyable code; link carries the server origin (#507)
- [ ] App flows for verify e-mail, reset password and cancel deletion (no sign-in needed), confirming a server origin that differs from the configured one (#508)
- [ ] Tests for token handling and origin mismatch (#509)

### `refactor/remove-sidecar` - Thin client (only after `feature/server-url` works end to end)

- [ ] Remove the sidecar, backend supervisor, per-install secrets and `docker-compose.app.yml` from the packaged app (supersedes #243, #277) (#510)
- [ ] Remove the web-UI container (`desktop/Dockerfile`, nginx) from `docker-compose.yml`; keep a reverse proxy for TLS routing `/api`, `/ws` and (self-hosted only) `/mcp` (#511)
- [ ] Adjust CI image builds and the Docker-images job in `docs/deployment.md` (#512)
- [ ] Keep `dev-web.sh` and the Playwright e2e as a test harness only; stop documenting the browser as a way to use the app (#513)
- [ ] Drop Redis from the production stack (documented as unused) (#514)
- [ ] Remove the web-bound cookie-consent banner and the browser-only `legal` pages from the app bundle once the pages have their public home (#515)

### `feature/rust-transport` - Network through Rust (Decision C2; follows the closed beta)

- [ ] Spike: runtime scope of the Tauri HTTP plugin, WebSocket and upload streaming over IPC, Origin seen by the server (#516)
- [ ] Transport interface behind `api.ts` and `sync.ts` (browser harness keeps plain `fetch`) (#517)
- [ ] Rust REST and WebSocket transport limited to the user-confirmed server origin (#518)
- [ ] Remove `https:` from `img-src`; load remote images only after a click, via Rust or the server (#519)
- [ ] Unlock the server-URL field for self-hosters; webview CSP `connect-src 'self' ipc:` (#520)

### `feature/public-hosting` - Running the hosted instance

- [ ] Invite-only registration (operator-created invites) for the closed beta (#521)
- [ ] Per-account quotas: storage, vaults, attachments; a way to revoke or ban an account (#522)
- [ ] Reverse proxy or tunnel with TLS, `TRUSTED_PROXIES`, `/mcp` not exposed in the beta (#523)
- [ ] Encrypted off-site backups, a timed restore test from a clean machine, `DATA_ENCRYPTION_KEY` custody and recovery rehearsal (#524)
- [ ] Transactional mail provider with SPF, DKIM and DMARC on the service's own domain (#525)
- [ ] Monitoring and an alert path for the home server (#526)
- [ ] Harden the home server: host firewall allowing only the proxy or tunnel, automatic OS security updates, no other service reachable from the internet (Postgres, MinIO, Meilisearch, metrics and admin stay on the internal network), SSH key-only or closed, separate low-privilege service user, disk encryption (#527)

### `feature/release-pipeline` - Signed installer and updates

- [ ] Start the code-signing certificate application now (validation takes calendar time) (#528)
- [ ] Signed installer; no SmartScreen warning (#529)
- [ ] Tauri updater with a manifest that does not depend on the home server (supersedes the item in `feature/tauri-native`) (#530)

### `docs/legal-launch` - Legal and go/no-go

- [ ] Decide where the promotion site, legal pages and downloads are hosted (deferred until the apps are finished) (#531)
- [ ] Move the legal templates out of `desktop/public/legal/` to their public home on fixed versioned URLs; server exposes the URLs to clients (#532)
- [ ] Legal review including who the data controller is (person or registered business) and whether paid plans change that (#533)
- [ ] Data-breach and data-subject-request procedures (#534)
- [ ] Walk the go/no-go list in `docs/hosted-service.md` §6 before opening registration (#535)
- [ ] Ownership and licensing review (`docs/hosted-service.md` §9): is PolyForm Shield enough for "modify allowed, no resale, no claiming it as theirs", who is the named rights holder (#536)
- [ ] Legal review questions: copyright in largely AI-generated code and its effect on "all rights" and dual licensing; decide licence, branding and contribution model before forks or outside contributions appear (existing copies cannot be re-licensed) (#537)
- [ ] Update the legal pages to name the maintainer as rights holder: `Copyright (c) 2026 Tom Dekoning, Tombomeke Studios` (`LICENSE` Required Notice done; pages need the legal review first) (#538)
- [ ] Write a branding policy (name and logo for forks) in `docs/brand.md` and the README licence summary, including what self-hosters may and may not do (#539)
- [ ] Write the CLA (relicensing and assignment-friendly, not only a DCO), update CONTRIBUTING.md; no outside merges to core until it exists (#540)
- [ ] Ship a third-party licence list with the installer (#541)

---

## Reported issues (triage) - not yet started

> Raised during use. Each has a GitHub issue; promote into a feature branch when picked up.

- [x] Add "New note" to the folder right-click context menu (#246)
- [x] Top search bar jumps right when clicked (#345)
- [x] Three or more dashes are invisible in the editor (font ligatures) (#346)
- [x] Graph keeps highlighting a note after its tab is closed (#347)
- [x] Long tag names overflow the sidebar tag panel; tag list has no height limit (#348)
- [x] New vaults are not end-to-end encrypted by default (decide: default-on vs. keep opt-in) (#349)

> Already tracked elsewhere: a "Getting Started" example vault on first run lives in
> `feature/onboarding`; inline images (`![[image.png]]`) and drag-drop image upload
> live in `feature/attachments` and `feature/editor-enhancements`.

---

## `feature/devcontainer` - Reproducible dev environment

> A dev container so setup no longer depends on the machine (toolchain drift caused a
> Windows `dlltool` build failure on a second machine).

- [x] Add a dev container (Go, Node, Postgres, Redis) that runs `dev-web.sh` out of the box (#250)
- [x] Install Claude Code automatically in the dev container and keep its (and `gh`'s) login across rebuilds (#344)
- [x] Vite picks up file changes in the dev container on a Windows host (polling) (#367)

---

## `feature/graph-view` - Graph view (2D and 3D interactive knowledge map) (#216)

> Notes are rendered as nodes, wiki-links as directed edges. The graph view is one of
> the most differentiating features of the application and must perform well at scale.
> Both a 2D force-directed layout and a 3D orbit view are in scope.

### Library and rendering strategy

- [ ] Install `react-force-graph` (wraps D3-force for 2D) and `react-force-graph-3d` (wraps Three.js/WebGL for 3D); both share the same API and allow mode toggling
- [ ] Use WebGL rendering for all graph modes; SVG is not acceptable above 500 nodes
- [x] Wrap `graphData` in `useMemo` to prevent unnecessary simulation restarts on re-render
- [ ] Offload D3 force simulation to a Web Worker for graphs exceeding 1000 nodes to keep the UI thread responsive
- [ ] Pre-compute graph node and edge data server-side via `GET /vaults/:id/graph`; the client renders only, it does not compute

### 2D force-directed view

- [x] Render each note as a circular node and each `[[link]]` as a directed edge (arrows since #407)
- [x] Scale node size by connection count so hub notes are visually prominent
- [x] Assign node colour by folder using a curated, distinct colour palette
- [x] Support zoom via scroll wheel, pan via drag, and view reset via double-click (#407)
- [x] Allow individual node dragging; pin nodes in place after manual repositioning (#407; Re-center releases pins)
- [x] On node click, open the corresponding note in the editor with a slide transition (opens the note; no slide transition)
- [x] On node hover, display a floating tooltip showing title, tags, last updated, and link count (#407)
- [x] On node hover, highlight connected nodes and edges; dim all others
- [x] Render orphan nodes (no inbound or outbound links) in a visually distinct colour
- [x] Show unresolved wiki-links as dashed ghost nodes and dashed edges; clicking a ghost creates the note (#147)
- [x] Add a search field inside the graph panel; on match, highlight the node and fly the camera to it (#146)

### 3D orbit view

- [ ] Provide a 2D/3D toggle button with an animated transition between modes
- [ ] Support orbit by drag, zoom by scroll, and an optional slow auto-rotate
- [ ] Render nodes as spheres with glow intensity proportional to connection count
- [ ] Render edges as curved tubes with a particle flow animation
- [ ] Apply a bloom post-processing effect using Three.js `UnrealBloomPass`
- [ ] Apply a depth-of-field effect so nodes distant from the focal point are softly blurred
- [ ] Render node labels as floating HTML overlays visible only above a zoom threshold

### Local graph view (per-note)

- [x] Add a Local Graph tab in the right panel (#144)
- [x] Show the current note and all notes it links to or is linked from (1 hop by default) (#144)
- [x] Add a depth slider (1 to 4 hops) to expand the local graph outward (#144)
- [x] Update the local graph in real time as wiki-links are edited in the note (#144)
- [x] Navigate to a note by clicking its node in the local graph (#144)

### Global graph - filters and controls

- [ ] Add a filter panel supporting multiselect by tag, filter by folder, and filter by date range
- [ ] Add a colour-mode toggle: colour by folder, by tag, or by last-modified date (heat map)
- [ ] Add a physics settings panel for link distance, repulsion strength, and collision radius
- [ ] Add a minimap showing the full graph extent and the current viewport position
- [x] Add a toggle to show or hide orphan nodes
- [ ] Add cluster detection with a subtle convex hull overlay for tightly connected groups

### Performance

- [ ] Implement level-of-detail rendering: dots at low zoom, coloured circles at mid zoom, labels at high zoom
- [ ] Lazy-load node labels; render text only for nodes within the current viewport
- [ ] Benchmark target: render 5000 nodes at 60 fps on a mid-range machine
- [x] Write snapshot tests for graph data computation including nodes, edges, and orphan detection (unit tests in wikilinks.test.ts)

---

## `feature/animations-and-ux` - Animations, transitions, and micro-interactions (#217)

> The application must feel responsive and intentional. Every state change should be
> accompanied by a purposeful motion. Use Framer Motion for React-state-driven animations
> and vanilla CSS for simple hover and static effects. Animate only `transform` and
> `opacity` — never layout properties such as `width` or `height` directly.

### Setup

- [x] Install `framer-motion` as the primary animation library (#293)
- [ ] Add `AnimatePresence` with `mode="popLayout"` at the router level for page transitions
- [x] Add a `prefers-reduced-motion` media query check; disable all animations when the preference is set (#295)
- [x] Create `src/lib/motion-tokens.ts` with shared spring configurations (`snappy`, `smooth`, `bounce`) used consistently across the codebase (#294)

### Page and view transitions

- [ ] Animate sidebar collapse and expand using a spring-physics width transition
- [ ] Animate note open with a right-to-left slide combined with an opacity fade-in
- [ ] Animate note switch with a crossfade between the outgoing and incoming note
- [ ] Animate graph panel open with a scale-up combined with a blur-to-clear effect
- [x] Animate command palette open with a backdrop blur and a downward spring drop (#301)
- [ ] Animate the settings panel as a right-side sheet overlay
- [x] Animate modal dialogs with a scale from 0.95 to 1.0 plus opacity on open, reversed on close (#300)
- [x] Animate the authentication screen by staggering the logo and form elements on mount (#303)
- [x] Animate context menus and popovers with one shared enter/exit motion (#302)

### Sidebar and file tree

- [x] Animate folder expand and collapse with smooth height transitions using Framer Motion `layout` (#312)
- [ ] Animate new notes appearing in the file tree with a slide-down fade-in
- [ ] Animate note deletion by sliding the item out and collapsing its height before DOM removal
- [x] Implement a sliding background on sidebar item hover using a `::before` CSS pseudo-element (#310)
- [x] Animate the active note indicator (left border) sliding to the new position on note switch (#311)
- [ ] Animate drag-and-drop reordering with Framer Motion `layout` so items shift smoothly

### Editor

- [x] Animate the editor border with a subtle inner glow when the editor receives focus (CSS `box-shadow`) (#421)
- [x] Animate the autosave indicator with a pulse followed by a fade-out (#422)
- [x] Animate the word count in the status bar with a smooth tick on change (#423)
- [x] Animate the markdown preview toggle with a crossfade between edit and preview (#424)
- [x] Animate `[[link]]` hover previews with a fade-in and a slight upward drift (#425)
- [x] Use `scroll-behavior: smooth` for heading anchor navigation (#426)
- [x] Animate callout block borders sliding in on mount with a colour-coded glow (#427)

### Graph view animations

- [x] Fade nodes in with a staggered delay on initial graph load; start the physics simulation from the centre (#439)
- [x] Animate node hover with a spring scale from 1.0 to 1.2 and a connected-edge glow (#440)
- [x] Fly the camera smoothly to a clicked node before opening the note (#441)
- [ ] Animate the 2D-to-3D toggle by scattering nodes into z-space
- [x] Render edge particle flow using animated dashed lines or moving dot particles (#442)
- [x] Apply a slow continuous pulse to orphan nodes to draw attention (#443)
- [ ] Fade in the cluster convex hull with a gentle boundary pulse

### Toasts and notifications

- [x] Animate toast notifications sliding in from the bottom-right with auto-dismiss and a shrink exit (#429)
- [x] Flash a brief colour highlight on the note title after a successful save (#430)
- [x] Animate the sync status indicator in the status bar with a spinner during sync and a pop checkmark on completion (#431)
- [x] Drop the conflict alert banner from the top of the screen with an amber background (#432)

### Loading and skeleton states

- [x] Show animated shimmer placeholders in the sidebar while the vault is loading (#434)
- [x] Show 3 to 4 lines of shimmer text in the note area before content loads (#435)
- [x] Show pulsing placeholder circles in the graph panel before data arrives (#436)
- [x] Implement skeleton shimmer using CSS `@keyframes` only; no additional library needed (#437)

### Micro-interactions

- [x] Lift buttons by 1px on hover and deepen the shadow (CSS transition) (#304)
- [x] Push buttons down by 1px on press (#305)
- [x] Animate toggle switch thumbs with spring physics (#306)
- [x] Draw in custom checkbox checkmarks on check (#621)
- [x] Lift tag pills on hover with a shadow; trigger a brief scale bounce on click (#307)
- [x] Animate the star button fill with a pop effect (#308)
- [x] Wobble the vault lock icon briefly on lock and unlock events (#309)
- [ ] Animate the encrypted vault icon with a key-turn effect when the passphrase is entered

### CSS design system additions

- [x] Define CSS custom properties: `--transition-snappy`, `--transition-smooth`, `--easing-spring` (#297)
- [ ] Structure CSS using `@layer` with layers: `reset`, `tokens`, `base`, `components`, `utilities`, `animations`
- [x] Style `::selection` to match the vault accent colour (#298)
- [x] Style the scrollbar to be thin, rounded, and accent-coloured (#299)
- [ ] Implement dark/light mode by swapping CSS variables with a 200ms transition
- [x] Write tests for animation token exports and reduced-motion conditional logic (#296)

---

## `feature/onboarding` - First-run experience and discoverability (#218)

> New users should understand the application immediately without external documentation.
> The first-run experience must guide a user to their first meaningful action within
> seconds of logging in.

- [x] Auto-create a "Getting Started" welcome vault on first login; populate it with sample notes, example wiki-links, a working graph, and a daily note template (#445)
- [x] Include `Welcome.md`, `My First Note.md` (with editor tips), and `Project Ideas.md` (linked to `Welcome.md`) in the welcome vault so the graph is populated from the start (#446)
- [x] Add a first-launch checklist in the sidebar: create a note, link two notes, open the graph view, open the command palette; dismiss the checklist on completion (#447)
- [x] Add contextual tooltips for the graph view, command palette, backlink panel, and tag filter; show each tooltip once and store the dismissed state in localStorage (#448)
- [x] Include a pinned quick-start guide note in the welcome vault that can be read in under two minutes (#449)
- [x] Add empty-state illustrations for: no notes in vault, no links in graph, no search results (#450)
- [x] Add an "Import your existing notes" call-to-action on the welcome screen linking to the import wizard (#451)
- [x] Add a keyboard shortcut reference panel accessible via the `?` key or the Help menu (#452)
- [x] Write tests for welcome vault creation and checklist state persistence (#453)

## `feature/startup-performance` - Sub-second startup and runtime performance (#219)

> The application must start quickly and remain responsive as vaults grow. Tauri provides
> a significant advantage over Electron-based alternatives, but deliberate optimisation
> is required to maintain that advantage at scale.

- [ ] Benchmark startup time with 1k, 5k, and 10k notes; target is under 1 second to interactive
- [ ] Implement lazy sidebar loading: render the first 50 notes immediately and load the remainder on scroll
- [ ] Defer graph data fetch until the graph view is opened for the first time
- [ ] Defer backlink computation until a note is opened; do not precompute for all notes on startup
- [ ] Code-split heavy components (Graph, Canvas, PDF viewer) using `React.lazy` and `Suspense`
- [ ] Use `requestIdleCallback` for non-critical startup work such as search index warm-up and statistics calculation
- [ ] Profile and eliminate unnecessary React re-renders; all component props must be stable references
- [ ] Log time-to-first-note-list and time-to-interactive in development mode
- [ ] Target memory usage below 150 MB with 5000 notes loaded
- [ ] Add performance regression tests; CI must fail if the startup benchmark exceeds 2 seconds

---

## `feature/db-performance` - Database performance and indexing (#220)

> All queries must remain fast as vaults grow to tens of thousands of notes.
> The target for common read operations is under 10 ms.

### Indexing

- [x] Add composite index `notes(vault_id, updated_at DESC)` for note listing sorted by recency (#481: used by the search fallback; the note list is in path order)
- [x] Add composite index `notes(vault_id, path)` for path lookups and file tree rendering (initial schema; `(vault_id, path, id)` for paging since #461)
- [x] Add partial index `notes(vault_id) WHERE deleted_at IS NULL` to support the soft-delete pattern (not applicable: notes are deleted outright, there is no soft delete)
- [x] Add index `note_tags(tag, vault_id)` for tag filtering (not applicable: tags carry no vault column; the tag index plus the note join cover it)
- [x] Add indexes on `note_links(source_note_id)` and `note_links(target_note_id)` for backlink queries (#66)
- [x] Add GIN index on `notes(content)` using `to_tsvector` as a full-text fallback before Meilisearch is available (not possible: content is encrypted at rest, #354)
- [x] Add index `note_versions(note_id, created_at DESC)` for version history listing (#418)
- [x] Use `CREATE INDEX CONCURRENTLY` for all production index creation to avoid table locks (decided against, #481: migrations are transactional; rationale in docs/architecture.md)
- [x] Document the indexing strategy and rationale in prose in `docs/architecture.md` (no SQL/DDL in docs — CLAUDE.md §5) (#481)

### Query patterns

- [x] Remove all `SELECT *` statements; fetch only the columns required per endpoint (none left, checked for #481)
- [ ] List endpoints such as `GET /vaults/:id/notes` must never load `content`; return title, path, updated_at, and tags only
- [x] Replace all `LIMIT/OFFSET` pagination with keyset (cursor) pagination using `WHERE updated_at < :cursor ORDER BY updated_at DESC LIMIT 50` (no OFFSET queries left; the note list is keyset-paged, #461)
- [ ] Apply cursor-based pagination to: note list, version history, search results, and tag list
- [ ] Audit all N+1 query patterns and replace with JOINs or batch queries

### Connection and caching

- [x] Configure `pgxpool` with appropriate values for `MaxConns`, `MinConns`, and `MaxConnLifetime` (#481)
- [ ] Add a Redis caching layer for vault metadata, the note list per vault, and tag counts
- [ ] Invalidate the Redis cache on WebSocket sync events (note create, update, delete)
- [ ] Add `Cache-Control` headers to all read endpoints

### Version history - storage management

- [ ] Store diffs in unified diff format in `note_versions` instead of full content snapshots
- [x] Add a `version_retention_policy` column to the vaults table with `keep_count` (default 50) and `keep_days` (default 30) (#418; `keep_days` defaults to no age limit)
- [x] Add a daily background cleanup job to delete versions outside the retention policy (#418)
- [ ] Partition `note_versions` by `created_at` monthly using `pg_partman` once the row count exceeds 500k
- [x] Add a `GET /vaults/:id/storage-stats` endpoint returning note count, total content size, and version count (#481)

### Tests

- [x] Test keyset pagination correctness including ordering and cursor edge cases (#461)
- [x] Test the version retention cleanup job (#418)
- [x] Benchmark the note list endpoint; it must handle 10,000 notes per vault in under 50 ms (#481: 16 ms for all 10,000, under 1 ms per page)

---

## `feature/vault-file-linking` - Link existing files and documentation into a vault

> Users can reference existing local files, URLs, and GitHub files from within a vault
> without copying or rewriting their content. The original files remain in place — the
> vault stores a reference only.

- [x] Add `linked_files` table (`id`, `vault_id`, `display_name`, `source_type` [`local_path`/`url`/`github_path`], `source_ref`, `read_only`, `created_at`)
- [x] Add `POST /vaults/:id/links` to register a linked file reference
- [x] Add `GET /vaults/:id/links` to list linked files in a vault
- [x] Add `DELETE /vaults/:id/links/:link_id` to remove a link
- [x] Show linked files with a distinct chain-link icon (in a per-vault Linked Files panel)
- [x] Open linked files read-only with a "Linked — original not modified" notice
- [x] Support linking raw URLs; fetch on open through a server-side proxy (avoids CORS)
- [x] Allow personal annotations on top of a read-only linked file; store them separately so syncing the source never overwrites them (#64)
- [x] Write unit tests for the linked_files handler (source-type validation); repo verified live over HTTP
- [ ] Add a "Link existing file" entry to the sidebar context menu accessible via `Ctrl+Shift+L` (#241)
- [ ] Support linking local filesystem paths using the Tauri `fs` API; read the file on open — native app only
- [ ] Support linking an entire local directory: scan recursively for `.md` files, display as a virtual folder, auto-update on add/remove (#60) — native app only
- [ ] Watch linked local paths with Tauri `fs.watch`; refresh the sidebar entry and editor on disk change (#61) — native app only
- [ ] Add a "last synced" timestamp and a manual "Sync now" button on each linked file entry (#62) — native app only
- [ ] Show a visual indicator when on-disk content has changed since the last read (#63) — native app only
- [ ] Support linking GitHub file paths using the existing GitHub connection when available (#241)

> Native-filesystem items (#60/#61/#63, local paths, Sync-now) run only in the packaged
> Tauri app (`isTauriWindow===true`); the web/CI harness can't exercise them, so they're
> left for verification on the real desktop build. The URL/annotation foundation (#64) is
> merged and verified.

---

## `feature/mcp-server` - NexusNotes MCP server (#221)

> A first-class Model Context Protocol server that lets Claude, Codex, Cursor, and any
> MCP-compatible AI client read, search, create, and update notes — just like the
> Obsidian MCP, but built natively into NexusNotes. See `docs/mcp.md` for the full design.

### Core server (Go - new service `services/mcp-service/`)

- [x] Write `docs/mcp.md` covering architecture, the tools list, the auth model, and the E2EE interaction model (updated with the token model in #483)
- [x] Scaffold `services/mcp-service/` as a standalone Go service supporting JSON-RPC 2.0 over stdio and Streamable HTTP (MCP spec 2025-11-25) using `modelcontextprotocol/go-sdk` (#485)
- [x] Add `mcp-service` to `docker-compose.yml` and `docker-compose.dev.yml` (#485: in production routed by the reverse proxy at `/mcp` on self-hosted stacks only, not exposed on the hosted instance during the closed beta; in development run it with `go run`, the dev compose file only holds infrastructure)
- [x] Implement the MCP handshake: `initialize`, capability negotiation, `initialized` (#485, through the SDK)

### Authentication and security

- [x] Add `mcp_tokens` table with columns: `id`, `user_id`, `token_hash`, `name`, `scopes`, `last_used_at`, `created_at` (#483)
- [x] Add `POST /settings/mcp-tokens` to generate named API tokens scoped to read-only or read-write (#483: `POST /api/mcp-tokens`)
- [x] Add `DELETE /settings/mcp-tokens/:id` to revoke a token (#483: `DELETE /api/mcp-tokens/:id`)
- [x] Add a token management page in the desktop settings (#487)
- [x] Authenticate every MCP request via Bearer token in the Authorization header (#483, #485)
- [x] Add `mcp_audit_log` table with columns: `token_id`, `tool`, `args_summary`, `timestamp`; log every AI action (#483)
- [x] Rate limit MCP endpoints to 60 tool calls per minute per token (#483)

### MCP tools

- [x] `list_vaults` - list all vaults accessible to the token (name, id, encryption status) (#485)
- [x] `list_notes` - list notes in a vault or folder returning title, path, updated_at, and tags; never returns content (#485; tags via `list_tags`)
- [x] `read_note` - read the full content of a note by path or ID; encrypted vaults return metadata and the encrypted blob only (#485; encrypted vaults are refused with an explanation)
- [x] `search_notes` - full-text search across a vault; delegates to Meilisearch for standard vaults (#485)
- [x] `create_note` - create a new note with title, path, content, and optional tags (#485)
- [x] `update_note` - update note content using append, prepend, or full replace mode (#485)
- [x] `delete_note` - soft-delete a note; requires an explicit `confirm: true` parameter as a safety guard (#485; notes have no soft delete, so the description says it is permanent)
- [x] `get_backlinks` - return all notes that link to a given note via wiki-links (#485)
- [x] `get_graph` - return graph nodes and edges for a vault (#485)
- [x] `list_tags` - return all tags in a vault with note counts (#485)
- [x] `get_daily_note` - get or create the daily note for today (#485)
- [x] `append_to_note` - append a text block to an existing note; non-destructive write (#485)

### MCP resources

- [x] Expose vault structure as MCP Resources using the URI scheme `nexusnotes://vault/:id/note/:path` (#489)
- [x] Implement `resources/list` so AI clients can browse the vault file tree (#489)
- [x] Implement `resources/read` so AI clients can read a note by URI (#489)

### MCP prompts

- [x] Implement MCP Prompts (`prompts/list`, `prompts/get`): expose reusable prompt templates — `summarize_note`, `extract_tasks`, `daily_reflection` — that AI clients can invoke with vault context (#489)
- [x] Each prompt accepts typed arguments (e.g., `vault_id`, `note_id`) and returns a rendered messages array ready to send to the LLM (#489)

### Desktop integration

- [x] Add an "AI Access" section in settings showing active tokens and the audit log (#487)
- [x] Add a "Copy MCP config" button that generates the JSON snippet for `claude_desktop_config.json`, Cursor settings, and similar clients (#487)
- [x] Add an in-app indicator showing when a token was last used (#487)
- [x] Write unit tests for all MCP tool handlers (#485)
- [x] Write an integration test covering the full flow: connect via config, `list_vaults`, `read_note` (#552)

---

## `feature/tauri-native` - Tauri native desktop wrapper (#222)

- [x] Bundle the Go backend as a Tauri sidecar so the packaged app starts Docker infra + backend automatically (#243)
- [ ] Add Tauri wrapper for native desktop app (#31)
- [ ] Implement system tray icon with a quick-capture shortcut opening a lightweight input window in under 500 ms
- [ ] Add native OS notifications for sync events and conflicts
- [ ] Add deep-link support via the `nexusnotes://` protocol handler (moved to `feature/email-deep-links`)
- [ ] Add an auto-update mechanism using the Tauri updater plugin (moved to `feature/release-pipeline`)

---

## `feature/editor-enhancements` - Editor quality of life (#223)

- [ ] Add Vim keybinding mode (toggle in settings)
- [ ] Add `Ctrl+F` in-note search and replace
- [ ] Add `Ctrl+,` settings panel with options for theme, font size, Vim mode, and sync interval
- [x] Add `![[image.png]]` embed syntax rendering inline images from attachments
- [x] Add `[[Note name#Section]]` section anchor navigation (#558)
- [x] Add callout blocks (`> [!NOTE]`, `> [!WARNING]`, etc.) (#223)
- [ ] Add KaTeX math rendering for inline (`$...$`) and block (`$$...$$`) expressions
- [ ] Add footnote support using `[^1]` syntax
- [ ] Implement a table-of-contents panel generated from `##` headings
- [ ] Add a `[[` autocomplete popup with fuzzy search over existing notes while typing a wiki-link
- [ ] Add focus mode: hide the sidebar and status bar, centre content
- [ ] Add split-pane view to open two notes side by side
- [ ] Add word-wrap and line-length ruler settings
- [ ] Add sandboxed metadata query blocks (equivalent to `dataview`-style queries)
- [ ] Write tests for all markdown parser extensions
- [x] `feature/code-copy`: Copy button on code blocks in the reading view (#615)

---

## `feature/daily-notes-and-templates` - Daily notes and note templates

- [x] Add a daily note feature: `Ctrl+D` creates or opens a date-stamped note (shipped earlier with the calendar popover)
- [x] Add a configurable daily note template in settings (#155)
- [x] Add a template picker; templates are notes in a `Templates` folder in the vault (#155)
- [x] Add a `Ctrl+T` "Insert template" command in the command palette (#155)
- [x] Support template variables: `{{date}}`, `{{time}}`, `{{title}}` (#155)
- [x] Add periodic notes: weekly (`YYYY-Www`) and monthly (`YYYY-MM`) with separate templates (#240)
- [x] Write tests for template variable substitution (#155)

---

## `feature/full-text-search` - Full-text search (Meilisearch)

- [x] Add Meilisearch to `docker-compose.yml` and `docker-compose.dev.yml` (#81)
- [x] Index note title, content, tags, and path asynchronously on create, update, and delete; do not block the save response (#82)
- [x] Skip content indexing for encrypted vaults; index title and path only (#86)
- [x] Implement `GET /search?q=&vault=&tag=&date_from=&date_to=` (#83)
- [x] Return ranked results with context snippets per hit (#83)
- [x] Connect the `Ctrl+Shift+F` global search UI to the search endpoint (#84)
- [x] Configure fuzzy matching and typo tolerance via Meilisearch settings (#85)
- [x] Add tag-based, folder-based, and date-range filters to the search UI (#84)
- [x] Index backlinks so that searching a note title surfaces its inbound references (#88)
- [x] Write integration tests for the search indexer and search handler (#89)

---

## `feature/canvas` - Canvas (infinite visual workspace) (#224)

> An infinite 2D board where notes, images, and free-form text cards can be placed and
> connected with arrows — analogous to Obsidian Canvas.

- [ ] Design the canvas data model: `canvases` table, `canvas_nodes`, `canvas_edges`
- [ ] Add CRUD endpoints for canvases, nodes, and edges
- [ ] Build the Canvas view component in React using `react-flow` or a native SVG/canvas approach
- [ ] Add an "Open as Canvas" entry in the sidebar context menu
- [ ] Support placing existing notes as linked cards on the canvas
- [ ] Support free-form text cards and image cards
- [ ] Support drawing directional arrows between cards
- [ ] Persist canvas layout to the backend on change
- [ ] Write tests for the canvas repository

---

## `feature/graph-view-enhancements` - Merged into `feature/graph-view`

All graph work is tracked in the `feature/graph-view` branch above.
This entry is retained so that existing issue references remain valid.

---

## `feature/attachments` - Attachment upload and management

- [x] Add `POST /notes/:id/attachments` for multipart upload to MinIO (#153)
- [x] Add `GET /notes/:id/attachments` to list attachments (#153)
- [x] Add `DELETE /attachments/:id` to remove an attachment (#153)
- [x] For encrypted vaults, encrypt attachment bytes client-side before upload (#238)
- [x] Build drag-and-drop (and paste) file upload into the editor (#153)
- [x] Render uploaded images inline using `![[filename]]` embed syntax (#153)
- [x] Add an attachment panel in the editor sidebar (#238)
- [x] Write tests for the image-embed transform + an E2E drop/upload/render test (#153)

---

## `feature/offline-support` - Offline queue and deferred sync (#227)

> Now required for the hosted service (a server outage must not lock users out of their notes). Part of the go/no-go list in `docs/hosted-service.md`.

- [ ] Implement a local IndexedDB queue for edits made while offline
- [ ] Detect WebSocket disconnect and enqueue saves locally
- [ ] Replay queued edits in order against the sync service on reconnect
- [ ] Show an offline indicator in the status bar
- [ ] Write tests for offline queue flush logic

---

## `feature/github-integration` - GitHub OAuth and repository import (#228)

- [ ] Add a GitHub OAuth flow (PKCE) with a backend callback and token exchange
- [ ] Store the encrypted `access_token` in a `github_connections` table
- [ ] Build a "Connect GitHub" settings page in the desktop app
- [ ] Add `POST /github/repos/import` to start a repository import job
- [ ] Create `repo_imports` and `repo_files` tables with migrations
- [ ] Implement the initial full import: fetch `.md` files and create read-only notes
- [ ] Implement a webhook receiver at `POST /github/webhook` for push events
- [ ] Implement a configurable periodic re-sync scheduler (default interval: 1 hour)
- [ ] Show import status (active, syncing, error, paused) in the sidebar
- [ ] Add a personal annotation layer on top of read-only imported files
- [ ] Write unit tests for OAuth token exchange, the import job, and the webhook handler

---

## `feature/starred-and-recent` - Starred notes and recent files

- [x] Add a starred_notes table (per-user favourite marks) (#151)
- [x] Add `GET /notes/starred` and `POST`/`DELETE /notes/:id/star` endpoints (#151)
- [x] Show a starred notes section at the top of the sidebar; stars replace the old localStorage pins (one-time migration) (#151)
- [x] Track recently opened notes in localStorage (last 10, no backend required) (#151)
- [x] Add a collapsible "Recent files" section in the sidebar (#151)
- [x] Write an E2E test for starring, persistence across reload, and unstarring (#151)

---

## `feature/ai-intelligence` - AI and semantic intelligence (#229)

> All AI features are opt-in. Users supply their own API key (OpenAI, Anthropic, Gemini)
> or run a local Ollama model. For encrypted vaults, AI features are disabled by default
> and content never leaves the device without explicit user consent.

### Semantic and vector search (pgvector)

- [ ] Add the `pgvector` extension to the PostgreSQL Docker image
- [ ] Add `note_embeddings` table with columns: `note_id`, `embedding vector(1536)`, `model`, `updated_at`
- [ ] Build an embedding pipeline: on note save, generate an embedding via the configured model and upsert into `note_embeddings`
- [ ] Add `GET /search/semantic?q=&vault=&limit=` using cosine similarity search via pgvector
- [ ] Implement hybrid search combining Meilisearch keyword results with pgvector semantic results using rank fusion
- [ ] Support local embedding via an Ollama sidecar using `nomic-embed-text`; no API key required
- [ ] Support OpenAI `text-embedding-3-small` for cloud mode
- [ ] Write integration tests for the embedding pipeline and semantic search endpoint

### AI chat over the vault (RAG)

- [ ] Build a RAG pipeline: embed the user query, retrieve the top-K relevant note chunks, send to the LLM with context
- [ ] Add a "Chat with your vault" panel in the desktop app as a collapsible sidebar or floating window
- [ ] Stream LLM responses using Server-Sent Events from the Go backend
- [ ] Display source citations showing which notes contributed to each answer, as clickable links
- [ ] Make the AI provider configurable in settings: Ollama (local), OpenAI, Anthropic, or Gemini
- [ ] Add a per-vault AI enable/disable toggle; encrypted vaults default to disabled
- [ ] Write tests for the RAG retrieval pipeline

### Smart suggestions and auto-tagging

- [ ] Add a "Related notes" panel in the editor sidebar showing the top 5 semantically similar notes
- [ ] Add a "Find similar notes" action to the note context menu
- [ ] Suggest 1 to 3 tags on save; require user confirmation before applying
- [ ] Add an "Auto-summarise" command palette action that generates a summary callout at the top of the note
- [ ] Write tests for the suggestion and tagging logic

---

## `feature/task-management` - Task management and GTD (#230)

- [ ] Parse due dates from `- [ ] Task text` lines using the `date:YYYY-MM-DD` front-matter syntax or a configurable inline marker
- [ ] Parse priority levels (`high`, `medium`, `low`) from inline markers or front-matter
- [ ] Store tasks in a `note_tasks` table with columns: `note_id`, `text`, `done`, `due_date`, `priority`, `line_number`
- [ ] Add `GET /vaults/:id/tasks?done=false&due_before=` to query tasks
- [ ] Build a "Task inbox" sidebar panel listing all open tasks across the vault sorted by due date
- [ ] Add a Kanban board view: notes with a `status` front-matter property rendered as columns (To Do, In Progress, Done)
- [ ] Add a Calendar view: notes with a `date` front-matter property shown on a monthly calendar grid
- [ ] Highlight overdue tasks in the task panel and in the editor
- [ ] Add `Ctrl+Enter` shortcut to toggle the checkbox on the current line
- [ ] Write tests for the task parser and task repository

---

## `feature/publishing` - Publish notes as public URLs (#231)

> **Self-hosters only.** Public, server-rendered pages at `/p/:slug` are a web offering and are not exposed on the hosted instance (home server, desktop-only product). Keep the group in the backlog for self-hosted stacks or drop it; do not start it before the hosted service launches.

> Notes can be published as publicly accessible, server-rendered HTML pages — no client
> application required to view them. Publishing is opt-in per note and supports optional
> password protection and expiry.

- [ ] Add `published_notes` table with columns: `note_id`, `slug`, `password_hash` (nullable), `expires_at` (nullable), `view_count`, `published_at`
- [ ] Add `POST /notes/:id/publish` to generate a unique slug and publish the note
- [ ] Add `DELETE /notes/:id/publish` to unpublish a note
- [ ] Build a server-side markdown-to-HTML renderer in Go using `goldmark`
- [ ] Serve published notes at `/p/:slug` with clean CSS and no application chrome
- [ ] Support optional password protection using a bcrypt hash checked on each view
- [ ] Support configurable expiry times (1 hour, 24 hours, 7 days, or no expiry)
- [ ] Show a "Published" badge on notes in the sidebar with a copy-link button
- [ ] Add a "Publish folder as static site" option that exports a folder as interlinked HTML pages
- [ ] Track and display the view count per published note in settings
- [ ] Write tests for the publish endpoint, slug generation, and HTML renderer

---

## `feature/pdf-and-media` - PDF viewer and media handling (#232)

- [ ] Integrate `pdf.js` for inline PDF rendering; open `.pdf` attachments inside the editor
- [ ] Support PDF annotation: highlight text in a PDF and save the annotation as a linked note block
- [ ] Add audio recording via the Tauri microphone API; save as a `.webm` attachment and display a waveform inline
- [ ] Auto-render YouTube and Vimeo URLs as embedded players in preview mode
- [ ] Support `![[drawing.excalidraw]]` embed syntax rendering an Excalidraw drawing canvas
- [ ] Add an OCR action for attached images using Tesseract.js; append extracted text as a note block
- [ ] Write tests for PDF annotation storage and media attachment handling

---

## `feature/spaced-repetition` - Flashcards and spaced repetition (#233)

- [ ] Parse the `#flashcard` tag on a note block and register it in the review queue
- [ ] Add `flashcard_reviews` table with columns: `note_id`, `block_ref`, `due_date`, `ease_factor`, `interval`, `repetitions`
- [ ] Implement the SM-2 spaced repetition algorithm for scheduling reviews
- [ ] Build a full-screen review session UI with card flip animation and rating buttons (Again, Hard, Good, Easy)
- [ ] Show a "Cards due today" count in the sidebar
- [ ] Display retention statistics: cards reviewed, pass rate, and review streak
- [ ] Export flashcards as an Anki-compatible `.apkg` file
- [ ] Write tests for the SM-2 scheduler and review session logic

---

## `feature/writing-experience` - Writing quality of life (#234)

- [ ] Show a reading time estimate in the status bar based on word count at 200 words per minute
- [ ] Add typewriter mode: keep the active line vertically centred in the viewport using CSS `scroll-margin`
- [ ] Add sentence/paragraph focus mode: reduce opacity of all text except the current sentence
- [ ] Add reading mode: full-screen rendered preview with no sidebar, configurable font, and adjustable line width
- [ ] Add a writing statistics dashboard showing words written today, this week, and this month with a streak counter
- [ ] Add a configurable daily word count goal with a progress indicator in the status bar
- [ ] Add a custom font selector per vault (Google Fonts and system fonts)
- [x] Add line spacing presets: compact, normal, and relaxed (#617)
- [ ] Write tests for word count calculation and streak logic

---

## `feature/late-autosave` - Saves after switching notes

- [x] Fix a late autosave overwriting the note opened next (#631)
## `feature/images` - Images in notes

- [x] Add an insert image button, a visible drop area and upload progress (#626)
- [x] Add a full-size image viewer with zoom (#627)
- [x] Add image resizing and captions (#628)
- [x] Add cover photos to notes and start page cards (#629)
- [x] Fix an upload landing in the wrong note after switching notes (#630)

---

## `feature/structured-data` - Note properties and database views (#235)

- [ ] Build a note properties panel in the editor sidebar that renders YAML front-matter as an editable key-value interface rather than raw YAML
- [ ] Support property types: text, number, date, checkbox, select, multi-select, and relation
- [ ] Implement a `relation` property type that links to another note bidirectionally and stores the edge in `note_links`
- [ ] Add a table/database view showing all notes in a folder as sortable and filterable rows with columns derived from front-matter properties
- [ ] Add saved views: allow users to save a filter and sort combination as a named view pinned in the sidebar
- [ ] Write tests for the property parser and table view query logic

---

## `feature/themes-and-customization` - Themes and visual customisation (#236)

- [x] Add an accent colour picker in settings applied to links, tag pills, and focus borders via a CSS variable (#618)
- [ ] Add a font size slider in settings (12 to 20 px) remembered per vault
- [ ] Add a UI density toggle: compact, comfortable, or spacious
- [ ] Support a `custom.css` file in the vault root that is automatically loaded and applied on top of the base theme
- [ ] Add custom keyboard shortcut rebinding stored in settings JSON and applied at startup
- [ ] Build a theme registry for community CSS themes installable from a curated list
- [ ] Write tests for CSS variable injection and shortcut binding logic

---

## `feature/import-and-migration` - Import from other applications (#237)

- [ ] Build an import wizard UI supporting drag-and-drop of a folder, ZIP archive, or export file
- [ ] Implement Obsidian vault import: read `.md` files, preserve folder structure and wiki-links
- [ ] Implement bulk markdown import: accept a folder or ZIP of `.md` files and import into a selected vault
- [ ] Implement Notion import: parse a Notion HTML/markdown export ZIP and map database properties to front-matter
- [ ] Implement Logseq import: parse Logseq markdown export and handle block references using `((block-id))` syntax
- [ ] Implement Evernote import: parse `.enex` files and convert to markdown notes
- [ ] Implement Bear import: parse the `.bearbak` export format
- [ ] Write tests for each import format parser

---

## Backlog (#239)

Lower priority items not focused on the desktop application.

- [ ] (self-hosters only) Custom domain support for published notes (CNAME record pointing to the NexusNotes server; SSL via Let's Encrypt ACME)
- [ ] Obsidian Sync protocol compatibility layer (optional, for users migrating from Obsidian Sync to NexusNotes self-hosted)

---

## `feature/legal-compliance` - Legal & Compliance (must-haves) (#289)

> All items below are **must-haves** before any public launch. Every page/component
> must be reviewed by a legal professional before going live. These items apply to
> both the hosted SaaS offering and the marketing/account website.
>
> Status 2026-09-26: in-app account deletion already exists (password re-confirmed, immediate,
> database cascade, search index and live sessions cleaned). Missing: confirmation email and
> grace period, the public request form, and attachment files in object storage (#290).

### Policy pages (static; public home decided in `docs/hosted-service.md` §3)

- [x] Write and publish Privacy Policy page (GDPR/CCPA compliant; data collected, retention, third parties, contact) (#289: operator templates in `desktop/public/legal/`; legal review before launch)
- [x] Write and publish Terms of Service page (usage rules, IP, disclaimer, governing law)
- [x] Write and publish Refund Policy page (subscription plans, cancellation window, pro-rated credits)
- [x] Write and publish Cookie Policy page (list all cookies set, purpose, expiry, opt-out instructions)

### Cookie consent (retired with the web UI)

- [x] Cookie consent banner, storage-consent store and a "Cookie preferences" link were built for the web UI (shipped earlier). The desktop app sets no cookies, so the banner is removed together with the web UI (see `refactor/remove-sidecar`); the Cookie Policy page is dropped from the launch set unless a cookie-setting site is added.

### Form consents & data deletion

- [x] Add explicit consent checkbox on signup form ("I agree to the Terms of Service and Privacy Policy")
- [x] Store consent timestamp and policy version in the database alongside the user record
- [x] Add consent checkbox on any marketing / newsletter sign-up form (N/A: NexusNotes has no marketing or newsletter forms; any future one needs an unticked consent box)
- [x] Implement data deletion request flow: in-app "Delete my account" button that wipes all user data (notes, vaults, attachments, keys) and queues a confirmation email
- [x] Provide a public-facing data deletion request form (for users who cannot log in) that creates a support ticket (#289: an email-verified self-service request instead of a ticket; it must work through the deep-link flow in `feature/email-deep-links`)
- [x] Implement account deletion confirmation email with a 7-day grace-period cancellation link
- [x] Ensure deletion cascade covers: user record, vaults, notes, note_tags, note_links, vault_members, attachments (MinIO), encryption keys, refresh tokens (#290)

---

## Done

### `feature/onboarding` - First-run experience and discoverability (#218, PRs #446-#457)

- [x] Auto-create a "Getting Started" welcome vault on first login; populate it with sample notes, example wiki-links, a working graph, and a daily note template (#445)
- [x] Include `Welcome.md`, `My First Note.md` (with editor tips), and `Project Ideas.md` (linked to `Welcome.md`) in the welcome vault so the graph is populated from the start (#446)
- [x] Add a first-launch checklist in the sidebar: create a note, link two notes, open the graph view, open the command palette; dismiss the checklist on completion (#447)
- [x] Add contextual tooltips for the graph view, command palette, backlink panel, and tag filter; show each tooltip once and store the dismissed state in localStorage (#448)
- [x] Include a pinned quick-start guide note in the welcome vault that can be read in under two minutes (#449)
- [x] Add empty-state illustrations for: no notes in vault, no links in graph, no search results (#450)
- [x] Add an "Import your existing notes" call-to-action on the welcome screen linking to the import wizard (#451)
- [x] Add a keyboard shortcut reference panel accessible via the `?` key or the Help menu (#452)
- [x] Write tests for welcome vault creation and checklist state persistence (#453)

### `feature/version-history-ui` - Version history viewer (#226, PR #420)

- [x] Coalesce note versions into one snapshot per device every few minutes (#413)
- [x] List note versions without content and fetch one version by id (#414)
- [x] Build a version history panel listing saved versions per note (#415)
- [x] Render a diff between any two selected versions (side-by-side or inline) (#416)
- [x] Add a "Restore this version" action (#417)
- [x] Add a version retention policy setting (keep last N versions or keep for X days) (#418)
- [x] Write tests for the version repository and restore flow (#419)

### `feature/conflict-resolution-ui` - Conflict resolution merge UI (#225, PR #325)

- [x] Design and build a split-pane diff/merge UI component (#318)
- [x] Open the merge dialog when a save gets a 409 or another device's `note:updated` hits unsaved text (#319)
- [x] Highlight conflicting hunks with colour coding (local vs. remote) (#320)
- [x] Add "Accept Mine", "Accept Theirs", and manual edit options (#321)
- [x] Save the resolved content on top of the other device's version and close the dialog (#322)
- [x] Write tests for conflict detection logic in the sync service (#323)
- [x] Show another device's changes in the open note instead of saving over them (#324)
- [x] Create notes from a shortcut in the vault that is active at that moment (#340)

### `fix/security-audit` - Verified audit findings (PRs #270-#287)

- [x] Atomic note update: row lock without deadlocks or pool starvation, 404/503 mapping (#256, PR #271)
- [x] Request body caps on every JSON endpoint (#257, PR #270)
- [x] WebSocket single-use tickets, Origin allowlist shared with CORS, per-user ticket cap (#258, PR #273)
- [x] Attachments stored and served from a passive-type allowlist, forced blob types, download chip (#259, PR #272)
- [x] Packaged app: per-install JWT secret, loopback-only backend and dev compose ports (#260, PR #278)
- [x] LICENSE (PolyForm Shield 1.0.0), SECURITY.md, CONTRIBUTING.md; private vulnerability reporting enabled (#261, PR #276)
- [x] API reference covers every route (#262, PR #274)
- [x] Desktop save pipeline: edit versions, per-note serialisation, conflict state, fail-closed e2ee, retries (#263, PR #280)
- [x] E2EE base64 in chunks so large notes encrypt (#275, PR #279)
- [x] Close and sign-out never drop unconfirmed text silently (#283, PR #286)
- [x] Access checks on note version history and note delete (PR #287, formerly #281)
- [x] Search filter escaping and parameter validation (PR #282)
- [x] Linked-file fetches restricted to public addresses (PR #284)
- [x] Search snippets rendered as text, not HTML (PR #285)

### `feature/backend-daemon-versioning` - Everyday-use backend + versioning (PR #255)

- [x] Supervised packaged backend: waits for Docker, retries, reuses a healthy backend, restarts with backoff (#252)
- [x] Connection banner and waiting screen; the session survives an unreachable or failing server (#253)
- [x] Release versioning from v0.5.0: VERSION file, set-version script, /health version, mismatch warning (#254)

### `feature/attachments` - Note attachments (PR #214)

- [x] MinIO object storage, upload/list/download/delete API with vault access control, editor drag-drop/paste upload, inline ![[image]] rendering via authenticated blob URLs; CI gained a MinIO service (#153)
- [x] CI: bump to golangci-lint v2 (go 1.25 module target from minio-go) and check Close() returns

### `feature/vault-sharing` - Collaborative vaults (PR #213)

- [x] vault_members table, invite/list/role/remove endpoints, centralized owner/editor/viewer access control across all data handlers, shared vaults in GET /vaults, WS broadcast to members, sharing panel UI + shared indicator (#51-#55)

### `feature/tag-panel` - Nested tag tree with rename (PR #212)

- [x] Sidebar tag panel shows tags as a collapsible nested tree (grouped on `/`), click a tag to filter, right-click to rename across all notes — cascades to nested children, runs client-side so e2ee vaults work (#154)

### `feature/email-auth` - Verification, password reset, SMTP (PR #211)

- [x] SMTP mailer with a log-only fallback; email verification on register gated on vault creation when configured (#47, #50)
- [x] Forgot/reset password with single-use hashed tokens, no enumeration, and session revocation on reset (#48)

### `feature/refresh-tokens` - Session rotation (PR #210)

- [x] Device-bound single-use refresh tokens with reuse detection; 1h access JWTs; logout invalidation; device revocation kills the chain; client rotates transparently on 401 (#49)

### `feature/note-export` - Export notes and vaults (PR #209)

- [x] Note context menu: export as Markdown (front-matter stripped), standalone HTML, or PDF via the native print dialog (#152)
- [x] Vault export as an Obsidian-compatible zip, built by a dependency-free client-side ZIP writer so e2ee vaults export decrypted locally (#152)

### `feature/observability` - Logs, metrics, dashboards, admin stats (PR #208)

- [x] Structured JSON logging via slog with request correlation ids (#56)
- [x] Prometheus /metrics: routes, latency, WS gauge, note ops, Go runtime (#57)
- [x] Prometheus + Grafana in compose with a provisioned NexusNotes dashboard (#58)
- [x] Operator-token GET /api/admin/stats with counts and uptime (#59)

### `feature/device-management` - Devices: registration, revoke, cleanup (PR #207)

- [x] Devices register on WS connect; Settings lists them with last-seen and a revoke button; revocation force-disconnects and signs out the device (#44, #45)
- [x] Daily cleanup of devices unseen for 90 days (#46)
- [x] CI fix: E2E now sets VITE_WS_URL, so WebSocket behaviour is actually exercised on CI

### `feature/starred-notes` - Server-backed stars (PR #206)

- [x] Starred notes stored per user on the server: table, endpoints, sidebar Starred section, context-menu toggle, legacy-pin migration (#151)
- [x] Fix: a rename with no content edit never persisted and reverted on reload (#204 family)

### `feature/note-templates` - Note templates + lost-rename fix (PR #205)

- [x] Ctrl+T template picker over a vault's Templates folder with {{date}}/{{time}}/{{title}} variables; daily-note template editable in Settings (#155)
- [x] Fix: async note switches silently dropped an unsaved rename typed into the outgoing note (#204)

### `feature/graph-local-and-search` - Graph ghosts, search, local graph (PR #203)

- [x] Unresolved wiki-links as dashed ghost nodes; click to create the note (#147)
- [x] In-graph search that highlights and flies the camera to the match (#146)
- [x] Local Graph tab in the right panel: 1-4 hop depth slider, live updates while typing, click to navigate (#144)

### `feature/e2ee-encryption` - Zero-knowledge encrypted vaults (PR #202)

- [x] E2EE design doc, client crypto core (Argon2id, AES-256-GCM, key wrapping, recovery codes) and opaque server storage (#195, #196, #197)
- [x] Vault key management + full UX: create-with-passphrase + one-time recovery code, unlock and recovery dialogs, lock icons, change-passphrase, encrypt-on-save/decrypt-on-open (#198, #199, #176)
- [x] Client-side search for encrypted vaults and the encrypt→upload→lock→unlock→decrypt E2E round-trip spec (#200, #197)
- [x] Dev stack: start the backend from the service dir so startup migrations resolve (#201)

### `fix/lockout-compound-key` - Griefing-proof login lockout

- [x] Mitigate targeted account-lockout griefing with a compound email+IP throttle key and cross-IP tarpit (#181)

### `fix/close-reliable-and-pause-autosave` - Reliable window close (PR #169)

- [x] Close via destroy(); pause autosave while the close dialog is open (#168)

### `chore/npm-audit-vitest4` - Vitest v4 upgrade (PR #171)

- [x] Fix npm audit: vitest 2.x pulled in vulnerable vite 5 / esbuild (#170)

### `fix/dev-stack-stale-backend` - Dev stack replaces outdated backends (PR #192)

- [x] Dev scripts reuse a stale backend after pulling new backend code (#189)

### `fix/scrollbar-cursor` + `fix/wider-scrollbars` - Scrollbar usability (PRs #188, #191)

- [x] Widen scrollbars from 8px to 12px (#187)
- [x] Default cursor over scrollbars instead of the editor I-beam (#190)

### `feature/gdpr-compliance` - GDPR: erasure, portability, documentation (PR #184)

- [x] Account deletion (right to erasure): cascade across Postgres, Meilisearch, WS + Settings danger zone (#177)
- [x] Full personal data export (portability): zip of all vaults + account metadata (#178)
- [x] Document GDPR posture and data inventory in docs/security.md (#179)

### `feature/premium-polish` (+ pass 2) - Premium visual polish (PRs #183, #186)

- [x] Elevation tokens + surface highlights, global :focus-visible rings, Inter Variable UI font, tabular status-bar numerals (#182)
- [x] Visible shell refinements: rail indicator + glow, active-tab accent underline, topbar gradient, tactile button press, accent scrollbar/search-pill hover (#185)

### `feature/security-hardening` - Auth hardening phase 1 (PR #180)

- [x] Rate limit auth endpoints (login/register) per IP with 429 + Retry-After (#172)
- [x] Account lockout with progressive delay after repeated failed logins (#173)
- [x] Migrate password hashing from bcrypt to Argon2id with transparent rehash on login (#174)
- [x] Prevent user-enumeration timing leak in login (dummy hash compare) (#175)

### `feature/save-status` - Unsaved indicators, drafts, and close confirmation (PR #163)

- [x] Tab + tree dirty indicators, localStorage draft persistence/restore, and a Word-style close confirmation (#162)

### `feature/unique-rename` - Unique name on rename (PR #161)

- [x] Make the note title unique on rename commit (blur/Enter), like on create (#150)

### `feature/tree-keyboard-nav` - Keyboard navigation in the file tree (PR #160)

- [x] Arrow Up/Down move the selection through visible notes, Enter opens (#149)

### `feature/graph-display-options` - Orphan toggle + labels-on-zoom (PR #159)

- [x] Toggle to show/hide orphan nodes (#145)
- [x] Hide node labels when zoomed out past a threshold (#148)

### `feature/graph-interactions` - Graph hover, colour-by-folder, click-to-open (PR #158)

- [x] Hover-highlight a node's neighbours and dim the rest (#141)
- [x] Colour nodes by folder, size by connection count (#142)
- [x] Click a node to open the note (#143)

### `feature/welcome-vault` - Welcome/example vault on first run (PR #157)

- [x] Seed a new account's first vault with linked, tagged example notes and open Welcome (#156)

### `feature/natural-sort` - Natural (numeric) sort order (PR #140)

- [x] Sort note titles and folder names naturally so Untitled 2 comes before Untitled 10 (#139)

### `feature/multi-select-notes` - Multi-select notes (PR #138)

- [x] Multi-select notes: Ctrl+click toggle, Shift+drag marquee, click-away to deselect; delete or drag the whole selection at once; default alphabetical order (#137)

### `feature/unique-note-names` - Auto-number duplicate note names (PR #136)

- [x] Make new note names unique on create (Untitled, Untitled 1, …); uniqueTitle numbers from 1 (#135)

### `feature/dedup-note-create` - No duplicate notes on create (PR #134)

- [x] Dedupe local note appends so the WS `note:created` echo can't duplicate a created note (#132)

### `feature/daily-note-path` - Daily notes live in the Daily folder (PR #131)

- [x] Create daily notes with path `Daily` instead of `Daily/<date>.md` so they don't double-nest (#131)

### `feature/ws-hijacker` - Fix WebSocket sync handshake (PR #130)

- [x] Make the logging middleware's response writer implement http.Hijacker (and Flusher) so the WebSocket upgrade works (#122)

### `feature/graph-contain-forces` - Keep graph nodes contained on drag (PR #129)

- [x] Cap charge range and use forceX/forceY centering so dragging a node no longer flings the rest off-screen (#128)

### `feature/breadcrumb-folder-path` - Show folder path in the breadcrumb (PR #127)

- [x] Render the active note's folder path between the vault and the title (#126)

### `feature/folders` - Folder organization (PR #125)

- [x] Create folders (header button, workspace right-click, folder right-click for subfolders), nested folders, drag notes into folders/root, delete folder (#109)

### `feature/logout-in-settings` - Discoverable sign out (PR #124)

- [x] Add a Sign out button to Settings (was only in the vault dropdown) (#123)

### `feature/app-context-menu` - Custom right-click menu (PR #121)

- [x] Suppress the native context menu; add a workspace menu (New note, daily note, search, refresh) (#120)

### `feature/auth-animated-background` - Auth screen polish (PR #119)

- [x] Animated, mouse-reactive background on the login/signup screen (#117)
- [x] Keep the submit button label while loading; calm error when the server is unreachable (#118)

### `feature/animated-login-logo` - Animate the login screen logo (PR #116)

- [x] Animate the auth card logo in place, reusing the float/pulse/shimmer keyframes (#108)

### `feature/auth-error-typing` - Stop masking DB errors as auth failures (PR #115)

- [x] Distinguish unique-violation and not-found from infra errors; propagate infra failures as 500 (#113)

### `feature/login-window-controls-and-maximized` - Login controls, maximized startup, dev scripts (PR #114)

- [x] Login screen: draggable title bar with minimize/maximize/close (#110)
- [x] Open the desktop window maximized on launch (#111)
- [x] Add one-command dev startup scripts: `dev-web.sh` + `dev-app.sh` (#112)

### `feature/tags-and-metadata` - Inline tags and YAML front-matter (PR #80)

- [x] Parse `#tag` syntax from note content and extract a tags list on save (#72)
- [x] Store tags in a `note_tags` join table with columns `note_id` and `tag` (#73)
- [x] Add `GET /vaults/:id/tags` returning all tags with counts (#74)
- [x] Render clickable tag pills in the editor status bar (#75)
- [x] Add a tag filter panel to the sidebar (#76)
- [x] Add YAML front-matter support for: `title`, `tags`, `aliases`, `created`, `updated` (#77)
- [x] Expose front-matter fields in the search index (#78)
- [x] Write tests for the tag parser and tag repository (#79)

### `feature/e2e-testing` - Playwright end-to-end test suite

- [x] Set up Playwright and configure the test runner (`playwright.config.ts`)
- [x] Write E2E tests: auth flow (01-auth)
- [x] Write E2E tests: vault management (02-vault)
- [x] Write E2E tests: note CRUD (03-notes)
- [x] Write E2E tests: wiki-links (04-wiki-links)
- [x] Write E2E tests: tags (05-tags)
- [x] Write E2E tests: search (06-search)
- [x] Write E2E tests: keyboard shortcuts (07-keyboard-shortcuts)
- [x] Write E2E tests: front-matter (08-frontmatter)
- [x] Write E2E tests: sidebar (09-sidebar)
- [x] Write E2E tests: command palette (10-command-palette)
- [x] Write E2E tests: editor preview (11-editor-preview)
- [x] Add E2E test run to CI pipeline (`.github/workflows/validate.yml`)

### `feature/wiki-links-and-backlinks` - Wiki-link parsing and backlink panel (PR #71)

- [x] DB migration: `note_links` table with source/target/anchor columns (#65)
- [x] Parse `[[Note name]]` and `[[Note name#Section]]` on save; store edges in `note_links` table (#66)
- [x] Upsert and resolve links atomically on note create and update (#67)
- [x] Add `GET /notes/:id/backlinks` endpoint (#68)
- [x] Write tests for the link parser and backlink repository (#66)
- [x] Build a collapsible backlink panel in the editor sidebar showing linking note titles (#69)
- [x] Highlight unresolved `[[links]]` where the target note does not exist (#70)
- [x] Add a "Create note" action when clicking an unresolved link (#70)

### `feature/project-setup` - Project scaffolding (PR #13)

- [x] Set up project scaffolding and CI/CD (#1)

### `feature/core-backend` - Sync Service (Go) (PR #14)

- [x] Create PostgreSQL schema and migrations (#2)
- [x] Implement Go sync service with note CRUD (#3)
- [x] Add authentication middleware with JWT (#4)
- [x] Implement WebSocket real-time sync (#5)
- [x] Add checksum-based conflict detection and version history (#6)

### `feature/desktop-app` - Desktop App (Tauri + React) (PR #15)

- [x] Set up Tauri + React desktop app scaffold (#7)
- [x] Build markdown editor with live preview (#8)
- [x] Build file tree sidebar and vault navigation (#9)
- [x] Connect desktop app to sync service API (#10)

### `feature/docker-stack` - Infrastructure (PR #16)

- [x] Set up Docker Compose stack (#11)

### `feature/docs` - Documentation (PR #17)

- [x] Write project documentation (#12)

### `feature/bugfixes-p1` - Phase 1 bug fixes

- [x] Fix null JSON arrays in note list and versions endpoints (#18)
- [x] Add vault ownership check on note Get and Update endpoints (#19)
- [x] Add auto-migration on server startup (#20)
- [x] Fix editor cursor reset on autosave (#21)
- [x] Fix autosave stale closure race condition (#22)
- [x] Add 401 auto-logout and WebSocket reconnect guard (#23)
- [x] Fetch real user profile on token restore (#24)

### `feature/startup-docs` - Startup documentation

- [x] Update README with complete startup instructions (#25)

### `feature/ui-overhaul` - UI polish, graph view, and features

- [x] Add wiki-link parsing and graph view (#33)
- [x] Add animations, transitions, and loading states (#34)
- [x] Add status bar with word count and sync status (#35)
- [x] Polish sidebar with SVG icons and context menu (#36)
- [x] Add code syntax highlighting in markdown preview (#37)
- [x] Add command palette (Ctrl+Shift+P) (#38)
- [x] Polish authentication screen with logo and background (#39)

### Unsorted done items (stray lines, kept for history)

- [x] Provide a public-facing data deletion request form (for users who cannot log in) that creates a support ticket (#289: an email-verified self-service request instead of a ticket)

- [x] Paginate or slim the note list (#461)

- [x] Button press feedback, `tabular-nums` counters, `text-wrap: balance/pretty`, one overlay enter/exit motion pair, OS `prefers-reduced-motion` for infinite loops (#468)

- [x] Tests for `lib/sync.ts` (fake WebSocket + timers) and the save/decrypt/encrypt paths (#466)

