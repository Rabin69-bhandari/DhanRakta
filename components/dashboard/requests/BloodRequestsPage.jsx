
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FaDroplet,
  FaHospital,
  FaLocationDot,
  FaCalendarDays,
  FaSpinner,
  FaTriangleExclamation,
  FaHeart,
  FaMagnifyingGlass,
  FaRotate,
} from "react-icons/fa6";

import { createClient } from "@/lib/supabase/client";

const bloodGroups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const urgencyStyles = {
  normal: "bg-gray-100 text-gray-600",
  urgent: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

export default function BloodRequestsPage() {
  const router = useRouter();

  const [requests, setRequests] = useState([]);
  const [myDonations, setMyDonations] = useState([]);
  const [userId, setUserId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [donatingId, setDonatingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [bloodGroup, setBloodGroup] = useState("All");
  const [search, setSearch] = useState("");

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

      setUserId(user.id);

      const [requestsResult, donationsResult] = await Promise.all([
        supabase
          .from("blood_requests")
          .select("*")
          .eq("status", "active")
          .neq("requester_id", user.id)
          .order("created_at", { ascending: false }),

        supabase
          .from("blood_donations")
          .select("request_id, status")
          .eq("donor_id", user.id),
      ]);

      if (requestsResult.error) throw requestsResult.error;
      if (donationsResult.error) throw donationsResult.error;

      setRequests(requestsResult.data || []);
      setMyDonations(donationsResult.data || []);
    } catch (err) {
      console.error("Blood requests error:", err);
      setError(err.message || "Unable to load blood requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const donate = async (requestId) => {
    const confirmed = window.confirm(
      "Are you sure you want to offer to donate blood for this request?"
    );

    if (!confirmed) return;

    setDonatingId(requestId);
    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("Please log in again.");

      const { error: insertError } = await supabase
        .from("blood_donations")
        .insert({
          request_id: requestId,
          donor_id: user.id,
        });

      if (insertError) {
        if (insertError.code === "23505") {
          throw new Error("You have already responded to this request.");
        }

        throw insertError;
      }

      setSuccess(
        "Your willingness to donate has been submitted successfully!"
      );

      await fetchRequests();
    } catch (err) {
      console.error("Donation response error:", err);
      setError(err.message || "Unable to submit your donation response.");
    } finally {
      setDonatingId(null);
    }
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesBlood =
        bloodGroup === "All" || request.blood_group === bloodGroup;

      const searchText = search.toLowerCase();

      const matchesSearch =
        !searchText ||
        request.hospital_name?.toLowerCase().includes(searchText) ||
        request.city?.toLowerCase().includes(searchText) ||
        request.district?.toLowerCase().includes(searchText) ||
        request.province?.toLowerCase().includes(searchText);

      return matchesBlood && matchesSearch;
    });
  }, [requests, bloodGroup, search]);

  const donationForRequest = (requestId) =>
    myDonations.find((donation) => donation.request_id === requestId);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-muted text-primary">
            <FaHeart size={21} />
          </div>

          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Blood Requests
          </h1>

          <p className="mt-2 text-sm text-muted">
            Find someone who needs blood and become their helping hand.
          </p>
        </div>

        <Link
          href="/dashboard/requests"
          className="text-sm font-semibold text-primary hover:underline"
        >
          View My Requests →
        </Link>
      </div>

      {/* Feedback */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <FaTriangleExclamation />
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          {success}
        </div>
      )}

      {/* Filters */}
      <div className="rounded-2xl border border-border bg-surface p-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Search by location or hospital
            </label>

            <div className="relative">
              <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hospital, city, district..."
                className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-foreground outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Filter by blood group
            </label>

            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            >
              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group === "All" ? "All Blood Groups" : group}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted">
            {loading
              ? "Loading requests..."
              : `${filteredRequests.length} request(s) found`}
          </p>

          <button
            onClick={fetchRequests}
            disabled={loading}
            className="flex items-center gap-2 text-sm font-semibold text-primary disabled:opacity-50"
          >
            <FaRotate className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      {/* Request List */}
      {loading ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-border bg-surface">
          <div className="text-center">
            <FaSpinner className="mx-auto mb-3 animate-spin text-2xl text-primary" />
            <p className="text-sm text-muted">Finding blood requests...</p>
          </div>
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
          <FaDroplet className="mx-auto mb-4 text-3xl text-muted" />

          <h2 className="text-lg font-bold text-foreground">
            No blood requests found
          </h2>

          <p className="mt-2 text-sm text-muted">
            Try changing your blood group or search filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredRequests.map((request) => {
            const donation = donationForRequest(request.id);
            const alreadyResponded = Boolean(donation);

            return (
              <article
                key={request.id}
                className="rounded-2xl border border-border bg-surface p-5 transition hover:border-primary/40 sm:p-6"
              >
                {/* Top */}
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-lg font-bold text-red-600">
                      {request.blood_group}
                    </div>

                    <div>
                      <h2 className="font-bold text-foreground">
                        {request.patient_name || "Patient"}
                      </h2>
                      <p className="mt-1 text-xs text-muted">
                        {request.units_required} unit(s) required
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      urgencyStyles[request.urgency] || urgencyStyles.normal
                    }`}
                  >
                    {request.urgency}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3 border-t border-border py-5 text-sm">
                  <p className="flex items-start gap-3 text-muted">
                    <FaHospital className="mt-0.5 shrink-0 text-primary" />
                    <span>{request.hospital_name}</span>
                  </p>

                  <p className="flex items-start gap-3 text-muted">
                    <FaLocationDot className="mt-0.5 shrink-0 text-primary" />
                    <span>
                      {request.city}, {request.district},{" "}
                      {request.province}
                      {request.address ? `, ${request.address}` : ""}
                    </span>
                  </p>

                  <p className="flex items-center gap-3 text-muted">
                    <FaCalendarDays className="shrink-0 text-primary" />
                    Required by {formatDate(request.required_date)}
                  </p>
                </div>

                {/* Action */}
                {alreadyResponded ? (
                  <div className="rounded-xl bg-surface-muted px-4 py-3 text-center text-sm font-semibold capitalize text-primary">
                    Your response: {donation.status}
                  </div>
                ) : (
                  <button
                    onClick={() => donate(request.id)}
                    disabled={donatingId === request.id}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {donatingId === request.id ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <FaHeart />
                        I Can Donate
                      </>
                    )}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
