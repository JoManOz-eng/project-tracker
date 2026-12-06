/*
  Demo data — a fictional project that exercises every view.

  Copy this file to roadmaps/my-project.js, replace the content, then
  open index.html?map=roadmaps/my-project.js (or make it the default in
  index.html). The schema is documented in roadmaps/template.js.

  Path order matters: issues are listed in build order and blockedBy may
  only reference an issue that appears earlier in the list.
*/
window.TRACKER = {
  workspace: "Demo Studio",
  team: "DM",
  updated: "2026-12-05",
  source: "Demo data, not a real project",

  project: {
    name: "Demo Project",
    summary: "A fictional one-page website used to show every tracker view. Replace this file with your own.",
    lead: "Owner",
    health: "On track",
    healthNote: "The foundation is done; the hosting decision is the only thing in front of the build.",
    targetDate: "2027-06-30",
    milestones: [
      { id: "M0", name: "Milestone 0 — foundation", note: "Decisions and setup that everything else rests on." },
      { id: "M1", name: "Milestone 1 — launch", note: "Build, review and publish the first version." }
    ]
  },

  updates: [
    { author: "Owner", date: "2026-12-05", body: "Approved the copy deck; the hosting choice is the next gate." }
  ],

  issues: [
    {
      id: "DM-1", ref: "TASK-001", title: "Create the repository and static skeleton",
      status: "Done", priority: "High", owner: "Agent", milestone: "M0",
      labels: ["build", "docs"],
      note: "Two static files, no build step, no dependencies.",
      evidence: "[README](README.md)",
      updated: "2026-11-20"
    },
    {
      id: "DM-2", ref: "OD-1", title: "Approve the page copy deck",
      status: "Done", priority: "Medium", owner: "Owner", milestone: "M0",
      labels: ["decision", "docs"],
      note: "Copy deck approved as written, with the hero line kept short.",
      updated: "2026-11-24"
    },
    {
      id: "DM-3", ref: "OD-2", title: "Choose where the site is hosted",
      status: "Todo", priority: "High", owner: "Owner", milestone: "M0",
      labels: ["decision"],
      blockedBy: ["DM-1"],
      action: "Pick between GitHub Pages and the existing static host, and say which one.",
      reply: "OD-2: GitHub Pages",
      note: "Hosting decides the deploy step for DM-4.",
      updated: "2026-11-25"
    },
    {
      id: "DM-4", title: "Build the landing page from the approved copy",
      status: "Todo", priority: "High", owner: "Agent", milestone: "M1",
      labels: ["build"],
      blockedBy: ["DM-2", "DM-3"],
      note: "One responsive page, no external assets.",
      updated: "2026-11-25"
    },
    {
      id: "DM-5", title: "Write the deployment notes",
      status: "In Progress", priority: "Medium", owner: "Agent", milestone: "M1",
      labels: ["docs"],
      blockedBy: ["DM-1"],
      note: "How to publish, and how to roll back a bad release.",
      updated: "2026-12-01"
    },
    {
      id: "DM-6", title: "Review the page copy for tone",
      status: "In Review", priority: "Low", owner: "Agent", milestone: "M1",
      labels: ["docs"],
      blockedBy: ["DM-2"],
      note: "Checked line by line against the approved deck.",
      updated: "2026-12-03"
    },
    {
      id: "DM-7", title: "Publish v1 and add the release note",
      status: "Backlog", priority: "Medium", owner: "Agent", milestone: "M1",
      labels: ["build", "docs"],
      blockedBy: ["DM-4", "DM-5", "DM-6"],
      note: "Tag the release, publish, and record the live URL.",
      updated: "2026-12-04"
    },
    {
      id: "DM-8", title: "Add analytics",
      status: "Canceled", priority: "Low", owner: "Agent", milestone: "M1",
      labels: ["build"],
      blockedBy: ["DM-7"],
      note: "Dropped: the page has no accounts and nothing worth measuring yet.",
      updated: "2026-12-04"
    }
  ]
};
