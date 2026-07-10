export const siteConfig = {
  name: "Perrin Research LLC",
  tagline: "Modeling what matters",
  siteUrl: "https://dev.perrinresearch.com",
  githubOrg: "https://github.com/PerrinResearch",
  contactEmail: "scott@perrinresearch.com",
  legacyResearchUrl: "/projects/",
};

export const executiveSummary =
  "Perrin Research LLC builds software, models, and reports to deliver new insights into relevant problems. We focus on topics where we have expertise including AI/ML, muscular dystrophy, drug development, and biophysics.";

export const portfolioThesis =
  "Each product in our portfolio tackles a distinct angle of the same underlying challenge: turning deep scientific understanding into actionable insight. Software models quantify disease and biology. Surveillance tools track where capital and science converge. Literature tools connect fragmented knowledge. And our writing makes complex ideas accessible to the people who need them. The scope of each effort is deliberate and manageable; the compounding insight across the portfolio is transformative.";

export const forwardLooking =
  "We are building toward a future where rigorous modeling, thoughtful software, and clear communication work together — giving researchers, clinicians, investors, and families better tools to understand and act on the problems that matter most.";

export const expertiseAreas = [
  {
    id: "ai-ml",
    title: "AI / ML",
    description:
      "Machine learning and intelligent systems applied to scientific and engineering problems.",
  },
  {
    id: "muscular-dystrophy",
    title: "Muscular Dystrophy",
    description:
      "Duchenne and related conditions — from molecular models to exercise science and patient impact.",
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

export type ProductStatus = "in-development" | "coming-soon" | "live";

export interface Application {
  id: string;
  name: string;
  tagline: string;
  status: ProductStatus;
  href?: string;
  github?: string;
}

export interface ContentProduct {
  id: string;
  name: string;
  type: "blog" | "book";
  tagline: string;
  status: ProductStatus;
  href?: string;
}

export const applications: Application[] = [
  {
    id: "restore79",
    name: "Restore79",
    tagline: "Dystrophin and muscle models, financial disease cost models",
    status: "in-development",
    href: "https://restore79.org",
    github: "https://github.com/PerrinResearch/restore79",
  },
  {
    id: "waypoint",
    name: "Waypoint",
    tagline: "Portfolio surveillance focused on sectors or disease areas",
    status: "in-development",
    href: "https://waypoint.perrinresearch.com",
    github: "https://github.com/PerrinResearch/waypoint",
  },
  {
    id: "scholarweave",
    name: "ScholarWeave",
    tagline: "Application for connecting scientific literature",
    status: "coming-soon",
    href: "https://github.com/PerrinResearch/scholarweave",
    github: "https://github.com/PerrinResearch/scholarweave",
  },
];

export const contentProducts: ContentProduct[] = [
  {
    id: "leading-with-attention",
    name: "Leading with Attention",
    type: "blog",
    tagline: "AI Software Engineering and leadership",
    status: "live",
    href: "https://medium.com/@bsperrinjr/list/leading-with-attention-3587be216f65"
  },
  {
    id: "train-or-detrain",
    name: "Train or Detrain",
    type: "blog",
    tagline: "Duchenne, muscle & exercise",
    status: "coming-soon",
  },
  {
    id: "built-to-change",
    name: "Built to Change",
    type: "book",
    tagline: "Gaming Muscle Plasticity for Lasting Mobility",
    status: "coming-soon",
  },
];

export const aboutContent = {
  mission:
    "Perrin Research LLC is the umbrella for a portfolio of software applications, analytical models, and published work — all aimed at delivering new insight into scientifically and socially important problems.",
  founder:
    "Founded by B. Scott Perrin, Jr., Ph.D., whose background spans computational biophysics, membrane protein modeling, and pharmaceutical software engineering. Decades of peer-reviewed research and production software development inform every product in the portfolio.",
  credibility:
    "Our work is grounded in published science, production-grade engineering practice, and direct engagement with the disease communities and technical domains we serve.",
};
