
"use client";

import { FaUser, FaDroplet } from "react-icons/fa6";

const inputStyle =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

const bloodGroups = [
  "A+", "A-", "B+", "B-",
  "AB+", "AB-", "O+", "O-",
];

export default function PatientInformation({ formData, updateField }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      {/* Heading */}
      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-primary">
          <FaUser size={18} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground">
            Patient & Blood Information
          </h2>
          <p className="mt-1 text-sm text-muted">
            Tell us about the patient and the required blood.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Patient Name */}
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Patient Name
            <span className="ml-1 font-normal text-muted">(Optional)</span>
          </label>

          <input
            type="text"
            value={formData.patient_name}
            onChange={(e) => updateField("patient_name", e.target.value)}
            placeholder="Enter patient's name"
            className={inputStyle}
          />

          <p className="mt-1.5 text-xs text-muted">
            You can leave this empty if you prefer not to share the name.
          </p>
        </div>

        {/* Blood Group */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Required Blood Group <span className="text-error">*</span>
          </label>

          <div className="relative">
            <FaDroplet className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary" />

            <select
              required
              value={formData.blood_group}
              onChange={(e) => updateField("blood_group", e.target.value)}
              className={`${inputStyle} pl-10`}
            >
              <option value="">Select blood group</option>

              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Units */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Units Required <span className="text-error">*</span>
          </label>

          <input
            type="number"
            required
            min="1"
            max="100"
            step="1"
            value={formData.units_required}
            onChange={(e) => updateField("units_required", e.target.value)}
            className={inputStyle}
          />

          <p className="mt-1.5 text-xs text-muted">
            Enter the number of blood units required.
          </p>
        </div>
      </div>
    </section>
  );
}
