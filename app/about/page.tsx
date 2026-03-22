import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SR Tuition Academy — Hyderabad’s tutor matching service built on verification and clear process.",
};

export default function AboutPage() {
  return (
    <div className="bg-page">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            About
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy md:text-4xl">
            Tutor matching, handled with care
          </h1>
          <div className="mt-8 font-sans text-base leading-relaxed text-neutral-700">
            <p>
              SR Tuition Academy connects families and tutors in Hyderabad through a structured
              matching process. We are not a packed tuition centre — we coordinate introductions
              and follow-through.
            </p>
            <p className="mt-5">
              Tutors are verified; parents receive shortlists; demos are arranged before you
              commit. Our team stays available so next steps are always clear.
            </p>
            <p className="mt-5">
              Whether you prefer home visits, online sessions, or exam-focused support, we align
              format and fit with your brief.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/#find-tutor">Find a tutor</Button>
            <Button href="/contact" variant="outline">
              Contact
            </Button>
          </div>
          <p className="mt-10 font-sans text-sm text-neutral-500">
            More detail:{" "}
            <Link href="/for-parents" className="text-navy underline underline-offset-4">
              For parents
            </Link>
            ,{" "}
            <Link href="/for-tutors" className="text-navy underline underline-offset-4">
              For tutors
            </Link>
            , or{" "}
            <Link href="/contact" className="text-navy underline underline-offset-4">
              Contact
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
