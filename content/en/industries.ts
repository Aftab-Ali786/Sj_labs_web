import type { Industry } from "../types";

// Framed as opportunities to explore. No claim of established sector expertise.
export const industries: Industry[] = [
  { slug: "saas", title: "SaaS", opportunities: ["AI features inside an existing product", "Support and onboarding assistants", "Usage and churn insight dashboards", "In-product copilots"] },
  { slug: "e-commerce", title: "E-commerce", opportunities: ["Product-data enrichment", "Support triage and order-status agents", "Recommendation systems", "Catalogue search"] },
  { slug: "real-estate", title: "Real Estate", opportunities: ["Lead qualification and follow-up", "Listing description workflows", "Document extraction", "Enquiry assistants"] },
  { slug: "education", title: "Education", opportunities: ["Learning assistants", "Content workflows", "Administrative automation", "Assessment support with human review"] },
  { slug: "logistics", title: "Logistics", opportunities: ["Document processing (invoices, bills, forms)", "Shipment-status assistants", "Exception handling workflows", "Reporting automation"] },
  { slug: "manufacturing", title: "Manufacturing", opportunities: ["Knowledge assistants for manuals and SOPs", "Computer-vision inspection prototypes", "Maintenance-log analysis", "Reporting automation"] },
  { slug: "professional-services", title: "Professional Services", opportunities: ["Research and drafting assistants", "Proposal and report workflows", "Internal knowledge search", "Client-intake automation"] },
  { slug: "financial-technology", title: "Financial Technology", regulated: true, opportunities: ["Document intelligence", "Support and operations automation", "Internal analytics assistants", "Data-pipeline work"] },
  { slug: "healthcare-technology", title: "Healthcare Technology", regulated: true, opportunities: ["Administrative workflow automation", "Knowledge assistants for non-clinical content", "Scheduling and communication flows", "Data-pipeline work"] },
  { slug: "travel", title: "Travel", opportunities: ["Enquiry and itinerary assistants", "Supplier-document processing", "Support automation", "Content workflows"] },
  { slug: "retail", title: "Retail", opportunities: ["Demand and inventory insight dashboards", "Customer-service assistants", "Product-data workflows", "Store-operations reporting"] },
  { slug: "startups", title: "Startups", opportunities: ["AI product prototypes and MVPs", "Automating founder-heavy workflows", "Technical due diligence on AI ideas", "Evaluation for early AI features"] },
];
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
