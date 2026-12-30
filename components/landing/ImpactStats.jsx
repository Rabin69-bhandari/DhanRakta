
import {
  Users,
  HeartHandshake,
  Activity,
  HandHeart,
} from "lucide-react";

const stats = [
  {
    value: "1,250+",
    label: "Registered Donors",
    description: "People ready to help",
    icon: Users,
  },
  {
    value: "850+",
    label: "Donations Made",
    description: "Successful connections",
    icon: HeartHandshake,
  },
  {
    value: "120+",
    label: "Active Requests",
    description: "Requests awaiting support",
    icon: Activity,
  },
  {
    value: "800+",
    label: "People Helped",
    description: "Through donor connections",
    icon: HandHeart,
  },
];

export default function ImpactStats() {
  return (
    <section className="border-y border-border bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Introduction */}
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Our Impact
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Every Connection Matters.
          </h2>

          <p className="mt-3 text-sm text-muted">
            Building a community where people come together to help.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`flex items-center gap-4 rounded-2xl p-5 transition hover:bg-background sm:p-6 lg:rounded-none lg:border-r lg:border-border lg:px-7 ${
                  index === stats.length - 1
                    ? "lg:border-r-0"
                    : ""
                }`}
              >

                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-background text-accent">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                    {stat.value}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {stat.label}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    {stat.description}
                  </p>
                </div>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
