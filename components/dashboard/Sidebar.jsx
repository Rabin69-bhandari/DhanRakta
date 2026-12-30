
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

import {
  FaHeartPulse,
  FaHouse,
  FaUsers,
  FaDroplet,
  FaLocationDot,
  FaClipboardList,
  FaHandHoldingHeart,
  FaClockRotateLeft,
  FaUser,
  FaGear,
  FaLifeRing,
  FaRightFromBracket,
  FaXmark,
  FaBars,
  FaArrowRightFromBracket,
} from "react-icons/fa6";

const navigation = [
  {
    title: "OVERVIEW",
    links: [
      { name: "Dashboard", href: "/dashboard", icon: FaHouse },
    ],
  },
  {
    title: "DISCOVER",
    links: [
      { name: "Find Donors", href: "/donors/create", icon: FaUsers },
      { name: "Blood Requests", href: "/requests", icon: FaDroplet },
      { name: "Nearby Requests", href: "/dashboard/nearby", icon: FaLocationDot },
    ],
  },
  {
    title: "MY ACTIVITIES",
    links: [
      { name: "My Requests", href: "/my-requests", icon: FaClipboardList },
      { name: "My Donations", href: "/dashboard/donations", icon: FaHandHoldingHeart },
      { name: "Donation History", href: "/dashboard/history", icon: FaClockRotateLeft },
    ],
  },
  {
    title: "ACCOUNT",
    links: [
      { name: "My Profile", href: "/profile", icon: FaUser },
      { name: "Settings", href: "/settings", icon: FaGear },
      { name: "Help & Support", href: "/support", icon: FaLifeRing },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signOut();

      if (error) {
        setLogoutError(error.message);
        setLoggingOut(false);
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch (error) {
      setLogoutError("Something went wrong. Please try again.");
      setLoggingOut(false);
    }
  }

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-xl border border-border bg-white p-3 text-primary shadow-md lg:hidden"
        aria-label="Open sidebar"
      >
        <FaBars size={18} />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-border px-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
              <FaHeartPulse size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-primary">
                LifeLink
              </h1>
              <p className="text-xs text-muted">Save Lives Together</p>
            </div>
          </Link>

          <button
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-2 text-muted hover:bg-surface-muted lg:hidden"
            aria-label="Close sidebar"
          >
            <FaXmark size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
          {navigation.map((section) => (
            <div key={section.title}>
              <p className="mb-3 px-3 text-[11px] font-bold tracking-widest text-muted">
                {section.title}
              </p>

              <div className="space-y-1">
                {section.links.map((link) => {
                  const Icon = link.icon;

                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/dashboard" &&
                      pathname.startsWith(link.href + "/"));

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-primary text-white shadow-md shadow-primary/10"
                          : "text-muted hover:bg-surface-muted hover:text-primary"
                      }`}
                    >
                      <Icon size={17} />
                      <span>{link.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-border p-4">
          <button
            onClick={() => {
              setLogoutError("");
              setShowLogoutModal(true);
            }}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-error transition hover:bg-error/5 disabled:opacity-50"
          >
            <FaRightFromBracket size={17} />
            Logout
          </button>

          <p className="mt-4 text-center text-[11px] text-muted">
            © 2026 LifeLink. All rights reserved.
          </p>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
          onClick={() => {
            if (!loggingOut) setShowLogoutModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-sm rounded-2xl border border-border bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon */}
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-error/10 text-error">
              <FaArrowRightFromBracket size={21} />
            </div>

            {/* Content */}
            <h2
              id="logout-title"
              className="text-xl font-bold text-primary"
            >
              Logout from LifeLink?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              Are you sure you want to log out? You will need to sign in again
              to access your dashboard.
            </p>

            {/* Error */}
            {logoutError && (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-error/20 bg-error/5 p-3 text-sm text-error"
              >
                {logoutError}
              </div>
            )}

            {/* Actions */}
            <div className="mt-7 flex gap-3">
              <button
                type="button"
                disabled={loggingOut}
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-muted disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex-1 rounded-xl bg-error px-4 py-3 text-sm font-semibold text-white transition hover:bg-error/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loggingOut ? "Logging out..." : "Yes, Logout"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
