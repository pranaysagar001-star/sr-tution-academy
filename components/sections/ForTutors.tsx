import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL_TUTOR } from "@/lib/whatsapp";

const benefits = [
  {
    title: "Quality introductions",
    description: "Every student request comes from families we&apos;ve personally consulted with."
  },
  {
    title: "Selective matching",
    description: "We connect you with students who truly need your expertise and teaching style."
  },
  {
    title: "Professional coordination",
    description: "Clear terms, transparent process, and respectful communication throughout."
  },
];

type Props = {
  showCta?: boolean;
  id?: string;
};

export function ForTutors({ showCta = true, id }: Props) {
  return (
    <section
      id={id}
      className="border-b border-neutral-200 bg-surface py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
              For educators
            </p>
            <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
              Focus on teaching, not searching
            </h2>
            <p className="font-serif text-lg leading-relaxed text-neutral-600">
              We partner with exceptional educators who value quality introductions over quantity. 
              Our role is to handle the coordination so you can focus on what you do best — teaching.
            </p>
          </div>

          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-gold-default" />
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    {benefit.title}
                  </h3>
                </div>
                <p className="font-sans text-sm leading-relaxed text-neutral-600 pl-5">
                  {benefit.description}
                </p>
              </div>
            ))}
            
            {showCta && (
              <div className="pt-4">
                <Button href="/#become-tutor" className="px-8 py-4 text-base">
                  Apply to join our network
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
