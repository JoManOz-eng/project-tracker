# Project tracker

A static page modelled on Linear's project view. It answers one question first — **what is the
single next step?** — then shows the whole project as a dense issue list you can group by milestone
or status, plus board and roadmap views. No server, no network, no build: HTML + CSS + one data
file, works from `file://`.

## Open it

Double-click `index.html`, or:

```
start "" "C:\Users\ASUS\Documents\projects\project-tracker\index.html"
```

The page ships with `roadmaps/demo.js`, a fictional project used to show every view.

## Use it for your project

1. Copy `roadmaps/template.js` to `roadmaps/my-project.js` and fill it in.
2. Either make it the default in `index.html` (`var mapPath = params.get("map") || "roadmaps/my-project.js";`)
   or open it directly:

```
index.html?map=roadmaps/my-project.js
```

Keep one tracker copy per project. Saved view preferences are keyed by the data file's `team`
value, so copies stored side by side do not overwrite each other's settings.

## What is on screen

- **Up next** banner — computed, never authored: the first issue in path order that is not Done or
  Canceled. If it is a decision, the reply that unblocks it is shown, together with the issue that
  starts immediately after.
- **Project header** — computed status and health, the latest update line, and progress
  (Done / all issues except Canceled).
- **Sidebar** — Issues, Decisions, Agent tasks, Completed, the three views, and per-milestone
  progress.
- **List** — grouped by milestone (default) or status; rows expand to the note, the owner action,
  the reply, and blocked-by / unblocks links that jump to the related issue.
- **Board** — one column per status.
- **Roadmap** — one segment per issue in build order, colored by status. It shows the project
  target date when `project.targetDate` is set; no per-issue dates are invented.
- **Display** popover — view, grouping, show completed, show empty groups and the visible row
  properties. Preferences persist in `localStorage` under `tracker-v1:<team>`.

Keyboard: `1` / `2` / `3` switch List / Board / Roadmap, `/` focuses search, `Esc` clears search
or closes the popover, `Enter` / `Space` expands a focused row.

Deep links: `index.html#PRJ-7` opens List with that issue expanded. Clicking a blocked-by or
unblocks chip updates the URL, so back and forward move between issues.

## Data

`roadmaps/demo.js` and `roadmaps/template.js` define `window.TRACKER`. The file is loaded with a
`<script>` tag because browsers block `fetch` on `file://`. Pass another file with
`index.html?map=roadmaps/other.js`.

The full field reference is at the top of `roadmaps/template.js`. Short version: `id`, `ref`,
`title` (verb-action), `status` (Backlog, Todo, In Progress, In Review, Done, Canceled),
`priority` (No priority, Low, Medium, High, Urgent), `owner` (Agent or Owner), `milestone`,
`labels`, `blockedBy`, `action` and `reply` for decisions, `note`, `evidence` as a markdown link,
`updated` (YYYY-MM-DD).

Rules:

- Issues are listed **in path order**; `blockedBy` may only reference earlier issues.
- Search covers id, ref, title, status, owner, milestone, labels, note, action, reply and evidence.
- Markdown links in `note` and `evidence` are rendered; `javascript:` and `data:` URLs are not.

The page validates on load and shows a banner if ids or milestone ids duplicate, a status,
priority or owner is unknown, an issue has no id or title, a date is not YYYY-MM-DD, a blocker is
unknown or later in the list, or the computed next step is blocked. An empty project shows a clean
"no issues yet" state instead.

## Hosting

The page is fully static and has no dependencies:

- **Local** — open `index.html` from `file://`.
- **GitHub Pages** — push this folder, then Settings → Pages → deploy from the `main` branch root.
- **Any static host** — copy the folder; no build step and no server-side code.

## Deliberate omissions

No story points or estimates, no invented dates or target dates, no cycles or parallel tracks —
the work is a single dependency-ordered path, one bounded task at a time.
