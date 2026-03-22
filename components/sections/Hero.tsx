import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL_CHAT, WHATSAPP_URL_INSTANT } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative border-b border-neutral-200 bg-page py-32 sm:px-6 lg:px-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-subtle/20 via-transparent to-transparent opacity-30" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-0 text-center">
        <div className="space-y-8">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-default">
              HYDERABAD · PREMIUM TUTOR MATCHING
            </p>
            <h1 className="mt-6 font-serif text-5xl font-semibold leading-tight tracking-tight text-navy sm:text-6xl lg:text-7xl">
              Find Perfect Tutor for Your Child<br />
              in Hyderabad
            </h1>
            <p className="mt-8 font-sans text-lg leading-relaxed text-neutral-600">
              Verified tutors. Personalized matching. Trusted by parents.
            </p>
          </div>

          <div className="flex flex-col gap-4 items-center sm:flex-row sm:justify-center">
            <Button href="/#find-tutor" className="px-8 py-4 text-base transition-all duration-300 hover:shadow-lg hover:shadow-gold-default/20">
              Find a Tutor
            </Button>
            <Button href="/#become-tutor" variant="outline" className="px-8 py-4 text-base transition-all duration-300 hover:shadow-lg hover:shadow-gold-default/20">
              Become a Tutor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
