import { SectionHeading } from "@/components/ui/SectionHeading";

export function PricingTrust() {
  return (
    <section className="border-b border-neutral-200 bg-page py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <SectionHeading
          eyebrow="Process"
          title="How we work"
          subtitle="The same principles for families and for tutors: clarity first, then commitment."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-8">
          <div className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-10 shadow-card">
            <h3 className="font-serif text-xl font-semibold text-navy">For parents</h3>
            <ul className="mt-6 flex flex-col gap-4 font-sans text-sm leading-relaxed text-neutral-700">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                Complimentary demo before you commit to a tutor.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                You confirm the tutor before any formal engagement proceeds.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                Your coordinator explains each step in plain language.
              </li>
            </ul>
          </div>

          <div className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-10 shadow-card">
            <h3 className="font-serif text-xl font-semibold text-navy">For tutors</h3>
            <ul className="mt-6 flex flex-col gap-4 font-sans text-sm leading-relaxed text-neutral-700">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                Registration and verification before access to family briefs.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                Introductions proceed only when both sides wish to continue.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                Ongoing teaching arrangements are between you and the family; we handle
                coordination up to the introduction.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
