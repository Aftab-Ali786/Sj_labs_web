import { ButtonLink } from "@/components/ui";
import { AgentShowcase } from "./AgentShowcase";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-28 text-white on-dark md:pb-24 md:pt-40">
      <div aria-hidden className="hero-grid absolute inset-0" />
      <div className="container-x relative">
        <h1 className="font-display text-[clamp(2.75rem,10.5vw,7rem)] font-semibold uppercase leading-[0.95] tracking-tight">
          <span className="block">AI-native.</span>
          <span className="block">Global by design.</span>
          <span className="block">Built from India.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-dark md:text-xl">
          We build intelligent agents, AI-powered automation, digital products and next-generation software systems for businesses ready to work differently.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/ai-discovery" label="hero_discovery">Start an AI Discovery</ButtonLink>
          <ButtonLink href="/services" variant="ghost" label="hero_explore">Explore What We Build</ButtonLink>
        </div>
        <AgentShowcase />
      </div>
    </section>
  );
}
