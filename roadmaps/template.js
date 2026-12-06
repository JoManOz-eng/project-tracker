/*
  Tracker data template — copy this file to roadmaps/my-project.js and edit it.

  Field reference
    workspace   Name shown in the sidebar.
    team        Short prefix used for this copy's saved view preferences.
                Keep it unique per project so two tracker copies do not
                overwrite each other's settings.
    updated     Last date the data changed, YYYY-MM-DD.
    source      Free text describing where the data comes from; shown in the footer.

  project
    name        Project name (page title and header).
    summary     One or two sentences.
    lead        Who leads the project.
    health      "On track" | "At risk" | "Off track".
    healthNote  Longer explanation shown on hover.
    targetDate  YYYY-MM-DD or null. The roadmap shows it when set.
    milestones  Ordered list of { id, name, note }.

  updates       Optional, newest first: { author, date, body }.

  issues        Ordered in path order. blockedBy may only reference an
                issue that appears earlier in this list.

    id          Stable, unique, e.g. PRJ-1.
    ref         Optional external reference, e.g. TASK-001 or OD-2.
    title       Verb-action, one line. Required.
    status      Backlog | Todo | In Progress | In Review | Done | Canceled
    priority    No priority | Low | Medium | High | Urgent
    owner       Agent (implementation) or Owner (decisions)
    milestone   A milestone id, or omit.
    labels      Free labels; "decision" marks an owner decision.
    blockedBy   Issue ids that must be Done first.
    action      What the owner does (decision issues only).
    reply       Exact reply that unblocks (decision issues only).
    note        One or two sentences; markdown links are supported.
    evidence    Markdown link to proof, e.g. [text](path).
    updated     Date the status last changed, YYYY-MM-DD.

  The page validates on load and shows a banner for: duplicate ids or
  milestone ids, unknown status/priority/owner, missing id/title, unknown
  or later blockers, malformed dates, and an up-next issue that still
  waits on a blocker.
*/
window.TRACKER = {
  workspace: "Your workspace",
  team: "YZ",
  updated: "2026-01-01",
  source: "roadmaps/my-project.js",

  project: {
    name: "My Project",
    summary: "",
    lead: "Owner",
    health: "On track",
    healthNote: "",
    targetDate: null,
    milestones: [
      { id: "M0", name: "Milestone 0 — foundation", note: "" }
    ]
  },

  updates: [],

  issues: []
};
