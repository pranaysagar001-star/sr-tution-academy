import { Button } from "@/components/ui/Button";

const requests = [
  { classLevel: "Class 10", subject: "Mathematics", location: "Kukatpally" },
  { classLevel: "Class 7", subject: "All subjects", location: "Madhapur" },
  { classLevel: "Inter I Year", subject: "Physics", location: "Secunderabad" },
  { classLevel: "Class 12", subject: "Chemistry (CBSE)", location: "Jubilee Hills" },
  { classLevel: "Adult learner", subject: "Spoken English", location: "Kondapur" },
  { classLevel: "Class 9", subject: "IIT foundation", location: "Banjara Hills" },
];

export function LiveStudentRequests() {
  return (
    <section className="border-b border-neutral-200 bg-white py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-0">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Current demand
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-navy md:text-3xl">
            Recent student requirements
          </h2>
          <p className="mt-3 font-sans text-base text-neutral-600">
            Illustrative requests from families in Hyderabad. New requirements are added as
            they are confirmed.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {requests.map((r) => (
            <div
              key={`${r.classLevel}-${r.subject}-${r.location}`}
              className="flex h-full flex-col rounded-xl border border-neutral-200 bg-page p-6"
            >
              <dl className="grid flex-1 gap-4 font-sans text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                    Class
                  </dt>
                  <dd className="mt-1 text-neutral-900">{r.classLevel}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                    Subject
                  </dt>
                  <dd className="mt-1 text-neutral-900">{r.subject}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                    Location
                  </dt>
                  <dd className="mt-1 text-neutral-900">{r.location}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center font-sans text-sm text-neutral-600">
          Full contact details are available to registered tutors after verification.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/#become-tutor">Tutor registration</Button>
          <Button href="/for-tutors" variant="outline">
            How it works for tutors
          </Button>
        </div>
      </div>
    </section>
  );
}
