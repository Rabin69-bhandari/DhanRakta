
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  FaDroplet,
  FaHeart,
  FaHospital,
  FaLocationDot,
  FaArrowRight,
  FaPlus,
  FaMagnifyingGlass,
  FaCircleCheck,
  FaClock,
  FaSpinner,
  FaRotate,
} from "react-icons/fa6";

import { createClient } from "@/lib/supabase/client";

export default function DashboardPage() {
  const router = useRouter();

  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        router.replace("/");
        return;
      }

      const [profileResult, requestsResult] = await Promise.all([
        supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle(),

        supabase
          .from("blood_requests")
          .select("*")
          .eq("requester_id", user.id)
          .order("created_at", { ascending: false }),
      ]);

      if (profileResult.error) throw profileResult.error;
      if (requestsResult.error) throw requestsResult.error;

      setProfile({
        ...profileResult.data,
        email: user.email,
      });

      setRequests(requestsResult.data || []);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(err.message || "Unable to load dashboard information.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const activeRequests = requests.filter(
    (request) => request.status === "active"
  );

  const fulfilledRequests = requests.filter(
    (request) => request.status === "fulfilled"
  );

  const cancelledRequests = requests.filter(
    (request) => request.status === "cancelled"
  );

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyles = {
    active: "bg-green-100 text-green-700",
    fulfilled: "bg-blue-100 text-blue-700",
    cancelled: "bg-gray-100 text-gray-600",
  };

  const stats = [
    {
      label: "Total Requests",
      value: requests.length,
      icon: FaDroplet,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active Requests",
      value: activeRequests.length,
      icon: FaClock,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Fulfilled Requests",
      value: fulfilledRequests.length,
      icon: FaCircleCheck,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Cancelled Requests",
      value: cancelledRequests.length,
      icon: FaHeart,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <FaSpinner className="mx-auto mb-3 animate-spin text-3xl text-primary" />
          <p className="text-sm text-muted">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-primary">
            Welcome back 👋
          </p>

          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Hello, {profile?.full_name || "LifeLink User"}!
          </h1>

          <p className="mt-2 text-sm text-muted">
            Every donation has the potential to save a life.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          className="flex items-center justify-center gap-2 self-start rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-muted"
        >
          <FaRotate />
          Refresh
        </button>
      </section>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Profile Summary */}
      <section className="overflow-hidden rounded-2xl bg-primary p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-white/70">Your blood group</p>

            <h2 className="mt-2 text-4xl font-bold">
              {profile?.blood_group || "Not Set"}
            </h2>

            <p className="mt-3 max-w-md text-sm text-white/75">
              Your blood group information helps connect you with people who
              may need your help.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-xs text-white/70">Donation availability</p>
              <p className="mt-1 font-semibold">
                {profile?.is_available ? "Available to donate" : "Not available"}
              </p>
            </div>

            <Link
              href="/dashboard/profile"
              className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:bg-white/90"
            >
              Update Profile
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-foreground">
            Request Overview
          </h2>
          <p className="mt-1 text-sm text-muted">
            Summary of your blood requests.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted">{stat.label}</p>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <stat.icon size={18} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-foreground">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-foreground">
            Quick Actions
          </h2>
          <p className="mt-1 text-sm text-muted">
            What would you like to do today?
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/dashboard/requests/create"
            className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition hover:border-primary hover:shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <FaPlus size={19} />
              </div>

              <div>
                <h3 className="font-bold text-foreground">
                  Request Blood
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Create a new blood request.
                </p>
              </div>
            </div>

            <FaArrowRight className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
          </Link>

          <Link
            href="/dashboard/blood-requests"
            className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition hover:border-primary hover:shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <FaMagnifyingGlass size={19} />
              </div>

              <div>
                <h3 className="font-bold text-foreground">
                  Find Blood Requests
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Find people who need blood.
                </p>
              </div>
            </div>

            <FaArrowRight className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
          </Link>
        </div>
      </section>

      {/* Recent Requests */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              Recent Blood Requests
            </h2>
            <p className="mt-1 text-sm text-muted">
              Your latest submitted requests.
            </p>
          </div>

          <Link
            href="/dashboard/requests"
            className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View All
            <FaArrowRight size={12} />
          </Link>
        </div>

        {requests.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center">
            <FaDroplet className="mx-auto mb-3 text-3xl text-muted" />

            <h3 className="font-bold text-foreground">
              No blood requests yet
            </h3>

            <p className="mt-2 text-sm text-muted">
              Your created blood requests will appear here.
            </p>

            <Link
              href="/dashboard/requests/create"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90"
            >
              <FaPlus />
              Create Request
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="divide-y divide-border">
              {requests.slice(0, 5).map((request) => (
                <div
                  key={request.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 font-bold text-red-600">
                      {request.blood_group}
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground">
                        {request.hospital_name}
                      </h3>

                      <p className="mt-1 flex items-center gap-2 text-xs text-muted">
                        <FaLocationDot />
                        {request.city}, {request.district}
                      </p>

                      <p className="mt-1 text-xs text-muted">
                        {request.units_required} unit(s) · Required by{" "}
                        {formatDate(request.required_date)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        statusStyles[request.status] || ""
                      }`}
                    >
                      {request.status}
                    </span>

                    <Link
                      href="/dashboard/requests"
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Profile Completion Prompt */}
      {!profile?.blood_group && (
        <section className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
          <div className="flex items-start gap-3">
            <FaHeart className="mt-1 text-orange-600" />

            <div>
              <h3 className="font-bold text-orange-900">
                Complete your blood information
              </h3>

              <p className="mt-1 text-sm text-orange-800">
                Add your blood group to help other people find potential donors.
              </p>

              <Link
                href="/dashboard/profile"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-orange-900 hover:underline"
              >
                Complete Profile
                <FaArrowRight size={12} />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
