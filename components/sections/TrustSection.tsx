import { SectionHeading } from "@/components/ui/SectionHeading";

const trustPoints = [
  {
    title: "Verified tutors",
    description: "Every educator undergoes thorough background verification and teaching assessment before joining our network."
  },
  {
    title: "Personal coordination", 
    description: "Your dedicated coordinator understands your needs and guides you through every step of the matching process."
  },
  {
    title: "Ongoing support",
    description: "We remain available to ensure the tutoring relationship is working well for both your child and the tutor."
  },
  {
    title: "Quality over quantity",
    description: "We focus on finding the perfect match rather than presenting overwhelming options or rushing decisions."
  }
];

export function TrustSection() {
  return (
    <section className="border-b border-neutral-200 bg-surface py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-0">
        <div className="text-center mb-16">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Why families trust us
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            Built on trust and transparency
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {trustPoints.map((point, index) => (
            <div key={index} className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 h-2 w-2 rounded-full bg-gold-default shrink-0" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    {point.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
