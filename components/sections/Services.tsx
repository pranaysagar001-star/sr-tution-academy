import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  {
    title: "Home tuition",
    desc: "One-to-one sessions at your home in Hyderabad.",
  },
  {
    title: "Online tuition",
    desc: "Remote lessons with agreed tools and schedule.",
  },
  {
    title: "Group classes",
    desc: "Small groups when your goals suit collaborative learning.",
  },
  {
    title: "Exam preparation",
    desc: "Focused support for boards and entrance milestones.",
  },
];

export function Services() {
  return (
    <section className="border-b border-neutral-200 bg-page py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <SectionHeading
          eyebrow="Formats"
          title="What we match"
          subtitle="We place tutors across these formats according to your brief."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {services.map((s) => (
            <article
              key={s.title}
              className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-8 shadow-card"
            >
              <h3 className="font-serif text-lg font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
