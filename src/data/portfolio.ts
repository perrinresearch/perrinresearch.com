export const siteConfig = {
  name: "Perrin Research LLC",
  tagline: "idea → prototype → evidence → product",
  siteUrl: "https://dev.perrinresearch.com",
  githubOrg: "https://github.com/PerrinResearch",
  contactEmail: "scott@perrinresearch.com",
  legacyResearchUrl: "/projects/",
};

export const executiveSummary =
  "Perrin Research is an idea foundry. We translate ideas into working prototypes, measure them for value, and ship the ones that earn it — as applications when the idea is interactive, as essays and books when it is static.";

/* ------------------------------------------------------------------ */
/* Operating model                                                     */
/* ------------------------------------------------------------------ */

export interface ModelStep {
  id: string;
  num: string;
  name: string;
  description: string;
}

export const operatingModel: ModelStep[] = [
  {
    id: "capture",
    num: "01",
    name: "Capture",
    description:
      "Every idea gets written down as a testable hypothesis: what it is, who it serves, and what evidence would prove it matters.",
  },
  {
    id: "prototype",
    num: "02",
    name: "Prototype",
    description:
      "AI agents work each idea into a real artifact fast — a working app, a model, a draft chapter. Prototypes are cheap on purpose.",
  },
  {
    id: "evaluate",
    num: "03",
    name: "Evaluate",
    description:
      "Agents and humans measure the prototype against the hypothesis. Usage, accuracy, resonance — value has to show up in the data.",
  },
  {
    id: "ship",
    num: "04",
    name: "Ship",
    description:
      "High-value prototypes graduate: folded into an existing product or launched as a new one. The rest teach us something and retire.",
  },
];

export const modelBranches = [
  {
    id: "interactive",
    condition: "If the idea is interactive",
    outcome: "it becomes an application",
    examples: "web apps · models · tools",
  },
  {
    id: "static",
    condition: "If the idea is static",
    outcome: "it becomes writing",
    examples: "essays · articles · books",
  },
];

export const agentsNote =
  "AI agents are the machinery of the foundry. They work up prototypes, run evaluations, and cycle ideas through the loop far faster than a traditional lab — so more ideas get a fair test, and only the valuable ones consume real time.";

/* ------------------------------------------------------------------ */
/* Pipeline                                                            */
/* ------------------------------------------------------------------ */

export type PrototypeForm = "interactive" | "static";
export type PrototypeStage = "idea" | "prototype" | "evaluation" | "shipped";

export interface Prototype {
  id: string;
  ref: string;
  name: string;
  hypothesis: string;
  form: PrototypeForm;
  kind: "application" | "blog" | "book";
  stage: PrototypeStage;
  signal?: string;
  href?: string;
  github?: string;
}

export const stageMeta: Record<
  PrototypeStage,
  { label: string; order: number }
> = {
  idea: { label: "Idea", order: 0 },
  prototype: { label: "Prototype", order: 1 },
  evaluation: { label: "Evaluating", order: 2 },
  shipped: { label: "Shipped", order: 3 },
};

export const prototypes: Prototype[] = [
  {
    id: "perrin-research",
    ref: "PR-000",
    name: "Perrin Research",
    hypothesis:
      "A public site that explains the foundry operating model and pipeline can attract collaborators and validate the portfolio thesis.",
    form: "interactive",
    kind: "application",
    stage: "shipped",
    signal: "Live at dev.perrinresearch.com — production at perrinresearch.com",
    href: "https://dev.perrinresearch.com",
    github: "https://github.com/perrinresearch/perrinresearch.com",
  },
  {
    id: "restore79",
    ref: "PR-001",
    name: "Restore79",
    hypothesis:
      "Dystrophin and muscle models plus financial disease-cost models can change how Duchenne therapies are valued.",
    form: "interactive",
    kind: "application",
    stage: "prototype",
    signal: "Strong domain pull — active build",
    href: "https://restore79.org",
    github: "https://github.com/PerrinResearch/restore79",
  },
  {
    id: "waypoint",
    ref: "PR-002",
    name: "Waypoint",
    hypothesis:
      "Portfolio surveillance focused on a sector or disease area surfaces where capital and science converge before the market does.",
    form: "interactive",
    kind: "application",
    stage: "prototype",
    signal: "Working prototype — daily internal use",
    href: "https://waypoint.perrinresearch.com",
    github: "https://github.com/PerrinResearch/waypoint",
  },
  {
    id: "scholarweave",
    ref: "PR-003",
    name: "ScholarWeave",
    hypothesis:
      "Connecting scientific literature as a graph reveals relationships that keyword search structurally misses.",
    form: "interactive",
    kind: "application",
    stage: "idea",
    signal: "In agent workup",
    href: "https://github.com/PerrinResearch/scholarweave",
    github: "https://github.com/PerrinResearch/scholarweave",
  },
  {
    id: "leading-with-attention",
    ref: "PR-004",
    name: "Leading with Attention",
    hypothesis:
      "Lessons from AI software engineering translate directly into how technical teams should be led.",
    form: "static",
    kind: "blog",
    stage: "shipped",
    signal: "Live on Medium — recurring series",
    href: "https://medium.com/@bsperrinjr/list/leading-with-attention-3587be216f65",
  },
  {
    id: "train-or-detrain",
    ref: "PR-005",
    name: "Train or Detrain",
    hypothesis:
      "Families navigating Duchenne need a clear, evidence-based account of muscle, exercise, and plasticity.",
    form: "static",
    kind: "blog",
    stage: "evaluation",
    signal: "Drafts in evaluation",
  },
  {
    id: "built-to-change",
    ref: "PR-006",
    name: "Built to Change",
    hypothesis:
      "Gaming muscle plasticity for lasting mobility is a book-scale idea — too big for a post, too useful to stay unwritten.",
    form: "static",
    kind: "book",
    stage: "prototype",
    signal: "Chapters in prototype",
  },
];

/* ------------------------------------------------------------------ */
/* Domains                                                             */
/* ------------------------------------------------------------------ */

export const expertiseAreas = [
  {
    id: "ai-ml",
    title: "AI / ML",
    description:
      "Machine learning and agentic systems — both the subject of our work and the machinery that runs the foundry.",
  },
  {
    id: "muscular-dystrophy",
    title: "Muscular Dystrophy",
    description:
      "Duchenne and related conditions, from molecular models to exercise science and patient impact.",
  },
  {
    id: "drug-development",
    title: "Drug Development",
    description:
      "Translational insight connecting biological mechanism to therapeutic and economic outcomes.",
  },
  {
    id: "biophysics",
    title: "Biophysics",
    description:
      "Computational modeling of proteins, membranes, and molecular systems at atomistic scale.",
  },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const aboutContent = {
  mission:
    "Perrin Research LLC is an idea foundry. The heart of the operation is translating ideas into prototypes that we measure for value. When the evidence is strong, a prototype graduates — incorporated into an existing product or launched as a new one. When an idea is static, it ships as an essay, article, or book. When it is interactive, it ships as an application.",
  method:
    "AI agents do the heavy lifting: they work up prototypes, run evaluations, and keep the loop cycling. That means more ideas get tested, verdicts arrive faster, and human judgment is spent where it matters — deciding what is worth shipping.",
  founder:
    "Founded by B. Scott Perrin, Jr., Ph.D., whose background spans computational biophysics, membrane protein modeling, and pharmaceutical software engineering. Decades of peer-reviewed research and production software development inform every prototype in the pipeline.",
  credibility:
    "Our work is grounded in published science, production-grade engineering practice, and direct engagement with the disease communities and technical domains we serve.",
};
