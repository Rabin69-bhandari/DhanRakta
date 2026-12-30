
"use client";

import { FaUser, FaFloppyDisk } from "react-icons/fa6";

const inputStyle =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60";

export default function PersonalInformation({
  profile,
  updateProfile,
  saveProfile,
  saving,
}) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">

      {/* Header */}
      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-primary">
          <FaUser size={18} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground">
            Personal Information
          </h2>

          <p className="mt-1 text-sm text-muted">
            Manage your basic personal details.
          </p>
        </div>
      </div>

      <form onSubmit={saveProfile}>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Full Name
            </label>

            <input
              type="text"
              required
              value={profile.full_name}
              onChange={(e) =>
                updateProfile("full_name", e.target.value)
              }
              placeholder="Enter your full name"
              className={inputStyle}
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Email Address
            </label>

            <input
              type="email"
              value={profile.email}
              disabled
              className={inputStyle}
            />

            <p className="mt-1 text-xs text-muted">
              Email is managed through your account settings.
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Phone Number
            </label>

            <input
              type="tel"
              value={profile.phone}
              onChange={(e) =>
                updateProfile("phone", e.target.value)
              }
              placeholder="98XXXXXXXX"
              className={inputStyle}
            />
          </div>

          {/* Date of Birth */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Date of Birth
            </label>

            <input
              type="date"
              value={profile.date_of_birth}
              onChange={(e) =>
                updateProfile("date_of_birth", e.target.value)
              }
              max={new Date().toISOString().split("T")[0]}
              className={inputStyle}
            />
          </div>

          {/* Gender */}
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Gender
            </label>

            <select
              value={profile.gender}
              onChange={(e) =>
                updateProfile("gender", e.target.value)
              }
              className={inputStyle}
            >
              <option value="">Select your gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer_not_to_say">
                Prefer not to say
              </option>
            </select>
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
