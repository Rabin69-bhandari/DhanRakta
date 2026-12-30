
import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  Search,
  MapPin,
  ShieldCheck,
  Users,
  Droplets,
} from "lucide-react";

const bloodGroups = [
  "A+", "A-", "B+", "B-",
  "AB+", "AB-", "O+", "O-",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-background"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[400px] w-[400px] rounded-full bg-surface-muted blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:px-10">

        {/* Left Content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Connecting donors. Supporting lives.
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Connecting Hearts.
            <span className="block text-accent">
              Making Every Connection Count.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Finding a blood donor shouldn't be complicated.
            Discover potential donors, connect with your community,
            and make a difference when it matters most.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/donors"
              className="group flex items-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-xl shadow-primary/15 transition duration-300 hover:-translate-y-1 hover:bg-primary/90"
            >
              <Search size={18} />
              Find Blood Donors
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/register"
              className="flex items-center gap-2 rounded-xl border border-border bg-white px-6 py-4 text-sm font-semibold text-primary transition hover:border-accent hover:bg-white"
            >
              <HeartPulse size={18} />
              Become a Donor
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-accent" />
              Secure Platform
            </div>

            <div className="flex items-center gap-2">
              <Users size={17} className="text-accent" />
              Community Driven
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-lg">

          <div className="absolute inset-8 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-primary/10 sm:p-8">

            {/* Card Header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted">
                  Find the right connection
                </p>
                <h2 className="mt-1 text-xl font-bold text-primary">
                  Donor Search
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-accent">
                <Droplets size={26} />
              </div>
            </div>

            {/* Blood Group Selector */}
            <div className="mt-8 rounded-2xl bg-background p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Select Blood Group
              </p>

              <div className="mt-4 grid grid-cols-4 gap-3">
                {bloodGroups.map((group) => (
                  <div
                    key={group}
                    className="flex aspect-square items-center justify-center rounded-xl border border-border bg-white text-lg font-bold text-primary transition hover:border-accent hover:bg-accent/10"
                  >
                    {group}
                  </div>
                ))}
              </div>
            </div>

            {/* Location Card */}
            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-border p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-primary">
                <MapPin size={22} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold text-primary">
                  Location-based search
                </p>
                <p className="mt-1 text-xs text-muted">
                  Discover potential donors near you.
                </p>
              </div>
            </div>

            {/* Search Button */}
            <Link
              href="/donors"
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary py-4 text-sm font-semibold text-white transition hover:bg-primary/90"
            >
              <Search size={17} />
              Find Donors
            </Link>
          </div>

          {/* Floating Card */}
          <div className="absolute -left-7 top-24 hidden items-center gap-3 rounded-2xl border border-border bg-white p-4 shadow-xl sm:flex">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-primary">
              <HeartPulse size={23} />
            </div>

            <div>
              <p className="text-sm font-bold text-primary">
                Be Someone's Help
              </p>
              <p className="text-xs text-muted">
                Join the donor community
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
