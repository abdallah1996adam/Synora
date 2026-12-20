export const landingContent = {
  hero: {
    eyebrow: "Early access",
    headlinePrefix: "Synora",
    headlineRest: "for whatever you're building",
    subtitle:
      "Turn your ideas into production-ready work with a workspace built for momentum, clarity, and collaboration.",
    primaryCta: "Start building free",
    secondaryCta: "See how it works",
    videoAriaLabel: "Synora product demo",
  },
  audiences: {
    eyebrow: "Built for",
    items: [
      "Product teams",
      "Founders",
      "Solo builders",
      "Agencies",
      "Consultants",
    ],
  },
  howItWorks: {
    eyebrow: "How it works",
    title: "From a sentence to a shared workspace",
    subtitle:
      "Three simple steps turn a rough idea into work your whole team can shape.",
    steps: [
      {
        number: "01",
        title: "Describe it",
        description:
          "Tell the agent what you're building in plain language.",
      },
      {
        number: "02",
        title: "Watch the agent draw",
        description:
          "See diagrams, specs, and project boards take shape in real time.",
      },
      {
        number: "03",
        title: "Keep creating together",
        description:
          "Invite your team to edit, discuss, and move the work forward.",
      },
    ],
  },
  features: {
    eyebrow: "Three surfaces. One agent.",
    title: "One agent, one workspace, your whole team",
    subtitle:
      "Move from an idea to a shared plan without switching tools or losing context.",
    items: [
      {
        id: "canvas",
        icon: "canvas",
        title: "Canvas",
        description:
          "An infinite whiteboard where the agent draws flowcharts, ERDs, architecture diagrams, and org charts shape by shape, then edits them in place when you ask.",
        bullets: [
          "Draw and revise diagrams in place",
          "Keep every idea connected on an infinite board",
          "Turn visual thinking into a shared plan",
        ],
      },
      {
        id: "docs",
        icon: "docs",
        title: "Docs",
        description:
          "A block editor where the agent turns a diagram into a written spec, and rewrites or summarizes sections on command.",
        bullets: [
          "Generate specs from diagrams",
          "Rewrite, shorten, or summarize any section",
          "Keep prose connected to the source work",
        ],
      },
      {
        id: "team-board",
        icon: "team-board",
        title: "Team board",
        description:
          "A kanban board of every workspace in your org, with live cursors so teammates can jump in together.",
        bullets: [
          "See work across every workspace",
          "Move projects forward with live collaboration",
          "Jump into a teammate's context instantly",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Simple pricing, coming soon",
    description:
      "We're shaping plans for solo builders, growing teams, and organizations.",
    placeholder: "Pricing placeholder",
    note: "Details will be announced soon.",
  },
  closing: {
    title: "Ready to build what comes next?",
    subtitle:
      "Bring your ideas, your team, and your next big thing into one workspace.",
    cta: "Start building free",
    mascotAlt: "Synora mascot",
  },
  footer: {
    text: "Made with love by Adam",
  },
  mocks: {
    canvas: {
      diagramTypes: ["Flowchart", "ERD", "Architecture", "Org chart"],
      drawingStatus: "Agent drawing",
      editStatus: "Editing in place",
      prompt: "Add a validation step",
      agentLabel: "Agent",
      nodes: {
        request: "User request",
        validate: "Validate",
        workspace: "Workspace",
      },
    },
    docs: {
      summary: "Agent summary",
    },
    teamBoard: {
      columns: ["Backlog", "In progress", "Review"],
      workspace: "Product workspace",
      live: "3 live",
      cursors: ["Jordan", "Sam"],
      cardTitles: [
        "Map onboarding",
        "Review API spec",
        "Build workspace",
        "Finalize launch",
        "Update docs",
        "QA mobile flow",
      ],
    },
  },
} as const;
