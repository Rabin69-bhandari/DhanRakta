
"use client";

import {
  FaDroplet,
  FaLocationDot,
  FaFloppyDisk,
} from "react-icons/fa6";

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

const bloodGroups = [
  "A+", "A-", "B+", "B-",
  "AB+", "AB-", "O+", "O-",
];

export default function BloodLocationInformation({
  profile,
  updateProfile,
  saveProfile,
  saving,
}) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      {/* Section Heading */}
      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-primary">
          <FaDroplet size={18} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground">
            Blood & Location Information
          </h2>
          <p className="mt-1 text-sm text-muted">
            Manage your blood group and current location.
          </p>
        </div>
      </div>

      <form onSubmit={saveProfile}>
        {/* Blood Information */}
        <div className="mb-8">
          <h3 className="mb-4 text-sm font-bold text-foreground">
            Blood Information
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Blood Group
              </label>

              <select
                value={profile.blood_group}
                onChange={(e) =>
                  updateProfile("blood_group", e.target.value)
                }
                className={inputStyle}
              >
                <option value="">Select blood group</option>

                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center rounded-xl border border-border bg-background px-4 py-3">
              <input
                id="is_available"
                type="checkbox"
                checked={profile.is_available}
                onChange={(e) =>
                  updateProfile("is_available", e.target.checked)
                }
                className="h-4 w-4 accent-primary"
              />

              <label
                htmlFor="is_available"
                className="ml-3 cursor-pointer"
              >
                <span className="block text-sm font-semibold text-foreground">
                  Available to Donate
                </span>
                <span className="mt-1 block text-xs text-muted">
                  Allow people to find you as a donor.
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Location Information */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <FaLocationDot className="text-primary" size={15} />
            <h3 className="text-sm font-bold text-foreground">
              Location Information
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Province
              </label>

              <select
                value={profile.province}
                onChange={(e) =>
                  updateProfile("province", e.target.value)
                }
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

            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                District
              </label>

              <input
                type="text"
                value={profile.district}
                onChange={(e) =>
                  updateProfile("district", e.target.value)
                }
                placeholder="Enter your district"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                City / Municipality
              </label>

              <input
                type="text"
                value={profile.city}
                onChange={(e) =>
                  updateProfile("city", e.target.value)
                }
                placeholder="Enter your city"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Full Address
              </label>

              <input
                type="text"
                value={profile.address}
                onChange={(e) =>
                  updateProfile("address", e.target.value)
                }
                placeholder="Enter your address"
                className={inputStyle}
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-7 flex justify-end border-t border-border pt-6">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FaFloppyDisk size={15} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </section>
  );
}
