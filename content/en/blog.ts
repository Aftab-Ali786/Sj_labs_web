import type { Post } from "../types";

export const categories = ["AI Agents", "AI Automation", "Generative AI", "AI Engineering", "AI Security", "AI Product Development", "AI in India", "Future of Work", "AI Operations"];
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// draft:true → labelled "Demo draft", noindex, excluded from sitemap. Replace with real articles (or a CMS) later.
export const posts: Post[] = [
  { slug: "what-is-an-ai-agent", title: "What is an AI agent, in plain terms?", category: "AI Agents", date: "2026-01-01", draft: true,
    excerpt: "Demo draft. A short explainer on how agents differ from chatbots and simple automations.",
    body: ["This is a demo draft used to show how the Insights section will look. It is not editorial content and makes no claims.",
      "An AI agent is software that uses a language model to decide which steps to take toward a goal, and tools to take them. A chatbot answers; an agent can also look things up, call systems and hand work back to a person.",
      "Because agents can act, the questions that matter are what they are allowed to do, how their work is checked and when a human steps in."] },
  { slug: "why-evaluate-ai-systems", title: "Why AI systems need evaluation, not just demos", category: "AI Engineering", date: "2026-01-01", draft: true,
    excerpt: "Demo draft. Why a good demo is not evidence of a reliable system.",
    body: ["This is a demo draft used to show how the Insights section will look. It is not editorial content and makes no claims.",
      "A demo shows that something can work once. Evaluation shows how often it works on the cases you actually care about, and whether a change made it better or worse.",
      "A simple starting point is a set of real examples with agreed correct answers, run every time the system changes."] },
];
