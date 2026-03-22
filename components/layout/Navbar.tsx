"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/for-parents", label: "For Parents" },
  { href: "/for-tutors", label: "For Tutors" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-wide text-navy md:text-2xl"
        >
          <span className="text-navy">SR Tuition</span>{" "}
          <span className="text-gold-default">Academy</span>
        </Link>

        <ul className="hidden items-center gap-8 font-sans text-sm font-medium text-neutral-700 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-neutral-700 hover:text-navy">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href="/#find-tutor" className="!px-4 !py-2.5 text-xs lg:text-sm">
            Find a tutor
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-neutral-200 md:hidden"
          aria-expanded={open}
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-5 bg-navy transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-5 bg-navy ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-5 bg-navy transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open ? (
        <div className="border-t border-neutral-200 bg-white md:hidden">
          <ul className="flex flex-col gap-1 px-4 py-4 font-sans text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-md px-3 py-2.5 text-neutral-800 hover:bg-page"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button href="/#find-tutor" className="w-full" onClick={() => setOpen(false)}>
                Find a tutor
              </Button>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
