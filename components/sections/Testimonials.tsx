import { SectionHeading } from "@/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "The demo was arranged within two days. Our daughter finally clicked with someone who explains math clearly.",
    name: "Priya R.",
    role: "Parent, Banjara Hills",
  },
  {
    quote:
      "Transparent process — no pressure, just calm guidance until we found the right fit.",
    name: "Arjun M.",
    role: "Parent, Gachibowli",
  },
  {
    quote:
      "It felt like working with an advisor, not scrolling listings. The tutor we have is excellent.",
    name: "Sneha K.",
    role: "Parent, Jubilee Hills",
  },
];

export function Testimonials() {
  return (
    <section className="border-b border-neutral-200 bg-page py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-0">
        <div className="text-center mb-16">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Experiences
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            What parents and tutors say
          </h2>
          <p className="mt-6 font-serif text-lg leading-relaxed text-neutral-600 max-w-2xl mx-auto">
            Real feedback from families who have found the right educational match through our service.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="text-center space-y-6"
            >
              <p className="font-serif text-lg leading-relaxed text-neutral-700 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer>
                <cite className="not-italic">
                  <span className="font-sans text-base font-medium text-navy">{t.name}</span>
                  <span className="mt-1 block font-sans text-sm text-neutral-500">{t.role}</span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
