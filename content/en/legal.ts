export interface LegalDoc { slug: string; title: string; summary: string; sections: { h: string; p: string }[] }

export const legalNotice =
  "Draft placeholder. This document is a structural outline only and must be reviewed and completed by a qualified legal professional before production launch. It does not constitute legal advice or a legally binding policy.";

const S = (h: string) => ({ h, p: "To be drafted and reviewed by a qualified professional." });

export const legalDocs: LegalDoc[] = [
  { slug: "privacy-policy", title: "Privacy Policy", summary: "How personal data submitted through this site is collected, used and protected.", sections: ["Who is responsible for your data", "What we collect (contact, careers and newsletter forms; analytics if enabled)", "Why we collect it and legal basis", "Who we share it with (processors such as email or CRM providers)", "International transfers", "Retention", "Your rights and how to exercise them", "Contact details"].map(S) },
  { slug: "terms-of-service", title: "Terms of Service", summary: "The terms for using this website.", sections: ["Acceptance of terms", "Use of the website", "Intellectual property", "Disclaimers and limits of liability", "Governing law and jurisdiction", "Changes to these terms"].map(S) },
  { slug: "cookie-policy", title: "Cookie Policy", summary: "Which cookies and similar technologies this site uses.", sections: ["What cookies are", "Cookies in use (list once analytics/anti-spam providers are chosen)", "Managing consent", "Changes to this policy"].map(S) },
  { slug: "disclaimer", title: "Disclaimer", summary: "General information disclaimer.", sections: ["Information provided is general", "No guarantee of outcomes", "Third-party links"].map(S) },
  { slug: "ai-usage-policy", title: "AI Usage Policy", summary: "How SJ AI Labs uses AI in its own work and in client delivery.", sections: ["Principles", "Human oversight", "Client data and model providers", "Limitations of AI outputs", "Reporting concerns"].map(S) },
  { slug: "intellectual-property", title: "Intellectual Property", summary: "Ownership of site content, trademarks and client work.", sections: ["Site content and trademarks", "Client work and ownership (agreed per contract)", "Third-party and open-source components", "Reporting infringement"].map(S) },
];
export const getLegal = (slug: string) => legalDocs.find((d) => d.slug === slug);
