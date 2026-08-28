export type Lang = "en"

export const dict = {
  en: {
    brand: "TestAI Gurukulam",
    tagline: "Master AI, ML, Deep Learning & LLMs — from zero to production.",
    nav: { learn: "Learn", tracks: "Tracks", playground: "Playground", about: "About", glossary: "Glossary" },
    hero: {
      badge: "For Software Testers • 78 Lessons • English Only",
      title1: "AI Learnings",
      title2: "for Software Testers",
      subtitle: "Master AI, ML, Deep Learning & LLMs with clear, in-depth English lessons. Built for testers who ship reliable AI.",
      ctaPrimary: "Start Learning",
      ctaSecondary: "Explore Tracks",
      stats: [
        { value: "78", label: "Lessons" },
        { value: "15", label: "Tracks" },
        { value: "4K+", label: "Words Each" },
        { value: "∞", label: "Curiosity" },
      ],
    },
    why: {
      title: "Why TestAI Gurukulam?",
      subtitle: "Not another generic AI course. Built by a tester, for testers — with depth that matters.",
      cards: [
        { title: "In-Depth Content", desc: "Every lesson is 4,000–7,000+ words of clear, readable English with real examples and analogies.", icon: "📚" },
        { title: "Tester Lens", desc: "Each lesson ends with 'How to test this?' — drift, bias, hallucinations, all testable.", icon: "🔍" },
        { title: "Visual Learning", desc: "Animated diagrams, flow charts, and visual explainers make complex concepts intuitive.", icon: "🎨" },
        { title: "Hands-On", desc: "Interactive playgrounds for metrics, tokens, cost math — run it, don't just read it.", icon: "⚡" },
      ],
    },
    tracksTitle: "Learning Tracks",
    tracksSubtitle: "From AI basics to production LLMs — follow the path or jump anywhere.",
    author: {
      name: "Shamshuddin Shaik",
      role: "AI Teacher • Software Tester • @shamshutalks",
      bio: "Teaching AI to software testers with clear English, real-world analogies, and a tester's eye for quality.",
      cta: "Follow @shamshutalks",
    },
    lesson: {
      tldr: "TL;DR — Key Takeaways",
      story: "Story & Analogy",
      visual: "Visual Explainer",
      core: "Core Concept",
      testerLens: "Tester Lens — How to Test This?",
      tryIt: "Try It — Playground",
      quiz: "Quick Check",
      next: "Next Lesson",
      prev: "Previous",
      toc: "On this page",
      readingTime: "min read",
      share: "Share",
    },
    footer: {
      tagline: "Built for testers who will test the future.",
      rights: "© 2026 TestAI Gurukulam • Crafted by Shamshuddin Shaik",
      links: ["Tracks", "Playground", "About", "Glossary"],
    },
    playground: {
      title: "Playground",
      subtitle: "Interactive demos — no setup, just play.",
      metrics: "Metrics Calculator",
      sampler: "Temperature & Top-k Sampler",
      tokens: "Tiktoken Counter",
      cost: "LLM Cost Calculator",
      drift: "Drift Simulator",
    },
    glossary: {
      title: "Glossary",
      subtitle: "AI & ML terms — quick reference.",
    },
    about: {
      title: "About Shamshuddin Shaik",
      subtitle: "AI Teacher for Software Testers",
    },
    searchPlaceholder: "Search lessons… (e.g., overfitting, hallucination, transformers)",
    comingSoon: "Coming soon",
    viewAll: "View all lessons",
    startTrack: "Start track",
  },
} as const

export type Dict = typeof dict.en
