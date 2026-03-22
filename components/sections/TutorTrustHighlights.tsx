const highlights = [
  {
    title: "Registration until match",
    body: "Your registration stays active until you are successfully introduced to a student — not a time-limited listing.",
  },
  {
    title: "Reviewed requirements",
    body: "Family briefs are checked by our team before they are shared with tutors.",
  },
  {
    title: "Structured access",
    body: "Approved tutors see current requirements in one clear view.",
  },
  {
    title: "Controlled distribution",
    body: "Each requirement is shared with a limited number of tutors to keep introductions meaningful.",
  },
];

export function TutorTrustHighlights() {
  return (
    <section className="border-b border-neutral-200 bg-page py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            For tutors
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-navy md:text-3xl">
            Why tutors work with us
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-8 shadow-card"
            >
              <h3 className="font-serif text-lg font-semibold text-navy">{h.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">{h.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
