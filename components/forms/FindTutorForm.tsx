"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { inputClass, labelClass } from "@/components/forms/fieldStyles";

export type FindTutorPayload = {
  name: string;
  phone: string;
  studentClass: string;
  subject: string;
  location: string;
  preferredTime: string;
};

const initial: FindTutorPayload = {
  name: "",
  phone: "",
  studentClass: "",
  subject: "",
  location: "",
  preferredTime: "",
};

export function FindTutorForm() {
  const [data, setData] = useState(initial);
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    console.log("Find a Tutor:", {
      name: data.name,
      phone: data.phone,
      class: data.studentClass,
      subject: data.subject,
      location: data.location,
      preferredTime: data.preferredTime,
    });
    setSuccess(true);
    setData(initial);
  }

  return (
    <div className="h-full rounded-xl border border-neutral-200 bg-white p-8 shadow-card md:p-10">
      <h3 className="font-serif text-xl font-semibold text-navy md:text-2xl">
        Request a tutor
      </h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">
        We read every submission and reply with next steps.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>
            Name
            <input
              required
              id="ft-name"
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
              id="ft-phone"
              type="tel"
              className={inputClass}
              value={data.phone}
              onChange={(e) => setData({ ...data, phone: e.target.value })}
              placeholder="+91"
            />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>
            Class
            <input
              required
              id="ft-class"
              className={inputClass}
              value={data.studentClass}
              onChange={(e) => setData({ ...data, studentClass: e.target.value })}
              placeholder="e.g. Class 10"
            />
          </label>
          <label className={labelClass}>
            Subject
            <input
              required
              id="ft-subject"
              className={inputClass}
              value={data.subject}
              onChange={(e) => setData({ ...data, subject: e.target.value })}
              placeholder="e.g. Mathematics"
            />
          </label>
        </div>

        <label className={labelClass}>
          Location
          <input
            required
            id="ft-location"
            className={inputClass}
            value={data.location}
            onChange={(e) => setData({ ...data, location: e.target.value })}
            placeholder="Area in Hyderabad"
          />
        </label>

        <label className={labelClass}>
          Preferred time
          <input
            required
            id="ft-time"
            className={inputClass}
            value={data.preferredTime}
            onChange={(e) => setData({ ...data, preferredTime: e.target.value })}
            placeholder="e.g. weekday evenings"
          />
        </label>

        <Button type="submit" className="w-full sm:w-auto">
          Submit
        </Button>
      </form>

      {success ? (
        <div
          className="mt-6 rounded-lg border border-neutral-200 bg-page px-4 py-3 font-sans text-sm text-neutral-800"
          role="status"
        >
          Thank you. We have received your details and will contact you shortly.
        </div>
      ) : null}
    </div>
  );
}
