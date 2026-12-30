
"use client";

import { FaHospital, FaLocationDot } from "react-icons/fa6";

const inputStyle =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

const provinces = [
  "Koshi Province",
  "Madhesh Province",
  "Bagmati Province",
  "Gandaki Province",
  "Lumbini Province",
  "Karnali Province",
  "Sudurpashchim Province",
];

export default function HospitalInformation({ formData, updateField }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      {/* Heading */}
      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-primary">
          <FaHospital size={18} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground">
            Hospital & Location
          </h2>
          <p className="mt-1 text-sm text-muted">
            Where does the patient need blood?
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Hospital Name */}
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Hospital Name <span className="text-error">*</span>
          </label>

          <div className="relative">
            <FaHospital className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary" />

            <input
              type="text"
              required
              value={formData.hospital_name}
              onChange={(e) =>
                updateField("hospital_name", e.target.value)
              }
              placeholder="Enter hospital name"
              className={`${inputStyle} pl-10`}
            />
          </div>
        </div>

        {/* Province */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Province <span className="text-error">*</span>
          </label>

          <select
            required
            value={formData.province}
            onChange={(e) => updateField("province", e.target.value)}
            className={inputStyle}
          >
            <option value="">Select province</option>

            {provinces.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>
        </div>

        {/* District */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            District <span className="text-error">*</span>
          </label>

          <input
            type="text"
            required
            value={formData.district}
            onChange={(e) => updateField("district", e.target.value)}
            placeholder="Enter district"
            className={inputStyle}
          />
        </div>

        {/* City */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            City / Municipality <span className="text-error">*</span>
          </label>

          <input
            type="text"
            required
            value={formData.city}
            onChange={(e) => updateField("city", e.target.value)}
            placeholder="Enter city or municipality"
            className={inputStyle}
          />
        </div>

        {/* Address */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Hospital Address
            <span className="ml-1 font-normal text-muted">(Optional)</span>
          </label>

          <div className="relative">
            <FaLocationDot className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary" />

            <input
              type="text"
              value={formData.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="Enter hospital address"
              className={`${inputStyle} pl-10`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
