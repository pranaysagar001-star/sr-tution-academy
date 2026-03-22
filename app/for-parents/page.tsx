import type { Metadata } from "next";
import { ForParents } from "@/components/sections/ForParents";
import { FindTutorForm } from "@/components/forms/FindTutorForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "For Parents",
  description:
    "Save time, access vetted tutors, and attend a free demo. Post your requirement with SR Tuition Academy in Hyderabad.",
};

export default function ForParentsPage() {
  return (
    <div className="bg-page">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            For parents
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-navy md:text-5xl">
            A calmer way to find the right tutor
          </h1>
          <p className="mt-6 font-sans text-lg leading-relaxed text-neutral-600">
            Share your child&apos;s needs below. We handle shortlisting, demos, and
            coordination — you stay in control.
          </p>
        </div>

        <div className="mt-14">
          <ForParents showCta={false} />
        </div>

        <div className="mt-16">
          <SectionHeading
            title="Request a tutor"
            subtitle="Tell us about your child. A coordinator will reply with next steps."
          />
          <div id="find-tutor" className="mx-auto max-w-2xl scroll-mt-28">
            <FindTutorForm />
          </div>
        </div>
      </div>
    </div>
  );
}
