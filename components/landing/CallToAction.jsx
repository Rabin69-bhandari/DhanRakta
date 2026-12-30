
import Link from "next/link";
import {
  HeartHandshake,
  ArrowRight,
  Heart,
  Users,
} from "lucide-react";

export default function CallToAction() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary px-6 py-16 sm:px-12 sm:py-20 lg:px-20">

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-14 h-60 w-60 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

        {/* Content */}
        <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">

          {/* Icon */}
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white">
            <HeartHandshake size={32} strokeWidth={1.7} />
          </div>

          {/* Label */}
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Be Part of Something Meaningful
          </p>

          {/* Heading */}
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your One Step Could Make a Difference.
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
            Whether you want to donate blood or find someone
            who can help, LifeLink brings people closer.
            Join a community built around helping one another.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">

            <Link
              href="/register?role=donor"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-background"
            >
              <Heart size={17} />
              Become a Donor
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/donors"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              <Users size={17} />
              Find a Donor
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* Bottom Note */}
          <p className="mt-8 text-xs text-white/50">
            Every connection begins with a single step.
          </p>

        </div>
      </div>
    </section>
  );
}
