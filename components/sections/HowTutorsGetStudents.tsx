import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    n: "01",
    title: "Register",
    desc: "Submit your subjects, areas, and experience for review.",
  },
  {
    n: "02",
    title: "Verification",
    desc: "We validate profiles before sharing family requirements.",
  },
  {
    n: "03",
    title: "Select leads",
    desc: "Choose opportunities that suit your schedule and expertise.",
  },
  {
    n: "04",
    title: "Demo & start",
    desc: "Meet the family, confirm fit, and begin teaching.",
  },
];

export function HowTutorsGetStudents() {
  return (
    <section className="border-b border-neutral-200 bg-white py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <SectionHeading
          eyebrow="For tutors"
          title="How tutors receive introductions"
          subtitle="From registration to your first engaged learner."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => (
            <div
              key={step.n}
              className="flex h-full flex-col rounded-xl border border-neutral-200 bg-page p-8"
            >
              <span className="font-sans text-xs font-semibold text-neutral-500">{step.n}</span>
              <h3 className="mt-3 font-serif text-lg font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
