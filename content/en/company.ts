import type { Status } from "../types";

export const stages: { title: string; text: string; status: Status }[] = [
  { title: "AI Engineering", text: "Build custom AI systems.", status: "now" },
  { title: "AI Automation", text: "Automate valuable business workflows.", status: "now" },
  { title: "AI Operations", text: "Help businesses operate and continuously improve AI systems.", status: "developing" },
  { title: "AI Platforms", text: "Turn repeatable solutions into reusable platforms.", status: "developing" },
  { title: "AI Products", text: "Develop proprietary software and AI products.", status: "future" },
  { title: "Global AI Company", text: "Build technology and talent infrastructure from India for global markets.", status: "future" },
];

export const engagements = [
  { title: "Build", text: "We build an AI solution." },
  { title: "Transform", text: "We help identify and implement AI opportunities." },
  { title: "Partner", text: "We become an extended AI engineering team." },
  { title: "Operate", text: "We help maintain and improve AI systems." },
  { title: "Productize", text: "We help turn an internal AI capability into a scalable product." },
];

export const process = [
  { title: "Discover", text: "Understand the business." },
  { title: "Define", text: "Identify the problem worth solving." },
  { title: "Design", text: "Create the AI and product architecture." },
  { title: "Build", text: "Develop the system." },
  { title: "Test", text: "Evaluate quality, security and reliability." },
  { title: "Deploy", text: "Integrate into production." },
  { title: "Operate", text: "Monitor and improve." },
];

export const pipeline = [
  { title: "Business", text: "Your goals and workflows" },
  { title: "Data", text: "Documents, systems, records" },
  { title: "Intelligence", text: "Models and retrieval" },
  { title: "Agents", text: "Reasoning with tools" },
  { title: "Automation", text: "Actions in your systems" },
  { title: "Human oversight", text: "People approve what matters" },
  { title: "Outcome", text: "Measured against the goal" },
];

export const roadmap: { label: string; status: Status; items: string[] }[] = [
  { label: "Now", status: "now", items: ["AI Engineering", "AI Automation", "Agentic AI", "AI Product Development"] },
  { label: "Next", status: "developing", items: ["AI Operations", "AI Evaluation", "AI Security", "Reusable Platforms"] },
  { label: "Future", status: "future", items: ["AI Products", "AI Workforce Systems", "AI Infrastructure", "Global AI Technology Platform"] },
];

export const values = [
  { title: "Build", text: "We ship working systems, not slide decks." },
  { title: "Learn", text: "The field moves fast; we keep learning in public and in practice." },
  { title: "Execute", text: "Clear scope, steady delivery, honest updates." },
  { title: "Integrity", text: "We say what we can do, and what we cannot yet." },
  { title: "Human + AI", text: "AI amplifies skilled people; it does not replace judgement." },
  { title: "Long-term thinking", text: "We make choices we would still stand behind in years." },
  { title: "Customer value", text: "We measure ourselves by the outcome for the business." },
  { title: "Continuous improvement", text: "Systems, processes and people get better every cycle." },
];

export const trust = [
  { title: "Transparent process", text: "You see how we work and what happens next at every stage." },
  { title: "Clear scope", text: "Deliverables, assumptions and exclusions are written down before work starts." },
  { title: "Technical documentation", text: "Architecture and decisions are documented so you are never locked in by mystery." },
  { title: "Security-first development", text: "Access, secrets and data handling are designed in, not added last." },
  { title: "Measurable outcomes", text: "We agree how success is measured, then measure it." },
  { title: "Human oversight", text: "People stay in control of decisions that matter." },
  { title: "Responsible AI", text: "We say where AI should not be used." },
  { title: "Confidentiality options", text: "NDAs and restricted-access working arrangements on request." },
  { title: "Professional communication", text: "Regular updates, direct answers, no jargon-hiding." },
];

export const responsible = [
  { title: "Human oversight", text: "Consequential actions have an approval step. Agents escalate when unsure." },
  { title: "Privacy", text: "We collect and process only what a system needs to do its job." },
  { title: "Data minimisation", text: "Less data in prompts, logs and stores means less to protect." },
  { title: "Security", text: "Hostile input, over-broad permissions and data leakage are treated as design problems." },
  { title: "Evaluation", text: "Quality is tested against real examples before and after release." },
  { title: "Monitoring", text: "Systems are observed in production so drift and failures are caught." },
  { title: "Transparency", text: "Users know when they are dealing with AI and what it can and cannot do." },
  { title: "Access controls", text: "Agents get the narrowest permissions that let them work." },
  { title: "Responsible deployment", text: "Staged rollouts, fallbacks and a clear way to switch a system off." },
];

export const securityPractices = [
  { title: "Secure development", text: "Code review, dependency hygiene and least-privilege defaults." },
  { title: "Authentication", text: "Strong, standards-based sign-in for anything that holds user data." },
  { title: "Authorization", text: "Role- and resource-level checks enforced on the server." },
  { title: "Encryption where appropriate", text: "TLS in transit; encryption at rest for sensitive stores." },
  { title: "Secrets management", text: "Keys live in environment or secret managers, never in code or the browser." },
  { title: "API security", text: "Validation, rate limiting, origin checks and authenticated endpoints." },
  { title: "Logging", text: "Useful, structured logs that avoid personal data." },
  { title: "Monitoring", text: "Alerts on errors, abuse and unusual behaviour." },
  { title: "Access controls", text: "Access to systems and data is granted deliberately and reviewed." },
  { title: "Data handling", text: "Agreed retention, minimal copies and clear deletion on request." },
  { title: "Vulnerability management", text: "Known issues are tracked, prioritised and patched." },
];

export const tech = [
  { group: "AI", items: ["LLMs", "RAG", "Agents", "Machine learning", "Computer vision", "Embeddings", "Evaluation systems"] },
  { group: "Backend", items: ["Python", "FastAPI", "Node.js", "TypeScript"] },
  { group: "Frontend", items: ["React", "Next.js"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Vector databases"] },
  { group: "Infrastructure", items: ["Docker", "Cloud infrastructure", "APIs", "CI/CD"] },
];

export const markets = ["India", "USA", "UK", "UAE", "Singapore", "Europe", "Australia", "Canada"];

export const talentSteps = [
  { title: "Learn", text: "Understand how AI systems work." },
  { title: "Build", text: "Make real things with guidance." },
  { title: "Contribute", text: "Work on real projects." },
  { title: "Earn", text: "Be paid fairly for meaningful work." },
  { title: "Lead", text: "Own outcomes and mentor others." },
  { title: "Create", text: "Start products and companies." },
];

export const faqs = [
  { q: "What is an AI Discovery?", a: "A structured engagement where we study one business problem, find where AI can help, assess feasibility and risk, and hand you an architecture, a prototype recommendation and an implementation roadmap." },
  { q: "Do I need to have my data ready?", a: "No. Part of Discovery is working out what data you have, what you need and whether it is usable." },
  { q: "Will you tell me if AI is the wrong answer?", a: "Yes. If a simpler tool or process does the job, we will say so." },
  { q: "How long does it take and what does it cost?", a: "It depends on the size of the problem. We agree scope, timeline and price in writing after an initial conversation, before any work starts." },
  { q: "Can you work with us remotely?", a: "Yes. SJ AI Labs is built in India and works remotely with businesses anywhere." },
  { q: "Who owns what you build?", a: "Ownership and confidentiality terms are agreed in the contract before work begins." },
];
