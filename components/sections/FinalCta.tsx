import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL_CHAT, WHATSAPP_URL_INSTANT } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="bg-page py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <div className="rounded-xl border border-neutral-200 bg-navy px-8 py-14 text-center shadow-card md:px-12 md:py-16">
          <h2 className="font-serif text-2xl font-semibold text-white md:text-3xl">
            Next step
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-sans text-sm leading-relaxed text-white/75">
            Submit a requirement or register as a tutor. We respond in person, not with
            automated templates.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/#find-tutor">Find a tutor</Button>
            <Button
              href="/#become-tutor"
              variant="outline"
              className="border-white/40 !bg-transparent !text-white hover:!bg-white/10"
            >
              Tutor registration
            </Button>
          </div>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href={WHATSAPP_URL_CHAT}
              variant="outline"
              className="border-white/40 !bg-transparent !text-white hover:!bg-white/10"
            >
              Chat on WhatsApp
            </Button>
            <Button
              href={WHATSAPP_URL_INSTANT}
              variant="outline"
              className="border-white/40 !bg-transparent !text-white hover:!bg-white/10"
            >
              Speak with us now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
