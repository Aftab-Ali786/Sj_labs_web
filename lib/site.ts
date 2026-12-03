const clean = (v?: string) => (v && v.trim() ? v.trim() : "");

export const site = {
  name: "SJ AI Labs",
  tagline: "AI-native. Global by design. Built from India.",
  description:
    "SJ AI Labs is an India-born AI engineering company building intelligent agents, AI automation and AI products for businesses worldwide.",
  // Single source of truth for the domain. Change NEXT_PUBLIC_SITE_URL only.
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000").replace(/\/$/, ""),
  founder: { name: "Aftab Ali", title: "Founder" },
  contactEmail: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  bookingUrl: clean(process.env.NEXT_PUBLIC_BOOKING_URL),
  bookingMode: (process.env.NEXT_PUBLIC_BOOKING_MODE === "embed" ? "embed" : "link") as "embed" | "link",
  newsletterEnabled: process.env.NEXT_PUBLIC_NEWSLETTER_ENABLED === "true",
  turnstileSiteKey: clean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
  social: [
    { key: "linkedin", label: "LinkedIn", url: clean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN) },
    { key: "github", label: "GitHub", url: clean(process.env.NEXT_PUBLIC_SOCIAL_GITHUB) },
    { key: "x", label: "X", url: clean(process.env.NEXT_PUBLIC_SOCIAL_X) },
    { key: "youtube", label: "YouTube", url: clean(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE) },
  ],
};

export const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;
