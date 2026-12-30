
import Link from "next/link";

import {
  FaHeartPulse,
  FaInstagram,
  FaFacebookF,
  FaEnvelope,
  FaLocationDot,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const platformLinks = [
  { name: "Home", href: "#home" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Blood Groups", href: "#blood-groups" },
  { name: "About Us", href: "#about" },
];

const accountLinks = [
  { name: "Find Donors", href: "/donors" },
  { name: "Become a Donor", href: "/register?role=donor" },
  { name: "Login", href: "/login" },
  { name: "Register", href: "/register" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-10">

        {/* Main Footer */}
        <div className="grid gap-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <FaHeartPulse size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  LifeLink
                </h2>

                <p className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-white/60">
                  BLOOD DONATION PORTAL
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-8 text-white/65">
              Connecting people who need blood with people
              willing to donate. Every connection matters,
              and every helping hand counts.
            </p>

            {/* Contact Information */}
            <div className="mt-7 space-y-4">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <FaEnvelope className="shrink-0 text-accent" size={16} />

                <a
                  href="mailto:contact@lifelink.com"
                  className="transition hover:text-white"
                >
                  contact@lifelink.com
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm text-white/70">
                <FaLocationDot className="shrink-0 text-accent" size={16} />
                <span>Nepal</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-sm font-bold tracking-wide">
              Platform
            </h3>

            <ul className="mt-6 space-y-4">
              {platformLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-sm font-bold tracking-wide">
              Get Started
            </h3>

            <ul className="mt-6 space-y-4">
              {accountLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
                  >
                    {link.name}

                    <FaArrowUpRightFromSquare
                      size={11}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 sm:flex-row">

          <p className="text-center text-xs text-white/50 sm:text-left">
            © {new Date().getFullYear()} LifeLink. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="LifeLink Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
            >
              <FaInstagram size={18} />
            </a>

            <a
              href="#"
              aria-label="LifeLink Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
            >
              <FaFacebookF size={17} />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
