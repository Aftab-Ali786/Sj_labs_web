import type { LabItem } from "../types";

// `built: false` renders "In progress". Flip to true and add demoUrl only when a working demo exists.
export const lab: LabItem[] = [
  { slug: "support-agent", title: "AI Customer Support Agent", description: "Answers from a knowledge base, cites its sources and hands over to a person when unsure.", stack: ["LLM", "RAG", "Human handoff"], built: false },
  { slug: "research-agent", title: "AI Research Agent", description: "Plans a research question, gathers sources and drafts a structured summary for review.", stack: ["Agents", "Tool use", "Evaluation"], built: false },
  { slug: "knowledge-assistant", title: "Business Knowledge Assistant", description: "Answers questions across internal documents with access controls in mind.", stack: ["RAG", "Embeddings", "Vector DB"], built: false },
  { slug: "lead-qualification", title: "AI Lead Qualification", description: "Scores and routes inbound enquiries against criteria you define.", stack: ["LLM", "Workflow", "CRM-ready"], built: false },
  { slug: "document-intelligence", title: "Document Intelligence", description: "Extracts structured fields from invoices, forms and contracts with confidence flags.", stack: ["OCR", "LLM", "Validation"], built: false },
  { slug: "workflow-automation", title: "AI Workflow Automation", description: "An end-to-end flow that reads, decides, acts and escalates.", stack: ["Automation", "Agents", "Monitoring"], built: false },
  { slug: "multi-agent", title: "Multi-Agent System", description: "Several specialised agents coordinated by an orchestrator on a shared task.", stack: ["Orchestration", "Agents", "Evaluation"], built: false },
  { slug: "analytics-assistant", title: "AI Analytics Assistant", description: "Ask questions of a dataset in plain language and see the query behind each answer.", stack: ["LLM", "SQL", "Dashboards"], built: false },
];
