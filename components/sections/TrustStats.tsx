const stats = [
  { value: "500+", label: "Students matched", sub: "Hyderabad and online" },
  { value: "Verified", label: "Tutor screening", sub: "Consistent quality bar" },
  { value: "48h", label: "Typical response", sub: "From enquiry to next step" },
  { value: "100%", label: "Human coordination", sub: "No automated matching" },
];

export function TrustStats() {
  return (
    <section className="border-b border-neutral-200 bg-white py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex h-full flex-col rounded-xl border border-neutral-200 bg-page p-8"
            >
              <p className="font-serif text-2xl font-semibold text-navy md:text-3xl">{s.value}</p>
              <p className="mt-2 font-sans text-sm font-medium text-neutral-900">{s.label}</p>
              <p className="mt-2 font-sans text-sm text-neutral-600">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
