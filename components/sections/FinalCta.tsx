import { ButtonLink } from "@/components/ui";

export function FinalCta({ closing = false }: { closing?: boolean }) {
  return (
    <section className="bg-ink py-20 text-white on-dark md:py-28">
      <div className="container-x">
        <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight md:text-5xl">Have a problem worth solving with AI?</h2>
        <p className="mt-4 font-display text-2xl text-accent-soft md:text-3xl">Let&apos;s build it.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/ai-discovery" label="final_discovery">Start an AI Discovery</ButtonLink>
          <ButtonLink href="/contact" variant="ghost" label="final_contact">Start an AI conversation</ButtonLink>
        </div>
        {closing && (
          <p className="mt-20 font-display text-[clamp(1.75rem,6vw,4rem)] font-semibold uppercase leading-[1.02]">
            <span className="block">The future won&apos;t build itself.</span>
            <span className="block">Let&apos;s build it.</span>
          </p>
        )}
      </div>
    </section>
  );
}
