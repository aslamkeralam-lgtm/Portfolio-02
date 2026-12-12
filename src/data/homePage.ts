export const homePageContent = {
  // TODO: Replace with the exact LinkedIn headline title.
  linkedinTitle: "{{LINKEDIN_TITLE}}",
  whatIDo: [
    {
      title: "Design systems & UI engineering",
      description:
        "Figma to design tokens to production components. Accessible (WCAG 2.2 AA), performant, and consistent at scale.",
    },
    {
      title: "Spec-driven, agentic development",
      description:
        "Specs, tokens and acceptance criteria become the source of truth that coding agents build against, so output stays on-brand and on-spec.",
    },
    {
      title: "AI-assisted UX",
      description:
        "Generative AI for research, ideation and rapid prototyping, with prototypes that are working code instead of static mockups.",
    },
  ],
  workSteps: [
    { title: "Intent", line: "Start with the user and business outcome." },
    { title: "Spec", line: "Turn intent into clear requirements." },
    {
      title: "Design & tokens",
      line: "Create the system and interaction model.",
    },
    { title: "Agent build", line: "Direct coding agents against the spec." },
    {
      title: "Review / tests / accessibility",
      line: "Review output with human design judgment.",
    },
    { title: "Ship", line: "Validate, release and improve in production." },
  ],
  builtWithAgents: [
    {
      title: "gx-bot",
      description:
        "A chat-driven, RAG-powered application for raising and managing internal IT tickets.",
      // TODO: Replace with the exact role.
      role: "{{ROLE}}",
      // TODO: Replace with the exact technology stack.
      stack: "{{STACK}}",
      // TODO: Replace with the verified outcome. Never invent metrics.
      outcome: "{{OUTCOME}}",
      // TODO: Replace with the project link.
      link: "{{LINK}}",
    },
    {
      title: "This portfolio",
      description:
        "Designed, specified and built with an agent-driven workflow.",
      // TODO: Replace with workflow notes.
      workflowNotes: "{{WORKFLOW_NOTES}}",
    },
    {
      // TODO: Replace with the third project's name.
      title: "{{PROJECT_3}}",
      description: "Coming soon",
      comingSoon: true,
    },
  ],
  toolbox: [
    {
      group: "Agentic development",
      tools: [
        "Claude Code",
        "Codex",
        "GitHub Copilot",
        "Cursor",
        "MCP integrations",
        "Custom MCPs",
        "Design-system context",
        "Spec-driven development",
        "RAG (retrieval-augmented generation)",
        "Figma Make",
      ],
    },
    {
      group: "Design & prototyping",
      tools: [
        "Figma (including Figma agents)",
        "Claude Design",
        "Figma Make",
        "Framer AI",
        "Stitch",
        "Lovable",
        "Adobe Photoshop and Illustrator (AI features)",
        "FigJam",
        "Midjourney",
      ],
    },
    {
      group: "Developemnt & quality",
      // Comment: Only list tools actually used.
      tools: [
        "React",
        "TypeScript",
        "Next.js",
        "Python",
        "Node.js",
        "PostgreSQL",
        "Docker",
        "Vercel",
        "ESLint",
        "HTML5",
        "CSS3",
        "Javascript",
        "WordPress",
        "Drupal",
        "gitHub",
        "Bootstrap",
        "Vite",
        "Tailwind CSS",
        "Design tokens",
        "WCAG 2.2 AA",
        "Axe",
        "Core Web Vitals",
        "Hotjar",
        "Playwright",
      ],
    },
  ],
  experience: [
    {
      company: "Endava",
      dates: "Oct 2021 - Present",
      // TODO: Replace with the exact LinkedIn title for this role.
      title: "{{TITLE_ENDAVA}}",
    },
    {
      company: "SOBHA Ltd",
      dates: "Dec 2017 - Sep 2021",
      // TODO: Replace with the exact LinkedIn title for this role.
      title: "{{TITLE_SOBHA}}",
    },
    {
      company: "AXON Web Solutions",
      dates: "Aug 2014 - Nov 2017",
      // TODO: Replace with the exact LinkedIn title for this role.
      title: "{{TITLE_AXON}}",
    },
  ],
};
