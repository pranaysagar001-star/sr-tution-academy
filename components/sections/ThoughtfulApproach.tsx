import { SectionHeading } from "@/components/ui/SectionHeading";

export function ThoughtfulApproach() {
  return (
    <section className="border-b border-neutral-200 bg-surface py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-0">
        <div className="text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Our philosophy
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            A More Thoughtful Approach to Tutoring
          </h2>
          <p className="mt-6 font-serif text-xl leading-relaxed text-neutral-600">
            We believe the right educator can transform a child&apos;s relationship with learning. 
            That&apos;s why we don&apos;t just connect tutors and students — we curate meaningful educational partnerships.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-6 h-16 w-16 rounded-full bg-gold-subtle flex items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-gold-default" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-navy">
              Personalized matching
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">
              We take time to understand your child&apos;s learning style, personality, and academic goals before suggesting any tutors.
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto mb-6 h-16 w-16 rounded-full bg-gold-subtle flex items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-gold-default" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-navy">
              No random listings
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">
              Every tutor in our network has been carefully vetted for expertise, teaching ability, and character.
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto mb-6 h-16 w-16 rounded-full bg-gold-subtle flex items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-gold-default" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-navy">
              Carefully selected tutors
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">
              We look beyond credentials to find educators who are patient, communicative, and genuinely passionate about teaching.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
