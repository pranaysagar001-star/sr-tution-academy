import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  {
    title: "Verified tutors",
    desc: "Identity and qualifications are reviewed before introduction.",
  },
  {
    title: "Personalised shortlists",
    desc: "We align pace, level, and format with what you asked for — not generic lists.",
  },
  {
    title: "Responsive coordination",
    desc: "A single point of contact keeps your enquiry moving.",
  },
  {
    title: "Clear process",
    desc: "You know what happens at each stage before you commit.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-b border-neutral-200 bg-white py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <SectionHeading
          eyebrow="Our approach"
          title="Why families use SR Tuition Academy"
          subtitle="Matching handled with the care you would expect from a professional service."
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {items.map((item) => (
            <li
              key={item.title}
              className="flex h-full flex-col rounded-xl border border-neutral-200 bg-page p-8"
            >
              <h3 className="font-serif text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
