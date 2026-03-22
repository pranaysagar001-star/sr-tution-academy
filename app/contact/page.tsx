import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact SR Tuition Academy for tutor matching in Hyderabad.",
};

export default function ContactPage() {
  return (
    <div className="bg-page">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Contact
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy md:text-4xl">
            Get in touch
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-neutral-600">
            Forms for{" "}
            <Link href="/#find-tutor" className="text-navy underline underline-offset-4">
              parents
            </Link>{" "}
            and{" "}
            <Link href="/#become-tutor" className="text-navy underline underline-offset-4">
              tutors
            </Link>{" "}
            are on the home page. You can also reach us here.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-6 rounded-xl border border-neutral-200 bg-white p-10 shadow-card md:grid-cols-2 md:p-12">
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Email
            </h2>
            <a
              href="mailto:hello@srtuitionacademy.in"
              className="mt-2 block font-sans text-base font-medium text-navy hover:text-navy/80"
            >
              hello@srtuitionacademy.in
            </a>
          </div>
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Phone
            </h2>
            <a
              href="tel:+919000000000"
              className="mt-2 block font-sans text-base font-medium text-navy hover:text-navy/80"
            >
              +91 90000 00000
            </a>
          </div>
          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
              WhatsApp
            </h2>
            <a
              href="https://wa.me/919000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-sans text-base font-medium text-navy hover:text-navy/80"
            >
              Open chat
            </a>
          </div>
          <div className="md:col-span-2 border-t border-neutral-200 pt-8">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Office
            </h2>
            <p className="mt-2 font-sans text-sm text-neutral-600">Hyderabad, Telangana, India</p>
          </div>
        </div>
      </div>
    </div>
  );
}
