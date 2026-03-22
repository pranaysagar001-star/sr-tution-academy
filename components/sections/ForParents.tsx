import { Button } from "@/components/ui/Button";

const benefits = [
  "Shortlists prepared for you instead of open-ended searching.",
  "Tutors are vetted before we suggest an introduction.",
  "A demo visit or call before you decide.",
];

type Props = {
  showCta?: boolean;
  id?: string;
};

export function ForParents({ showCta = true, id }: Props) {
  return (
    <section id={id} className="border-b border-neutral-200 bg-white py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
              For parents
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-navy md:text-3xl">
              A structured way to hire a tutor
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-neutral-600">
              We are a matching service, not a crowded tuition floor. You receive considered
              options and clear next steps.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <ul className="grid gap-6">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex min-h-[5.5rem] items-center rounded-xl border border-neutral-200 bg-page px-6 py-5 font-sans text-sm leading-relaxed text-neutral-700"
                >
                  {b}
                </li>
              ))}
            </ul>
            {showCta ? (
              <Button href="/#find-tutor" className="w-fit">
                Submit requirement
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
