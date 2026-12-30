
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaCircleCheck, FaTriangleExclamation } from "react-icons/fa6";

import { createClient } from "@/lib/supabase/client";

import ProfileHeader from "./ProfileHeader";
import ProfileOverview from "./ProfileOverview";
import PersonalInformation from "./PersonalInformation";
import BloodLocationInformation from "./BloodLocationInformation";

export default function ProfilePageContent() {
  const router = useRouter();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================
  // FETCH PROFILE
  // =====================================

  const fetchProfile = useCallback(async () => {
    const supabase = createClient();

    setLoading(true);
    setError("");

    try {
      // Get authenticated user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        router.replace("/");
        return;
      }

      // Fetch profile
      const { data, error: fetchError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (fetchError) throw fetchError;

      let userProfile = data;

      // Create missing profile if necessary
      if (!userProfile) {
        const { data: newProfile, error: insertError } =
          await supabase
            .from("profiles")
            .insert({
              id: user.id,
              full_name: user.user_metadata?.full_name || "",
            })
            .select()
            .single();

        if (insertError) throw insertError;

        userProfile = newProfile;
      }

      // Prepare profile state
      setProfile({
        id: user.id,
        email: user.email || "",
        full_name:
          userProfile.full_name ||
          user.user_metadata?.full_name ||
          "",
        phone: userProfile.phone || "",
        date_of_birth: userProfile.date_of_birth || "",
        gender: userProfile.gender || "",
        blood_group: userProfile.blood_group || "",
        is_available: userProfile.is_available ?? false,
        province: userProfile.province || "",
        district: userProfile.district || "",
        city: userProfile.city || "",
        address: userProfile.address || "",
      });
    } catch (err) {
      console.error("Profile loading error:", err);

      setError(
        err.code === "42501"
          ? "Database permission denied. Check your Supabase GRANT permissions and RLS policies."
          : err.message || "Unable to load your profile."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  // =====================================
  // INITIAL PROFILE LOAD
  // =====================================

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // =====================================
  // UPDATE PROFILE STATE
  // =====================================

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSuccess("");
    setError("");
  };

  // =====================================
  // SAVE PROFILE
  // =====================================

  const saveProfile = async (e) => {
    e.preventDefault();

    if (!profile || saving) return;

    const supabase = createClient();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      // Validate authenticated user again
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user || user.id !== profile.id) {
        throw new Error("Authentication session expired. Please log in again.");
      }

      // Validate required fields
      if (!profile.full_name.trim()) {
        throw new Error("Please enter your full name.");
      }

      // Prepare database data
      const profileData = {
        id: user.id,
        full_name: profile.full_name.trim(),
        phone: profile.phone.trim() || null,
        date_of_birth: profile.date_of_birth || null,
        gender: profile.gender || null,
        blood_group: profile.blood_group || null,
        is_available: profile.is_available,
        province: profile.province || null,
        district: profile.district.trim() || null,
        city: profile.city.trim() || null,
        address: profile.address.trim() || null,
      };

      // Update existing profile
      const { data, error: updateError } = await supabase
        .from("profiles")
        .update(profileData)
        .eq("id", user.id)
        .select()
        .single();

      if (updateError) throw updateError;

      // Update local state with saved database values
      setProfile((previous) => ({
        ...previous,
        ...data,
        email: user.email || "",
      }));

      setSuccess("Your profile has been updated successfully!");
    } catch (err) {
      console.error("Profile save error:", err);

      setError(
        err.code === "23505"
          ? "This phone number is already registered."
          : err.code === "42501"
          ? "You don't have permission to update this profile. Check your Supabase permissions and RLS policies."
          : err.message || "Unable to save your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // =====================================
  // LOADING STATE
  // =====================================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-surface-muted border-t-primary" />

          <p className="mt-4 text-sm font-medium text-muted">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  // =====================================
  // ERROR STATE
  // =====================================

  if (!profile) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-7 text-center">

          <FaTriangleExclamation
            className="mx-auto text-error"
            size={30}
          />

          <h2 className="mt-4 text-lg font-bold text-foreground">
            Unable to Load Profile
          </h2>

          <p className="mt-2 text-sm text-muted">
            {error || "Something went wrong while loading your profile."}
          </p>

          <button
            onClick={fetchProfile}
            className="mt-6 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            Try Again
          </button>

        </div>
      </div>
    );
  }

  // =====================================
  // MAIN PROFILE UI
  // =====================================

  return (
    <div className="mx-auto max-w-6xl space-y-7">

      <ProfileHeader profile={profile} />

      {/* Success Message */}
      {success && (
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
          <FaCircleCheck />
          {success}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          <FaTriangleExclamation />
          {error}
        </div>
      )}

      {/* Profile Overview */}
      <ProfileOverview profile={profile} />

      {/* Personal Information */}
      <PersonalInformation
        profile={profile}
        updateProfile={updateProfile}
        saveProfile={saveProfile}
        saving={saving}
      />

      {/* Blood and Location */}
      <BloodLocationInformation
        profile={profile}
        updateProfile={updateProfile}
        saveProfile={saveProfile}
        saving={saving}
      />

    </div>
  );
}
