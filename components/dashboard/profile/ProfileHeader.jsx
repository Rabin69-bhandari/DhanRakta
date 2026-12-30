
import { FaUserCircle } from "react-icons/fa";

export default function ProfileHeader({ profile }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your personal information and blood donation details.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
        <FaUserCircle className="text-primary" size={22} />

        <div>
          <p className="text-sm font-semibold text-foreground">
            {profile?.full_name || "Your Account"}
          </p>

          <p className="text-xs text-muted">
            {profile?.email || "Personal Account"}
          </p>
        </div>
      </div>
    </div>
  );
}
