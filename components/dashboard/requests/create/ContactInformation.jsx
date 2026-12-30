
"use client";

import { FaPhone, FaCalendarDays } from "react-icons/fa6";

const inputStyle =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

export default function ContactInformation({ formData, updateField }) {
  const today = new Date().toLocaleDateString("en-CA");

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      {/* Heading */}
      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-primary">
          <FaPhone size={18} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground">
            Contact & Required Date
          </h2>
          <p className="mt-1 text-sm text-muted">
            Help potential donors reach you at the right time.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Contact Number */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Contact Number <span className="text-error">*</span>
          </label>

          <div className="relative">
            <FaPhone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary" />

            <input
              type="tel"
              required
              value={formData.contact_number}
              onChange={(e) =>
                updateField("contact_number", e.target.value)
              }
              placeholder="98XXXXXXXX"
              maxLength={15}
              className={`${inputStyle} pl-10`}
            />
          </div>

          <p className="mt-1.5 text-xs text-muted">
            Enter a reachable phone number.
          </p>
        </div>

        {/* Required Date */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Required Date <span className="text-error">*</span>
          </label>

          <div className="relative">
            <FaCalendarDays className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary" />

            <input
              type="date"
              required
              min={today}
              value={formData.required_date}
              onChange={(e) =>
                updateField("required_date", e.target.value)
              }
              className={`${inputStyle} pl-10`}
            />
          </div>

          <p className="mt-1.5 text-xs text-muted">
            When is the blood needed?
          </p>
        </div>
      </div>
    </section>
  );
}
