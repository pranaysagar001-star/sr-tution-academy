import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    n: "01",
    title: "Share requirement",
    desc: "Tell us about your child&apos;s learning needs and preferences.",
  },
  {
    n: "02", 
    title: "We shortlist tutors",
    desc: "We carefully select tutors who match your specific requirements.",
  },
  {
    n: "03",
    title: "Demo session",
    desc: "Meet tutor in a complimentary session before deciding.",
  },
  {
    n: "04",
    title: "Start learning",
    desc: "Begin regular sessions with clear expectations and support.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-b border-neutral-200 bg-page py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <SectionHeading
          eyebrow="Our process"
          title="How it works"
          subtitle="Four clear steps from your first inquiry to the first lesson."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.n}
              className="text-center"
            >
              <div className="mb-6 text-center">
                <span className="font-serif text-4xl font-light text-gold-default">
                  {step.n}
                </span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-navy">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
