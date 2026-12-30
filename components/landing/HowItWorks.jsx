
import Link from "next/link";
import {
  UserPlus,
  Search,
  Handshake,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Register on LifeLink and complete your profile with basic information, including your blood group.",
    icon: UserPlus,
    points: ["Quick registration", "Complete your donor profile"],
  },
  {
    number: "02",
    title: "Find the Right Donor",
    description:
      "Search for potential blood donors using blood group and location to find people who may be able to help.",
    icon: Search,
    points: ["Filter by blood group", "Discover donors by location"],
  },
  {
    number: "03",
    title: "Connect & Make a Difference",
    description:
      "Reach out to potential donors and coordinate the next steps for a blood donation.",
    icon: Handshake,
    points: ["Connect with potential donors", "Coordinate donation support"],
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Simple Process
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            How Does LifeLink Work?
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            Finding a blood donor shouldn't be complicated.
            Follow three simple steps to connect with people
            who can make a difference.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-3xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/5 sm:p-8"
              >

                {/* Number and Icon */}
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-4xl font-bold tracking-tight text-accent/40">
                    {step.number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-primary">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {step.description}
                </p>

                {/* Features */}
                <div className="mt-6 space-y-3">
                  {step.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-accent"
                      />
                      {point}
                    </div>
                  ))}
                </div>

                {/* Bottom Indicator */}
                <div className="mt-8 h-1 w-12 rounded-full bg-accent/50 transition-all duration-300 group-hover:w-20 group-hover:bg-primary" />

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/register"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
          >
            Get Started Today
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}
