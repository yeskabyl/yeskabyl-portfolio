/**
 * Single source of truth for everything the site says about Merey.
 * Edit facts here, not inside components.
 *
 * Rules this file follows:
 * - Nothing is invented: no proficiency levels, years of experience, metrics or testimonials.
 * - Planned work is kept separate from implemented work.
 */

export const profile = {
  name: "Merey Yeskabyl",
  firstName: "Merey",
  initials: "MY",
  role: "Software Engineering student · AI-focused developer",
  location: "Kazakhstan",
  city: "Astana",
  /** Shown in the hero status pill. */
  status: "Open to AI internship opportunities",
  headline: { lead: "Building software.", accent: "Exploring intelligence." },
  intro:
    "I'm Merey — a Software Engineering student at Astana IT University, currently working as a Software Engineer at AITUConnect and exploring the intersection of AI and modern product development.",
  description:
    "Software Engineering student at Astana IT University and Software Engineer at AITUConnect, building AI-powered products with RAG, semantic search and modern web tooling.",
} as const;

export const links = {
  github: "https://github.com/yeskabyl",
  linkedin: "https://linkedin.com/in/yeskabylmerey",
  /**
   * Placeholders: fill these in before deploying.
   * Leave as an empty string to show "to be added" instead of a link.
   * email example: "name@example.com"; telegram example: "username" (without @)
   */
  email: "",
  telegram: "",
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "exploring", label: "Exploring" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I study Software Engineering at Astana IT University, and I learn best by building. Most of what I know about software came from taking an idea — a question students keep asking, a workflow that wastes time — and turning it into something that actually runs.",
    "Right now that means two things. At AITUConnect I contribute to a platform that thousands of students rely on, where stability matters more than cleverness. On my own time I build AI systems: retrieval pipelines, semantic search, and assistants that answer from real documents instead of guessing.",
    "I'm especially drawn to machine learning, deep learning and RAG — and to the product side of AI: what makes an AI feature trustworthy enough that people keep using it.",
  ],
  beliefTitle: "How I think about the work",
  belief:
    "I believe the next generation of software will be written by developers working closely with AI coding agents. I use Claude Code and OpenAI Codex in my daily workflow — not to skip the thinking, but to explore faster, review more carefully and ship with more confidence. The judgment still has to be mine.",
  principles: [
    {
      title: "Build to understand",
      text: "Reading about RAG is not the same as debugging why retrieval returned the wrong passage. I learn by shipping working versions.",
    },
    {
      title: "Ground everything",
      text: "Whether it's an AI answer or a claim in a README, I want it traceable to a source. Honest systems earn trust.",
    },
    {
      title: "Agents as collaborators",
      text: "AI coding tools multiply what I can try. I stay responsible for the design, the review and the result.",
    },
  ],
} as const;

export const experience = [
  {
    company: "AITUConnect",
    role: "Software Engineer",
    period: "Nov 2026 — Present",
    location: "Astana, Kazakhstan",
    current: true,
    summary:
      "AITUConnect is the digital ecosystem and EdTech platform of Astana IT University, serving over 7,000 students and users. I'm one of the engineers contributing to it.",
    highlight: { value: "7,000+", label: "students & users served by the platform" },
    points: [
      "Contributing to the development and stability of the platform.",
      "Working on student services that people use every day.",
      "Helping improve academic workflows across the university ecosystem.",
    ],
  },
] as const;

export const education = {
  school: "Astana IT University",
  degree: "Bachelor of Software Engineering",
  period: "Aug 2025 — Present",
  note: "2nd-year student",
} as const;

export type PipelineStage = {
  id: string;
  label: string;
  caption: string;
  detail: string;
};

