
import {
  SearchCheck,
  ShieldCheck,
  ClipboardList,
  Users,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: SearchCheck,
    title: "Easy Donor Discovery",
    description:
      "Find potential blood donors using blood group and location filters, without unnecessary complications.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Security",
    description:
      "A platform designed to protect user accounts and handle personal information responsibly.",
  },
  {
    icon: ClipboardList,
    title: "Request Management",
    description:
      "Create, track, and manage blood requests through a simple and organized interface.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description:
      "Connect people willing to donate blood with those searching for potential donors.",
  },
];

export default function Features() {
  return (
    <section
      id="about"
      className="bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left Introduction */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Why Choose LifeLink
            </p>

            <h2 className="mt-5 max-w-lg text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Making Blood Donation Connections Simpler.
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-muted sm:text-base">
              Finding a potential blood donor can be challenging
              when time matters. LifeLink brings donor discovery
              and request management together in one accessible platform.
            </p>

            {/* Supporting Points */}
            <div className="mt-8 space-y-4">
              {[
                "Simple and accessible interface",
                "Search based on blood group and location",
                "Organized blood request workflow",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-accent"
                  />

                  <span className="text-sm font-medium text-foreground">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Decorative Quote */}
            <div className="mt-10 border-l-2 border-accent pl-5">
              <p className="text-sm font-medium italic leading-7 text-primary">
                "A small connection can make a meaningful difference."
              </p>
              <p className="mt-2 text-xs font-semibold text-muted">
                THE LIFELINK MISSION
              </p>
            </div>
          </div>

          {/* Right Feature Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background text-accent transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <span className="text-xs font-bold text-accent/60">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-primary">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex justify-end">
                    <ArrowUpRight
                      size={18}
                      className="text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
