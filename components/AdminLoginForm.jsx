"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";

export default function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("jawumitech@gmail.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }

      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FDFDFD] flex flex-col font-sans">
      {/* Minimal Admin Topbar */}
      <header className="h-16 border-b border-neutral-800 bg-[#050505] px-5 sm:px-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-7 h-7">
            <Image src="/iconjt.png" alt="Jawumitech" fill className="object-contain" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#FDFDFD]">
            Jawumitech <span className="text-[#bff747]">/ Admin</span>
          </span>
        </div>
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-400 hover:text-[#bff747] inline-flex items-center gap-1"
        >
          <span>View Site</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </header>

      <section className="flex-1 flex items-center justify-center py-16 px-5">
      <div className="w-full max-w-md border border-neutral-800 bg-[#0E1015] p-8 sm:p-10">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-5 mb-7">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747]">
            Admin Access
          </span>
          <Lock className="w-4 h-4 text-[#bff747]" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-[#FDFDFD] mb-2">
          Executive Lead CRM
        </h1>
        <p className="text-sm text-neutral-400 mb-8">
          Sign in to view all inbound project scopes, references, and budgets.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
            />
          </div>

          {error && (
            <div className="p-3 border border-red-500/50 bg-red-950/30 text-red-300 text-xs">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] flex items-center justify-center gap-2 hover:bg-[#FDFDFD] transition-colors cursor-pointer disabled:opacity-60"
          >
            <span>{loading ? "Signing In..." : "Sign In To Dashboard"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </form>
      </div>
      </section>
    </div>
  );
}
