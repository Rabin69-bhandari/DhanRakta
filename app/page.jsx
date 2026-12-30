

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import ImpactStats from "@/components/landing/ImpactStats";
import HowItWorks from "@/components/landing/HowItWorks";
import BloodGroups from "@/components/landing/BloodGroups";
import Features from "@/components/landing/Features";
import CallToAction from "@/components/landing/CallToAction";
import Footer from "@/components/landing/Footer";

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If authenticated, redirect to dashboard
  if (user) {
    redirect("/dashboard");
  }

  // Otherwise, show the landing page
  return (
    <main id="home" className="min-h-screen overflow-hidden">
      <Navbar />
      <Hero />
      <ImpactStats />
      <HowItWorks />
      <BloodGroups />
      <Features />
      <CallToAction />
      <Footer />
    </main>
  );
}