export const featuredProject = {
  name: "University RAG Assistant",
  tagline: "Answers about university life — grounded in the actual documents.",
  description:
    "An AI-powered assistant that answers university-related questions using academic documents and student guidelines. Instead of a chatbot that sounds confident and guesses, it retrieves the relevant passages first and answers from them, with citations back to the source.",
  tech: ["Python", "FastAPI", "Qdrant", "PostgreSQL"],
  repo: "https://github.com/yeskabyl/university-rag-assistant",
  pipeline: [
    {
      id: "documents",
      label: "Documents",
      caption: "Regulations & guidelines",
      detail:
        "Academic documents and student guidelines are split into passages. Each passage keeps a reference to the document it came from, so every answer can point back to its source.",
    },
    {
      id: "embeddings",
      label: "Embeddings",
      caption: "Text → vectors",
      detail:
        "Each passage is converted into a vector embedding. Passages with similar meaning end up close together, even when they use different words.",
    },
    {
      id: "qdrant",
      label: "Qdrant",
      caption: "Vector store",
      detail:
        "Vectors are stored in Qdrant together with their source metadata, ready for fast similarity search.",
    },
    {
      id: "retrieval",
      label: "Retrieval",
      caption: "Semantic search",
      detail:
        "A student's question is embedded the same way. Semantic search returns the passages closest in meaning — not just the ones that share keywords.",
    },
    {
      id: "answer",
      label: "Answer",
      caption: "Grounded + cited",
      detail:
        "The answer is generated from the retrieved context, with source citations, so a student can check exactly where each claim came from.",
    },
  ] satisfies PipelineStage[],
  implemented: [
    "Designed the Retrieval-Augmented Generation (RAG) architecture",
    "Semantic search pipeline built on vector embeddings",
    "Qdrant retrieval of the most relevant document passages",
    "FastAPI backend architecture",
    "Context-grounded answers with source citations",
  ],
  planned: [
    "English and Russian multilingual support",
    "PDF / DOCX document ingestion",
    "Telegram Mini App integration",
  ],
} as const;

export const stack = [
  { category: "Languages", items: ["Java", "Python", "Go", "C++", "SQL (PostgreSQL)"] },
  {
    category: "AI & Machine Learning",
    items: [
      "Retrieval-Augmented Generation",
      "Semantic Search",
      "Vector Embeddings",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
    ],
  },
  { category: "Frameworks", items: ["FastAPI", "JUnit"] },
  { category: "Libraries", items: ["Pandas", "NumPy"] },
  { category: "AI Development Tools", items: ["Claude Code", "OpenAI Codex"] },
  {
    category: "Data Analysis",
    items: [
      "Microsoft Excel",
      "Pivot Tables",
      "VLOOKUP / XLOOKUP",
      "Data Cleaning",
      "Duplicate Detection",
      "Data Validation",
    ],
  },
  {
    category: "Developer Tools",
    items: ["Git", "Docker", "VS Code", "Visual Studio", "PyCharm", "IntelliJ IDEA"],
  },
] as const;

export const exploring = {
  lead: "The shift I'm most interested in: software built by developers and AI coding agents working together. I want to be very good at that — and at the product thinking that decides what's worth building.",
  approach:
    "I don't want to learn this from tutorials alone. I want to learn it by contributing to real products, getting honest feedback in code review, and working next to developers who have shipped far more than I have.",
  focus: {
    title: "AI Product Engineering",
    text: "Becoming proficient with Claude Code and AI coding agents — and growing into an engineer who can take an AI feature from idea to production.",
    tools: ["Claude Code", "OpenAI Codex", "AI coding agents"],
  },
  groups: [
    {
      title: "Product stack",
      items: [
        "Next.js and modern React architecture",
        "Firebase and backend integrations",
        "REST APIs and third-party integrations",
        "Authentication and payment systems",
      ],
    },
    {
      title: "Engineering practice",
      items: [
        "Git workflows, pull requests and code reviews",
        "Testing and debugging",
        "Production deployment",
        "Building and shipping real-world products",
      ],
    },
  ],
} as const;

export const beyond = [
  {
    title: "Curiosity first",
    text: "When something works, I want to know why. When it breaks, I want to know that even more.",
  },
  {
    title: "Small experiments",
    text: "I try ideas quickly in small prototypes, keep what works and throw away the rest without regret.",
  },
  {
    title: "Always learning",
    text: "New tools, new papers, new ways of working. The field moves fast, so I treat learning as part of the job.",
  },
  {
    title: "Useful over impressive",
    text: "The projects I'm proudest of solve a real problem for real people — even when the problem is small.",
  },
] as const;
