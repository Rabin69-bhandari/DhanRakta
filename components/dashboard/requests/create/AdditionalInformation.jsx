
"use client";

import {
  FaTriangleExclamation,
  FaNoteSticky,
} from "react-icons/fa6";

const inputStyle =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

const urgencyOptions = [
  {
    value: "normal",
    label: "Normal",
    description: "Blood is needed as scheduled.",
    style: "border-border bg-background",
    activeStyle: "border-primary bg-surface-muted ring-2 ring-primary/10",
    dot: "bg-green-500",
  },
  {
    value: "urgent",
    label: "Urgent",
    description: "Blood is needed soon.",
    style: "border-border bg-background",
    activeStyle: "border-orange-500 bg-orange-50 ring-2 ring-orange-100",
    dot: "bg-orange-500",
  },
  {
    value: "critical",
    label: "Critical",
    description: "Immediate blood requirement.",
    style: "border-border bg-background",
    activeStyle: "border-red-500 bg-red-50 ring-2 ring-red-100",
    dot: "bg-red-500",
  },
];

export default function AdditionalInformation({
  formData,
  updateField,
}) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      {/* Heading */}
      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-primary">
          <FaTriangleExclamation size={18} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground">
            Urgency & Additional Details
          </h2>
          <p className="mt-1 text-sm text-muted">
            Help donors understand the urgency of this request.
          </p>
        </div>
      </div>

      {/* Urgency */}
      <div>
        <label className="mb-3 block text-sm font-semibold text-foreground">
          Urgency Level <span className="text-error">*</span>
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {urgencyOptions.map((option) => {
            const selected = formData.urgency === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateField("urgency", option.value)}
                aria-pressed={selected}
                className={`rounded-xl border p-4 text-left transition ${
                  selected ? option.activeStyle : option.style
                }`}
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${option.dot}`} />

                  <span className="text-sm font-bold text-foreground">
                    {option.label}
                  </span>
                </div>

                <p className="text-xs leading-5 text-muted">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Additional Notes */}
      <div className="mt-7">
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
          <FaNoteSticky className="text-primary" />
          Additional Notes
          <span className="font-normal text-muted">(Optional)</span>
        </label>

        <textarea
          rows={4}
          maxLength={1000}
          value={formData.additional_notes}
          onChange={(e) =>
            updateField("additional_notes", e.target.value)
          }
          placeholder="Add any additional information that might help donors..."
          className={`${inputStyle} resize-none`}
        />

        <p className="mt-1.5 text-right text-xs text-muted">
          {formData.additional_notes.length}/1000 characters
        </p>
      </div>
    </section>
  );
}
