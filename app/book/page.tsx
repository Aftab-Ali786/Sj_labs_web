import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { ButtonLink, PageHeader, Section } from "@/components/ui";

export const metadata = buildMetadata({ title: "Book an AI Discovery", description: "Book an AI Discovery call with SJ AI Labs.", path: "/book" });

// Set NEXT_PUBLIC_BOOKING_URL (Cal.com, Calendly, etc.) to enable. NEXT_PUBLIC_BOOKING_MODE=embed shows it inline.
export default function Page() {
  const url = site.bookingUrl;
  return (
    <>
      <PageHeader title="Book an AI Discovery" intro="Pick a time to talk through your problem with our team." />
      <Section>
        {!url ? (
          <div className="card max-w-2xl">
            <h2 className="text-2xl font-semibold">Online scheduling is coming soon</h2>
            <p className="mt-2 text-muted">For now, send us a short description and we will reply with times that work.</p>
            <div className="mt-6"><ButtonLink href="/ai-discovery#start">Start an AI Discovery</ButtonLink></div>
          </div>
        ) : site.bookingMode === "embed" ? (
          <iframe src={url} title="Book an AI Discovery call" className="h-[760px] w-full rounded-lg border border-line bg-white" loading="lazy" />
        ) : (
          <div className="card max-w-2xl">
            <h2 className="text-2xl font-semibold">Choose a time</h2>
            <p className="mt-2 text-muted">You will be taken to our scheduling page.</p>
            <a href={url} rel="noopener noreferrer" target="_blank" data-track="booking_click" className="btn-primary mt-6">Book an AI Discovery</a>
          </div>
        )}
      </Section>
    </>
  );
}
