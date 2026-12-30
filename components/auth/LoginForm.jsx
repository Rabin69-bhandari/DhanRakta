"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import {
  FaHeartPulse,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
} from "react-icons/fa6";

export default function LoginForm() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="rounded-3xl border border-border bg-surface p-7 shadow-xl shadow-primary/5 sm:p-9">
      {/* Brand */}
      <Link
        href="/"
        className="mb-8 flex items-center justify-center gap-2"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
          <FaHeartPulse size={22} />
        </span>

        <span className="text-2xl font-bold tracking-tight text-primary">
          LifeLink
        </span>
      </Link>

      {/* Heading */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Welcome Back
        </h1>

        <p className="mt-2 text-sm text-muted">
          Sign in to your LifeLink account and make a difference.
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleLogin} className="space-y-5">
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Email Address
          </label>

          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-foreground"
            >
              Password
            </label>

            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-primary hover:text-accent"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-12 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-primary"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-error/20 bg-error/5 px-4 py-3 text-sm text-error"
          >
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
          {!loading && <FaArrowRight />}
        </button>
      </form>

      {/* Register */}
      <p className="mt-7 text-center text-sm text-muted">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="font-bold text-primary hover:text-accent"
        >
          Create Account
        </Link>
      </p>

      {/* Footer */}
      <div className="mt-8 border-t border-border pt-5 text-center">
        <Link
          href="/"
          className="text-xs font-medium text-muted transition hover:text-primary"
        >
          ← Back to homepage
        </Link>
      </div>
    </div>
  );
}