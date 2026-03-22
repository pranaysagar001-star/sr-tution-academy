import { SectionHeading } from "@/components/ui/SectionHeading";
import { FindTutorForm } from "@/components/forms/FindTutorForm";
import { BecomeTutorForm } from "@/components/forms/BecomeTutorForm";

export function FormsSection() {
  return (
    <section className="border-b border-neutral-200 bg-page py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <SectionHeading
          eyebrow="Contact"
          title="Send a brief"
          subtitle="Parents and tutors can use the forms below. We reply to each submission directly."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-8">
          <div id="find-tutor" className="scroll-mt-28">
            <FindTutorForm />
          </div>
          <div id="become-tutor" className="scroll-mt-28">
            <BecomeTutorForm />
          </div>
        </div>
      </div>
    </section>
  );
}
