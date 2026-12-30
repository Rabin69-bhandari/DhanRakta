
"use client";

import {
  FaUser,
  FaDroplet,
  FaLocationDot,
  FaCircleCheck,
  FaPen,
} from "react-icons/fa6";

const profileFields = [
  "full_name",
  "phone",
  "date_of_birth",
  "gender",
  "blood_group",
  "province",
  "district",
  "city",
  "address",
];

export default function ProfileOverview({ profile }) {
  const completedFields = profileFields.filter((field) =>
    String(profile?.[field] || "").trim()
  ).length;

  const completion = Math.round(
    (completedFields / profileFields.length) * 100
  );

  const location = [
    profile?.city,
    profile?.district,
    profile?.province,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="mb-8 overflow-hidden rounded-2xl border border-border bg-surface">
      {/* Top Background */}
      <div className="h-28 bg-primary sm:h-36" />

      <div className="px-5 pb-6 sm:px-8">
        {/* Avatar and Edit */}
        <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-surface bg-surface-muted text-primary shadow-sm sm:h-28 sm:w-28">
            <FaUser size={42} />
          </div>

          <button
            type="button"
            onClick={() =>
              document
                .getElementById("personal-information")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex w-fit items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-muted"
          >
            <FaPen size={13} />
            Edit Profile
          </button>
        </div>

        {/* User Information */}
        <div className="mt-5">
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            {profile?.full_name || "Your Name"}
          </h2>

          <p className="mt-1 text-sm text-muted">
            {profile?.email || "No email available"}
          </p>
        </div>

        {/* User Details */}
        <div className="mt-6 flex flex-wrap gap-3">
          {profile?.blood_group && (
            <div className="flex items-center gap-2 rounded-lg bg-surface-muted px-3 py-2">
              <FaDroplet className="text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {profile.blood_group}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 rounded-lg bg-surface-muted px-3 py-2">
            <FaLocationDot className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              {location || "Location not added"}
            </span>
          </div>

          <div
            className={`flex items-center gap-2 rounded-lg px-3 py-2 ${
              profile?.is_available
                ? "bg-green-50 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            <FaCircleCheck />
            <span className="text-sm font-semibold">
              {profile?.is_available
                ? "Available to Donate"
                : "Unavailable"}
            </span>
          </div>
        </div>

        {/* Profile Completion */}
        <div className="mt-8 border-t border-border pt-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">
              Profile Completion
            </span>

            <span className="text-sm font-bold text-primary">
              {completion}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${completion}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-muted">
            Complete your profile to help people find you when they need blood.
          </p>
        </div>
      </div>
    </section>
  );
}
