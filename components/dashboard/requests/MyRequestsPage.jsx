
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaDroplet,
  FaHospital,
  FaLocationDot,
  FaCalendarDays,
  FaClock,
  FaSpinner,
  FaTriangleExclamation,
  FaCircleCheck,
  FaBan,
  FaPlus,
  FaRotate,
} from "react-icons/fa6";

import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const statusStyles = {
  active: "bg-green-100 text-green-700",
  fulfilled: "bg-blue-100 text-blue-700",
  cancelled: "bg-gray-100 text-gray-600",
};

const urgencyStyles = {
  normal: "bg-gray-100 text-gray-600",
  urgent: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

export default function MyRequestsPage() {
  const router = useRouter();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchRequests = async () => {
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

      const { data, error: fetchError } = await supabase
        .from("blood_requests")
        .select("*")
        .eq("requester_id", user.id)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      setRequests(data || []);
    } catch (err) {
      console.error("Fetch requests error:", err);
      setError(err.message || "Unable to load your requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const cancelRequest = async (requestId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this blood request?"
    );

    if (!confirmed) return;

    setCancellingId(requestId);
    setError("");

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("Please log in again.");

      const { error: updateError } = await supabase
        .from("blood_requests")
        .update({ status: "cancelled" })
        .eq("id", requestId)
        .eq("requester_id", user.id)
        .eq("status", "active");

      if (updateError) throw updateError;

      await fetchRequests();
    } catch (err) {
      console.error("Cancel request error:", err);
      setError(err.message || "Unable to cancel this request.");
    } finally {
      setCancellingId(null);
    }
  };

  const filteredRequests =
    filter === "all"
      ? requests
      : requests.filter((request) => request.status === filter);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const filters = [
    { label: "All Requests", value: "all" },
    { label: "Active", value: "active" },
    { label: "Fulfilled", value: "fulfilled" },
    { label: "Cancelled", value: "cancelled" },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-7">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-muted text-primary">
            <FaDroplet size={21} />
          </div>

          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            My Blood Requests
          </h1>

          <p className="mt-2 text-sm text-muted">
            Manage and track all the blood requests you have created.
          </p>
        </div>

        <Link
          href="/dashboard/requests/create"
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <FaPlus />
          Create Request
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <FaTriangleExclamation />
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          {
            label: "Total Requests",
            count: requests.length,
            icon: FaDroplet,
          },
          {
            label: "Active",
            count: requests.filter((r) => r.status === "active").length,
            icon: FaClock,
          },
          {
            label: "Fulfilled",
            count: requests.filter((r) => r.status === "fulfilled").length,
            icon: FaCircleCheck,
          },
          {
            label: "Cancelled",
            count: requests.filter((r) => r.status === "cancelled").length,
            icon: FaBan,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-border bg-surface p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-muted">{item.label}</span>
              <item.icon className="text-primary" />
            </div>

            <p className="text-2xl font-bold text-foreground">
              {loading ? "—" : item.count}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                filter === item.value
                  ? "bg-primary text-white"
                  : "border border-border bg-surface text-muted hover:bg-surface-muted"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          onClick={fetchRequests}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted disabled:opacity-50"
        >
          <FaRotate className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Requests */}
      {loading ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-border bg-surface">
          <div className="text-center">
            <FaSpinner className="mx-auto mb-3 animate-spin text-2xl text-primary" />
            <p className="text-sm text-muted">Loading your requests...</p>
          </div>
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-muted text-primary">
            <FaDroplet size={22} />
          </div>

          <h2 className="text-lg font-bold text-foreground">
            {requests.length === 0
              ? "No blood requests yet"
              : "No requests found"}
          </h2>

          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            {requests.length === 0
              ? "You haven't created any blood requests. Create one to connect with potential donors."
              : "There are no requests in this category."}
          </p>

          {requests.length === 0 && (
            <Link
              href="/dashboard/requests/create"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90"
            >
              <FaPlus />
              Create Your First Request
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <div
              key={request.id}
              className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">

                {/* Main Details */}
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <span className="text-lg font-bold">
                      {request.blood_group}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <h2 className="font-bold text-foreground">
                        {request.patient_name || "Patient"}
                      </h2>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                          statusStyles[request.status]
                        }`}
                      >
                        {request.status}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                          urgencyStyles[request.urgency]
                        }`}
                      >
                        {request.urgency}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-muted">
                      <p className="flex items-center gap-2">
                        <FaHospital className="shrink-0 text-primary" />
                        {request.hospital_name}
                      </p>

                      <p className="flex items-center gap-2">
                        <FaLocationDot className="shrink-0 text-primary" />
                        {request.city}, {request.district},{" "}
                        {request.province}
                      </p>

                      <p className="flex items-center gap-2">
                        <FaCalendarDays className="shrink-0 text-primary" />
                        Required by: {formatDate(request.required_date)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Request Information */}
                <div className="flex flex-wrap items-center gap-5 border-t border-border pt-4 lg:border-0 lg:pt-0">
                  <div>
                    <p className="text-xs text-muted">Units Required</p>
                    <p className="mt-1 font-bold text-foreground">
                      {request.units_required} Units
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Created On</p>
                    <p className="mt-1 font-semibold text-foreground">
                      {formatDate(request.created_at?.split("T")[0])}
                    </p>
                  </div>

                  {request.status === "active" && (
                    <button
                      onClick={() => cancelRequest(request.id)}
                      disabled={cancellingId === request.id}
                      className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      {cancellingId === request.id ? (
                        <FaSpinner className="animate-spin" />
                      ) : (
                        <FaBan />
                      )}
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
