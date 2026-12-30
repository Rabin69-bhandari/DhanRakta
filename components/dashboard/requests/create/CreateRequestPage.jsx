
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaDroplet,
  FaCircleCheck,
  FaTriangleExclamation,
  FaSpinner,
} from "react-icons/fa6";

import { createClient } from "@/lib/supabase/client";

import PatientInformation from "./PatientInformation";
import HospitalInformation from "./HospitalInformation";
import ContactInformation from "./ContactInformation";
import AdditionalInformation from "./AdditionalInformation";

export default function CreateRequestPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    patient_name: "",
    blood_group: "",
    units_required: "1",
    hospital_name: "",
    province: "",
    district: "",
    city: "",
    address: "",
    contact_number: "",
    required_date: "",
    urgency: "normal",
    additional_notes: "",
  });

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // 1. Client-side validation
      const units = Number(formData.units_required);

      if (!formData.blood_group) {
        throw new Error("Please select a blood group.");
      }

      if (!Number.isInteger(units) || units < 1 || units > 100) {
        throw new Error("Please enter a valid number of units (1–100).");
      }

      if (!formData.hospital_name.trim()) {
        throw new Error("Please enter the hospital name.");
      }

      if (
        !formData.province ||
        !formData.district.trim() ||
        !formData.city.trim()
      ) {
        throw new Error("Please complete the hospital location.");
      }

      const phone = formData.contact_number.trim();

      // Accept Nepal mobile numbers and international formats.
      const validPhone = /^(?:\+977[- ]?)?9[678]\d{8}$/.test(
        phone.replace(/\s/g, "")
      );

      if (!validPhone) {
        throw new Error("Please enter a valid Nepal mobile number.");
      }

      if (!formData.required_date) {
        throw new Error("Please select the required date.");
      }

      const selectedDate = new Date(
        `${formData.required_date}T00:00:00`
      );

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        throw new Error("Required date cannot be in the past.");
      }

      // 2. Connect to Supabase
      const supabase = createClient();

      // 3. Verify authenticated user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        router.replace("/");
        return;
      }

      // 4. Prepare database payload
      const requestData = {
        requester_id: user.id,
        patient_name: formData.patient_name.trim() || null,
        blood_group: formData.blood_group,
        units_required: units,
        hospital_name: formData.hospital_name.trim(),
        province: formData.province,
        district: formData.district.trim(),
        city: formData.city.trim(),
        address: formData.address.trim() || null,
        contact_number: phone,
        required_date: formData.required_date,
        urgency: formData.urgency,
        additional_notes: formData.additional_notes.trim() || null,
      };

      console.log("Submitting blood request:", requestData);

      // 5. Insert into Supabase
      const { data, error: insertError } = await supabase
        .from("blood_requests")
        .insert(requestData)
        .select()
        .single();

      if (insertError) throw insertError;

      console.log("Blood request created:", data);

      // 6. Success
      setSuccess("Your blood request has been created successfully!");

      setFormData({
        patient_name: "",
        blood_group: "",
        units_required: "1",
        hospital_name: "",
        province: "",
        district: "",
        city: "",
        address: "",
        contact_number: "",
        required_date: "",
        urgency: "normal",
        additional_notes: "",
      });

    } catch (err) {
      console.error("Blood request error:", err);

      setError(
        err.code === "42501"
          ? "Permission denied. Check your Supabase GRANT permissions and RLS policies."
          : err.code === "23514"
          ? "Some submitted information does not meet the database constraints."
          : err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-muted text-primary">
          <FaDroplet size={21} />
        </div>

        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          Create Blood Request
        </h1>

        <p className="mt-2 text-sm text-muted">
          Provide the details below to connect with potential blood donors.
        </p>
      </div>

      {/* Success Message */}
      {success && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <FaCircleCheck />
          {success}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <FaTriangleExclamation />
          {error}
        </div>
      )}

      {/* Connected Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <PatientInformation
          formData={formData}
          updateField={updateField}
        />

        <HospitalInformation
          formData={formData}
          updateField={updateField}
        />

        <ContactInformation
          formData={formData}
          updateField={updateField}
        />

        <AdditionalInformation
          formData={formData}
          updateField={updateField}
        />

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <FaDroplet />
                Submit Blood Request
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
