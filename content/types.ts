export type Status = "now" | "developing" | "future";
export interface Service { slug: string; title: string; short: string; summary: string; status: Status; items: string[]; forExample: string; home?: boolean }
export interface Industry { slug: string; title: string; opportunities: string[]; regulated?: boolean }
export interface LabItem { slug: string; title: string; description: string; stack: string[]; built: boolean; demoUrl?: string }
export interface Post { slug: string; title: string; excerpt: string; category: string; date: string; draft: boolean; body: string[] }
