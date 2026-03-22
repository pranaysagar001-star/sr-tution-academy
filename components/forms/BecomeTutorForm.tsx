"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { inputClass, labelClass } from "@/components/forms/fieldStyles";

export type BecomeTutorPayload = {
  name: string;
  phone: string;
  subjects: string;
  experience: string;
  location: string;
};

const initial: BecomeTutorPayload = {
  name: "",
  phone: "",
  subjects: "",
  experience: "",
  location: "",
};

export function BecomeTutorForm() {
  const [data, setData] = useState(initial);
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    console.log("Become a Tutor:", data);
    setSuccess(true);
    setData(initial);
  }

  return (
    <div className="h-full rounded-xl border border-neutral-200 bg-white p-8 shadow-card md:p-10">
      <h3 className="font-serif text-xl font-semibold text-navy md:text-2xl">
        Tutor registration
      </h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">
        Submit your profile for review. We contact you before sharing family requirements.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>
            Name
            <input
              required
              id="bt-name"
              className={inputClass}
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="Full name"
            />
          </label>
          <label className={labelClass}>
            Phone
            <input
              required
              id="bt-phone"
              type="tel"
              className={inputClass}
              value={data.phone}
              onChange={(e) => setData({ ...data, phone: e.target.value })}
              placeholder="+91"
            />
          </label>
        </div>

        <label className={labelClass}>
          Subjects
          <input
            required
            id="bt-subjects"
            className={inputClass}
            value={data.subjects}
            onChange={(e) => setData({ ...data, subjects: e.target.value })}
            placeholder="e.g. CBSE Mathematics"
          />
        </label>

        <label className={labelClass}>
          Experience
          <textarea
            required
            id="bt-experience"
            rows={3}
            className={inputClass}
            value={data.experience}
            onChange={(e) => setData({ ...data, experience: e.target.value })}
            placeholder="Teaching background, levels taught"
          />
        </label>

        <label className={labelClass}>
          Location
          <input
            required
            id="bt-location"
            className={inputClass}
            value={data.location}
            onChange={(e) => setData({ ...data, location: e.target.value })}
            placeholder="Areas or online"
          />
        </label>

        <Button type="submit" variant="secondary" className="w-full sm:w-auto">
          Submit
        </Button>
      </form>

      {success ? (
        <div
          className="mt-6 rounded-lg border border-neutral-200 bg-page px-4 py-3 font-sans text-sm text-neutral-800"
          role="status"
        >
          Thank you. We will review your application and be in touch.
        </div>
      ) : null}
    </div>
  );
}
