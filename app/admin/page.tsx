"use client";

import { useEffect, useState } from "react";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace("/admin/leads");
      } else {
        setChecking(false);
      }
    });

    return unsubscribe;
  }, [router]);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      await signInWithEmailAndPassword(auth, email, password);

      router.replace("/admin/leads");
    } catch (error) {
      console.error(error);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-sm text-white/40">Loading...</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-white/25">
            DRONEX / ADMIN
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            Lead management
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/35">
            Private access for managing DRONEX inquiries.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-7 sm:p-8"
        >
          <div className="space-y-4">
            <input
              required
              type="email"
              placeholder="Admin email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3.5 text-sm outline-none placeholder:text-white/20 focus:border-white/25"
            />

            <input
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3.5 text-sm outline-none placeholder:text-white/20 focus:border-white/25"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-black transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            {error && (
              <p className="text-sm text-red-300">{error}</p>
            )}
          </div>
        </form>

        <a
          href="/"
          className="mt-6 inline-block text-sm text-white/30 transition hover:text-white"
        >
          ← Back to DRONEX
        </a>
      </div>
    </main>
  );
}