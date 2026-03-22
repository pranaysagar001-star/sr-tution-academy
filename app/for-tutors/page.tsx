import type { Metadata } from "next";
import { ForTutors } from "@/components/sections/ForTutors";
import { BecomeTutorForm } from "@/components/forms/BecomeTutorForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "For Tutors",
  description:
    "Join SR Tuition Academy — verified introductions for tutors in Hyderabad. Structured coordination and clear process.",
};

export default function ForTutorsPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            For tutors
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-navy md:text-5xl">
            Grow with a premium matching partner
          </h1>
          <p className="mt-6 font-sans text-lg leading-relaxed text-neutral-600">
            We introduce you to families we have already qualified, with clear communication
            at each step.
          </p>
        </div>

        <div className="mt-12">
          <ForTutors showCta={false} />
        </div>

        <div className="mt-16 rounded-xl border border-neutral-200 bg-white px-6 py-12 md:px-10">
          <SectionHeading
            title="Tutor registration"
            subtitle="Share your subjects and background. We verify each profile before sharing family requirements."
          />
          <div id="become-tutor" className="mx-auto max-w-2xl scroll-mt-28">
            <BecomeTutorForm />
          </div>
        </div>
      </div>
    </div>
  );
}
