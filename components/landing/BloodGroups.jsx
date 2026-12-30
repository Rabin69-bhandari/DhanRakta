
import Link from "next/link";
import { Droplet, ArrowRight, Search } from "lucide-react";

const bloodGroups = [
  "A+", "A-", "B+", "B-",
  "AB+", "AB-", "O+", "O-",
];

export default function BloodGroups() {
  return (
    <section
      id="blood-groups"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Blood Compatibility Starts Here
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Explore Blood Groups
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            Every blood group matters. Select your blood group
            to start discovering potential donors in your community.
          </p>
        </div>

        {/* Blood Group Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
          {bloodGroups.map((group) => (
            <Link
              key={group}
              href={`/donors?bloodGroup=${encodeURIComponent(group)}`}
              className="group rounded-2xl border border-border bg-background p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-white hover:shadow-xl hover:shadow-primary/5 sm:p-8"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-accent shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                <Droplet size={27} strokeWidth={1.8} />
              </div>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-primary">
                {group}
              </h3>

              <p className="mt-2 text-xs font-medium text-muted">
                Blood Group
              </p>

              <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                Explore
                <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>

        {/* Donor Search CTA */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-primary p-7 sm:p-10 lg:p-12">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

            <div className="max-w-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
                <Search size={24} />
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Looking for a Blood Donor?
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/70">
                Don't know where to start? Search for potential donors
                using your required blood group and location.
              </p>
            </div>

            <Link
              href="/donors"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-background"
            >
              Find Donors
              <ArrowRight size={17} />
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
