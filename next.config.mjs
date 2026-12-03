// Security headers + CSP are assembled here so they follow the env config.
const isProd = process.env.NODE_ENV === "production";
const analytics = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || "none";
const turnstile = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
const plausibleSrc = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js";

const originOf = (u) => { try { return new URL(u).origin; } catch { return ""; } };

const scriptSrc = ["'self'", "'unsafe-inline'"]; // Next.js inline bootstrap; see README "CSP" to move to nonces.
const connectSrc = ["'self'"];
const frameSrc = [];
if (!isProd) scriptSrc.push("'unsafe-eval'");
if (analytics === "plausible") { scriptSrc.push(originOf(plausibleSrc)); connectSrc.push(originOf(plausibleSrc)); }
if (analytics === "ga4") {
  scriptSrc.push("https://www.googletagmanager.com");
  connectSrc.push("https://www.google-analytics.com", "https://*.google-analytics.com", "https://*.analytics.google.com");
}
if (turnstile) { scriptSrc.push("https://challenges.cloudflare.com"); frameSrc.push("https://challenges.cloudflare.com"); }
if (process.env.NEXT_PUBLIC_BOOKING_MODE === "embed" && process.env.NEXT_PUBLIC_BOOKING_URL) {
  frameSrc.push(originOf(process.env.NEXT_PUBLIC_BOOKING_URL));
}

const csp = [
  "default-src 'self'",
  `script-src ${scriptSrc.filter(Boolean).join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src ${connectSrc.filter(Boolean).join(" ")}`,
  frameSrc.length ? `frame-src ${frameSrc.filter(Boolean).join(" ")}` : "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  isProd ? "upgrade-insecure-requests" : "",
].filter(Boolean).join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isProd ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }] : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: process.env.BUILD_STANDALONE === "1" ? "standalone" : undefined,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
};
export default nextConfig;
