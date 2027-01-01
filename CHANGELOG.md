# Changelog

All notable changes per release. NexusNotes follows [semantic versioning](https://semver.org);
before 1.0.0 a minor bump may change the API. See [docs/deployment.md](docs/deployment.md#versioning).

## [Unreleased]

### Added
- Images button in the note's title bar: insert one or more images, or give the note a cover
  photo. Dragging files over a note shows where they land, and uploads show their progress.
- Click an image to see it full size: zoom with the wheel or + and -, drag to move around, and
  use the arrow keys for the other images in the note.
- Drag the edge of an image to resize it and add a caption under it. Both are stored in the
  embed itself (`![[photo.jpg|Caption|400]]`), so they sync and export with the note.
- Cover photos: shown above the note and on its card on the start page. Note properties at the
  top of a note are no longer printed as text in the preview.
- Start page when no note is open: a greeting, cards to continue in your latest notes, and the
  quick actions with their shortcuts.
- The outline marks the section you are reading; the marker glides along as you scroll.
- Ticking a task draws the checkmark and strikes the text through.
- Callouts show an icon for their type (note, tip, success, warning, error).
- Accent colour in Settings > Appearance: Mauve, Lavender, Blue, Teal, Green, Peach or Pink.
  Links, tags, highlights, glows and buttons all follow it, and the app fades from one
  colour to the next.
- Line spacing in Settings > Appearance: Compact, Normal or Relaxed, for the editor and the
  preview alike.
- Links to a section: `[[Note#Heading]]` opens the note at that heading (it shows as
  "Note › Heading"), and `[[#Heading]]` jumps to a heading of the note you are in. A link
  to a heading the note doesn't have opens the note and says so.
- Trash in the app: deleting a note, a selection or a folder now moves it to the vault's
  Trash ("You can restore it for 30 days"). The Trash entry at the bottom of the sidebar shows
  how many notes are in it and opens a list with when each was deleted and when it goes for
  good. Restore puts a note back where it was (with an "Open" shortcut); the vault owner can
  also delete a note permanently or empty the Trash, both asked first. Encrypted vaults show
  the titles decrypted on your device. Encrypting a vault asks you to restore or empty its
  Trash first.
- Editor basics: Enter in a list, task list or quote starts the next item (numbers count up,
  a new task starts unticked) and Enter on an empty item ends the list. Tab and Shift+Tab
  indent and outdent the line or the selected lines; Esc, then Tab leaves the editor with
  the keyboard. Ctrl+B makes the selection bold, Ctrl+I italic, and Ctrl+K turns it into a
  link. All of it can be undone with Ctrl+Z.
- Server side of the trash: deleted notes can be moved to their vault's trash and restored
  for 30 days (`TRASH_RETENTION_DAYS`), after which an hourly job deletes them for good with
  their history and attachments. Trashed notes are left out of lists, search, links, tags and
  history. Editors can trash and restore; only the vault owner can purge a note or empty the
  trash. An AI client's `delete_note` now moves the note to the trash.
- Settings > Appearance has a "Check spelling" switch: turn it on to have misspelled words
  underlined while you write, in your system's language. It is off by default because
  Markdown syntax and code trip it. The switches in Settings are now announced as on/off
  switches by screen readers.
- Text typed in an end-to-end encrypted vault is no longer lost when the app crashes or the
  connection drops: unsaved changes are kept on your device encrypted with the vault's key,
  and restored and saved after you unlock the vault again. Locking a vault while offline now
  works too; its unsaved changes wait encrypted on the device. Names of empty folders in
  encrypted vaults are stored encrypted as well.
- Code blocks in the reading view have a Copy button: it appears when you point at the block
  (or reach it with the keyboard) and puts the code on the clipboard, confirming with
  "Copied".
- Link autocomplete: typing `[[` in the editor opens a list of matching notes at the caret
  (exact and prefix matches first, then fuzzy ones, with the folder dimmed alongside). ↑/↓
  choose, Enter or Tab insert `[[Title]]` (Ctrl+Z undoes it), Esc closes; after `[[Title#`
  it lists that note's headings. When nothing matches it offers "Create link to '…'". It
  only uses the notes already on your device, so encrypted vaults never ask the server.
- Lock an end-to-end encrypted vault with one click: the lock icon next to its name, "Lock
  vault" in the vault menu or in the command palette. Its text leaves the app's memory and
  its tabs close until you enter the passphrase again. Settings > Sync can lock encrypted
  vaults by themselves after 5, 15 or 60 minutes without activity (off by default). Unsaved
  text is saved first; if that fails, it is kept encrypted on the device until you unlock
  the vault again.
- Find and replace in the open note: Ctrl+F opens a find bar that counts and highlights the
  matches (match case and whole word optional), Enter / Shift+Enter jump between them, and
  Replace / Replace all change the text in a way Ctrl+Z can undo. In the reading view it
  switches to split view first.
- Sharing an end-to-end encrypted vault explains first that the person needs the vault's
  passphrase from you (Cancel is the default), and a member opening a shared encrypted vault
  is asked to get the passphrase from its owner.
- The vault export zip now contains every attached file, decrypted on your device for an
  end-to-end encrypted vault, next to its note so `![[image.png]]` still shows the image when
  the folder is opened in Obsidian or a similar tool. Files that could not be downloaded are
  named in the export message instead of being left out silently.
- Releases publish a Windows installer: pushing a `vX.Y.Z` tag builds the app (`.exe` and
  `.msi`) and attaches it to a GitHub release with a `SHA256SUMS.txt`. The installer is not
  code-signed yet, so Windows SmartScreen asks for confirmation; the release notes explain
  the prompt and how to check the checksum.
- Version history loads a page at a time: the History panel opens on the newest 50 versions
  and loads older ones as you scroll (or with "Load older versions"). The versions endpoint
  takes an optional `limit` and `before` cursor; without them it returns the whole history.
- Graph: links are drawn in a clearly visible grey (at least 3:1 contrast, green for the
  open note) and stop at the rim of both notes, arrowheads and curved links are optional
  toggles that the app remembers, and a zoom bar (buttons, slider, Fit) sits next to
  scroll-zoom.
- Importing a folder brings its images and other files along as attachments of the notes
  that embed or link them, so `![[image.png]]` shows the image; files no note links to get a
  "Files from …" note. The summary counts what was imported and skipped and names files over
  the size limit. New and renamed notes no longer get a title that differs from another
  only in case.
- Settings > AI Access: create and revoke MCP tokens, copy a ready-made config for Claude
  Desktop or Cursor, and see when each token was last used and what it did.
- An MCP server (`services/mcp-service`, `nexusnotes-mcp`) so Claude, Cursor and other AI
  clients can list, read, search, create and edit notes with an MCP token, over stdio or
  at `/mcp` on a self-hosted server. End-to-end encrypted vaults stay closed to it.
- MCP API tokens for AI clients (`/api/mcp-tokens`): named, read or read-write, limited to
  the note routes their scope allows, refused writes in end-to-end encrypted vaults, and
  every request recorded in an audit log.
- `GET /api/vaults/{id}/storage-stats`: a vault's note, version and attachment counts and
  stored sizes. The database connection pool is configurable (`DB_MAX_CONNS`,
  `DB_MIN_CONNS`, `DB_MAX_CONN_LIFETIME`, `DB_MAX_CONN_IDLE_TIME`).
- Markdown is syntax-highlighted while you write: headings, bold and italic, code, links,
  [[links]], tags, quotes, lists and tasks each have their own colour.
- Graph view: it fits itself to the window on open, shows a legend of folder colours, has
  easier-to-read labels, can be used with the keyboard (Tab to a note, Enter to open), and
  offers a List view of every note and its links. The side panel's local graph links to the
  full graph.
- Privacy Policy, Terms of Service, Cookie Policy and Refund Policy pages (templates for each
  server's operator to complete). Signing up asks you to agree to the Terms and Privacy
  Policy, and a one-time notice explains what the app stores in your browser, with "Cookie
  preferences" on the sign-in screen and in Settings → Account.
- Deleting your account now waits 7 days: you are signed out, get an email with a link to
  cancel, and can also sign in and choose "Keep my account". If you can no longer sign in,
  "Locked out? Request account deletion" on the sign-in screen emails a confirmation link.
- Weekly and monthly notes (command palette: "Open this week's note", "Open this month's
  note"), each in its own folder with its own template in Settings.
- The server compresses its JSON responses and the app loads a vault's notes in pages, so
  large vaults open faster and use less bandwidth.
- A Files tab in the right panel lists the open note's attachments: open them, copy their
  embed, upload more or delete them.
- Getting started: a new account's first vault holds a two-minute guide (starred), editor
  tips, a template and today's daily note; a checklist in the sidebar walks through the
  first steps; one-time tips explain the graph, palette, backlinks and tag filter; `?`
  lists every keyboard shortcut; and empty views say what to do next.
- Import existing Markdown notes: pick a folder (an Obsidian vault works; its structure is
  kept) or loose `.md` files from the command palette or an empty vault.
- Graph view motion: the graph unfolds from the centre with nodes fading in one by one, a
  hovered note grows and its links glow with dashes flowing in the link direction, notes
  without links pulse gently, and clicking a note glides onto it before opening it. The
  graph keeps its layout when a note is saved while it is open.
- Loading placeholders: the file tree, a note that takes a moment to open and the graph show
  shimmering outlines while their content arrives.
- Short notifications in the bottom-right corner confirm actions such as copying a link,
  exporting and restoring a version.
- The top bar shows a spinner while syncing and a checkmark once synced; the note title
  briefly lights up when a save completes, and the conflict notice is amber and slides in.
- Hovering a `[[link]]` in reading view shows a preview of the linked note.
- `[text](#heading)` links jump to that heading in the note, and heading navigation scrolls
  smoothly.
- Editor polish: a soft glow while the editor has focus, the view-mode switch fades, callouts
  slide in, the word count ticks and the "Saved" label settles after a save.
- Version history (Ctrl+Shift+H, the command palette or a note's context menu): browse the
  snapshots kept while you edit, compare any of them with the current text or with each
  other (side by side or inline), and restore one. Restoring keeps the text it replaces in
  the history, and works in end-to-end encrypted vaults. Vault owners choose how much
  history is kept (Settings → Sync).
- Linked files in end-to-end encrypted vaults: their names, addresses and your notes on
  them are encrypted on your device. Encrypting an existing vault now covers its linked
  files too; each member's own notes on them are encrypted the next time they open them.
- Graph view: arrows show which note links to which, hovering a note shows its tags, links
  and last update, a dragged note stays where you put it, and double-clicking the
  background resets the view.
- In end-to-end encrypted vaults, note titles and folder names are now encrypted on your
  device too. Existing notes are updated the next time you unlock the vault.
- Files can be attached in end-to-end encrypted vaults: they are encrypted on your device,
  name and type included, before they are uploaded.
- Existing vaults can be end-to-end encrypted afterwards (Settings → Sync → Encrypt this
  vault). Every note is encrypted on your device and the server keeps no readable copy or
  history; other devices ask for the new passphrase.
- The search index is rebuilt from the database when the server starts with an empty
  one, so it can stay out of backups (keep its volume on an encrypted disk).
- Release versioning: a single `VERSION` file, `scripts/set-version.sh`, and the backend
  reporting its version in `GET /health`.
- The desktop app warns when its version and the server's major.minor differ.
- Settings shows the app version and the server version (was a hard-coded "0.1.0").
- A persistent banner (and a waiting screen on start-up) when the server cannot be reached.
- Motion throughout the desktop app: the command palette drops in on a spring, dialogs
  scale in and out, menus and popovers grow from where they open, the sign-in card
  cascades in, buttons lift and press, tag pills bounce, toggles spring, starred notes pop,
  the vault lock wobbles, and the file tree slides its hover, glides the active-note marker
  and folds folders. A Motion setting (System / Reduced / Full) follows Windows by default.
- Conflict resolution: when a note was changed on another device while you were editing
  it, a notice above the editor opens both versions side by side. Keep yours, take the
  other device's, or merge them by hand.

### Changed
- The sidebar toggle is now Ctrl+Shift+B. Ctrl+B still toggles it everywhere except while
  you are typing in a note, where it makes the selected text bold.
- The MCP server's client for the sync service and its full HTTP flow (connect with a
  token, list vaults, read a note) are covered by tests.
- Keyboard users stay inside open dialogs (Tab cycles within them) and return to where they
  were when a dialog closes; a "Skip to editor" link is the first Tab stop.
- Each note keeps its 50 most recent versions; older ones are removed on the next save.
- New vaults are end-to-end encrypted by default. Turning it off shows a short warning
  that the server could then read the vault, with a plain explanation on request.
- Muted text and the keyboard focus ring meet WCAG AA contrast; text selection and
  scrollbars use the accent colour.

- The packaged app starts its backend on a background supervisor: it waits for Docker
  Desktop, retries until Postgres/Redis are healthy, reuses a backend that is already
  running, and restarts the bundled one if it exits.

### Fixed
- Typing in a note while the next one was still loading could overwrite that next note with the
  first note's text. Late edits are now saved to the note they were typed in.
- Importing a folder no longer leaves a faded "Importing 6 of 7…" message behind the final
  summary: the progress message turns into the summary. An import that can't read a file
  now says so.
- An auto-lock that can't go ahead because a note couldn't be saved no longer tries again
  every 15 seconds for as long as you are away: it waits longer after each attempt (up to
  five minutes) and starts over when you come back.
- An image that finishes uploading after you switched notes no longer ends up in the note you
  switched to.
- The folder filter lists every top-level folder and finds the notes in it, and the Info tab
  shows the folder of a note instead of "Vault root".
- The storage notice no longer covers the links on the sign-in card.
- Tasks with a link or bold text wrap as one paragraph instead of falling apart in columns.
- Callout titles are shown as you typed them, no longer with Every Word Capitalised.
- Graph folders no longer share or nearly share a colour (such as Examples and Daily): each
  folder of a vault gets its own from a colour-blind-safe palette, the same in the full graph,
  the local graph and the legend.
- A link to an attached file such as `[[report.pdf]]` now saves that file when clicked. It
  used to offer to create an empty note called "report.pdf". A file that isn't attached to
  the note is shown as missing.
- The Outline panel now works while only the source is shown: clicking a heading puts the
  cursor on its line (in split view both panes follow). It also lands on the right heading
  when two share a name or a quote contains one, and no longer lists `#` lines inside
  `~~~` code blocks.
- The graph's one-time tip is shorter and smaller, and the graph opens fitted into the space
  between the search box, toolbar and tip on top and the legend and zoom bar below, so none
  of them cover notes.
- Ctrl+S saves with Caps Lock on.
- The delete dialog lists the titles of a multi-delete, says "this note" for an untitled one,
  and no longer reports an error for a note already deleted on another device.
- Deleting notes (the Delete key, the context menu, a multi-selection) asks first, naming the
  note or giving the count; Cancel is the default.
- In a narrow graph pane the toolbar no longer covers the search box: it moves below it, and
  the first-use tip moves below both.
- An email address typed with spaces around it now signs up and logs in as the same account
  as without them; an address of only spaces is refused, also on the password-reset and
  account-deletion forms, and their emails go to the address on the account.
- Ticking a checkbox in reading view ticks that task in the note, also when the note has
  `- [ ]` in running text or in a code block, `[X]` boxes or numbered task lists.
- Embedded images and links to attached files (`![[photo.png]]`, `[[report.pdf]]`) no longer
  show up as missing notes in the graph, backlinks or the MCP graph; existing ones go away
  when the note is saved again.
- A note deleted on another device while you had unsaved text in it no longer vanishes with
  that text: you can keep the text as a new note or discard it. Notes from other vaults no
  longer appear in the open vault's list, and switching vaults quickly no longer shows the
  previous vault's notes.
- The Privacy Policy, Terms of Service and Cookie Policy links work in the desktop app: they
  open the bundled page in a small window of its own (a tab in a browser) and use the
  accent colour.
- Text typed offline in a note you then left (or before closing the app) is sent as soon as
  the server is reachable, without reopening the note.
- `[[links]]` written as code (in backticks or a code block) no longer show up as links in
  the graph and backlinks.
- The web UI of the Docker stack talks to its own server again instead of to
  `localhost:8080` on the visitor's computer, so signing in works when it is not opened
  on the server itself.
- Search no longer silently misses a note when Meilisearch hiccups: index updates are
  queued, retried, and finished before the server shuts down.
- Typing right after Ctrl+N no longer edits the previous note while the new one is being
  created.
- The command palette keeps the highlighted note when the list re-sorts while it is open,
  so Enter opens the note you picked.
- After a dropped connection (server restart, network blip) the app now catches up on
  changes made elsewhere in the meantime instead of silently missing them.
- A database hiccup is no longer reported as "note not found" (which could make the app
  drop the note from view); the server now says it failed instead.
- Downloads (attachments, account and vault exports) are no longer cancelled in the macOS
  and Linux app.
- Having the app open in two windows no longer signs you out when both renew the session
  at the same moment.
- Attachment files left in storage after their note, vault or account was deleted are now
  removed by a daily sweep.
- The desktop app restarts its built-in server when it stops responding, and warns when the
  server it finds on port 8080 is reachable from other computers on the network.
- Clicking the search bar at the top no longer slides it to the right.
- Typing three or more dashes in the editor no longer makes them invisible.
- Closing a note's tab while the graph is open clears its highlight in the graph.
- Long tag names are cut off instead of pushing their count out of the sidebar, and a
  long tag list scrolls instead of squeezing the file tree.
- In the dev container, the web UI reloads again when files are edited from a Windows host.
- Large exports and attachment transfers on slow connections are no longer cut off after
  15 seconds, and a server restart now tells connected apps it is going away instead of
  dropping them.
- Stars carried over from older versions are no longer lost when the server is
  unreachable during the upgrade, and stars no longer leak into the next session after
  signing out.
- The preview no longer crashes on a paragraph with a huge number of tags, links or embeds.
- Attachments now work in the packaged app and with the dev scripts: MinIO is started with
  the databases, the backend waits for it and receives its settings, and uploaded files live
  in a Docker volume instead of the container filesystem. Files uploaded to the dev MinIO
  before this change lived in the container and are not carried over. MinIO is optional:
  if it cannot start, everything else still works.
- Attachments are refused in end-to-end encrypted vaults (server and app) until attachment
  files are encrypted on the client; previously they were stored unencrypted.
- The app no longer signs you out when the server is merely unreachable at start-up; your
  session is kept and restored as soon as the server answers.
- A note that is open and saved now shows changes made to it on another device. Before,
  the editor kept the old text and your next edit was saved over those changes.

### Security
- API responses tell browsers and proxies not to cache them (`Cache-Control: private,
  no-store`); attachment downloads keep their long-lived cache header.
- The MCP server's HTTP transport checks the `Origin` header: AI clients that send none
  are accepted, web pages only from origins listed in `MCP_ALLOWED_ORIGINS`.
- The desktop app runs its own Postgres and Redis with random passwords generated per
  install, instead of sharing the dev scripts' database and its well-known password.
  Upgrading copies your notes over once, then stops the old database container (#277).
- The desktop app runs under a strict Content Security Policy.
- The editor font is bundled with the app instead of loaded from Google Fonts, so opening
  NexusNotes no longer sends your IP address to Google.
- The web UI sends a strict Content Security Policy and anti-clickjacking headers.
- The server requires a `DATA_ENCRYPTION_KEY` (64 hex characters) for encrypting user
  data at rest; it no longer starts without one. Dev scripts generate it into `.env`,
  the packaged app creates one per install. Back it up: data encrypted under a lost key
  cannot be recovered.
- Note content and its version history are stored encrypted in the database, as are
  vault names, linked files and their annotations, display names, device names and email
  addresses. Attachment files are encrypted before they reach object storage. Signing
  in no longer depends on the case of the email address. Existing data and files are
  encrypted automatically in the background after the upgrade.
- Loading linked files is limited to 2 at a time per user (16 overall), and the server
  also refuses documentation-range and IPv4-translated addresses for them.
- `/metrics` is no longer served on the API port; set `METRICS_ADDR` (the monitoring
  overlay does) to serve it on a separate internal listener. The server image runs as
  an unprivileged user and has a Docker health check on the new `GET /ready`.
- Behind the bundled web proxy, sign-in rate limits now apply per user instead of to
  everyone at once (`TRUSTED_PROXIES`); spoofed forwarding headers are ignored.
- The packaged app's backend no longer signs sessions with the shared `dev-secret`: each
  installation generates its own random JWT secret on first run and keeps it in the app's
  local data directory. After upgrading, the first request renews your session through
  its refresh token, so you normally stay signed in; you only have to sign in once more
  if you had not used the app for 30 days or more.
- The packaged app's backend and the development Postgres, Redis, MinIO and Meilisearch
  containers now listen on localhost only instead of every network interface. The next
  start recreates the Postgres and Redis containers with the new port bindings; your data
  volumes are kept.
- The production `docker-compose.yml` has no built-in passwords or secrets any more: it
  refuses to start until `JWT_SECRET`, `POSTGRES_PASSWORD`, `MEILI_MASTER_KEY` and
  `MINIO_ROOT_PASSWORD` are set (copy `.env.production.example`). Only the web UI is
  published; MinIO, Meilisearch and the monitoring UIs are no longer reachable from the
  network. Images are pinned and services have memory limits. Prometheus and Grafana
  moved to the optional `docker-compose.monitoring.yml`. **Upgrading:** an existing
  installation must set `POSTGRES_PASSWORD=nexus_pass` and
  `MINIO_ROOT_PASSWORD=nexus_minio_pass` (the old built-in values) to keep its data
  reachable; see docs/deployment.md for changing them afterwards. Run the first
  start after upgrading with `docker compose up -d --remove-orphans`, or the old
  Prometheus and Grafana containers keep running on their network-wide ports.
- The sync service refuses to start with a `JWT_SECRET` (or a set `ADMIN_TOKEN`) shorter
  than 32 characters, only accepts HS256-signed access tokens, and only accepts the admin
  token as `Authorization: Bearer <token>`. **Upgrading:** a self-hosted installation with
  a shorter secret must set a longer one (`openssl rand -hex 32`); users then sign in once
  more at most. The packaged app already uses a 64-character secret.
- The dev scripts no longer sign sessions with the fixed `dev-secret`: they generate a
  random secret on the first run and start the backend on localhost only. Dev sessions
  are renewed through their refresh token on the next request.

## [0.5.0] - 2026-09-26

First versioned release. Covers the work to date: markdown editor with live preview, vaults
and notes sync over WebSocket, search, tags and backlinks, graph view, end-to-end encrypted
vaults with recovery codes, vault sharing, linked files, attachments, templates and export.

[Unreleased]: https://github.com/Tombomeke-Studios/NexusNotes/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/Tombomeke-Studios/NexusNotes/releases/tag/v0.5.0
