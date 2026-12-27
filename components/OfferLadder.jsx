"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import emailjs from "@emailjs/browser";
import { DrawRule, RevealBlock } from "@/components/MotionPrimitives";

const INTEREST_OPTIONS = [
  "Web Platform / Marketplace / E-Commerce",
  "SaaS MVP / Mobile App",
  "Custom CRM / ERP / Ops Portal",
  "Brand Identity & UI/UX Design",
  "Dedicated Engineering Pod",
  "Strategy & Architecture Audit",
];

const BUDGET_OPTIONS = [
  "$500 – $1K",
  "$1K – $5K",
  "$5K – $15K",
  "$15K – $30K",
  "$30K – $50K",
  "$50K+",
  "Monthly Retainer",
];

export default function OfferLadder() {
  const [formData, setFormData] = useState({
    interest: INTEREST_OPTIONS[0],
    referenceUrl: "",
    budget: BUDGET_OPTIONS[1],
    name: "",
    email: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    emailjs.init("service_naa6wb7");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const fullMessage = [
        `Interest: ${formData.interest}`,
        `Reference URL: ${formData.referenceUrl || "None provided"}`,
        `Budget: ${formData.budget}`,
        `Notes: ${formData.notes || "No extra notes"}`,
      ].join("\n");

      const leadRes = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Homepage Form",
          name: formData.name,
          email: formData.email,
          interest: formData.interest,
          budget: formData.budget,
          referenceUrl: formData.referenceUrl,
          notes: formData.notes,
        }),
      });

      if (!leadRes.ok) {
        throw new Error("Failed to save lead");
      }

      emailjs
        .send("service_naa6wb7", "template_641x5ew", {
          from_name: formData.name,
          from_email: formData.email,
          project_type: formData.interest,
          budget_range: formData.budget,
          message: fullMessage,
          name: formData.name,
          email: formData.email,
          to_email: "jawumitech@gmail.com",
          subject: `[${formData.budget}] ${formData.name} — ${formData.interest}`,
          reply_to: formData.email,
          time: new Date().toLocaleString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
        })
        .catch(() => {});

      setSubmitted(true);
      setFormData({
        interest: INTEREST_OPTIONS[0],
        referenceUrl: "",
        budget: BUDGET_OPTIONS[1],
        name: "",
        email: "",
        notes: "",
      });
    } catch {
      setError("Unable to send right now. Please email jawumitech@gmail.com directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="plane-paper py-20 sm:py-28 lg:py-[128px] border-b border-neutral-300 font-sans">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
        {/* Header */}
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 block mb-3">
              02 / Start A Build
            </span>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-500">
              Worldwide · &lt; 24h Architect Review
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[0.98] text-[#050505]">
              Tell us your interest, reference, and budget.
            </h2>
          </div>
        </RevealBlock>
        <DrawRule colorClass="bg-[#050505]" className="mb-12" />

        {/* Interactive Scope Form */}
        <RevealBlock delay={0.08}>
          {submitted ? (
            <div className="border border-[#050505] bg-[#050505] text-[#FDFDFD] p-10 sm:p-14 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#bff747] mx-auto" />
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Brief Received — Reviewing Now
              </h3>
              <p className="text-neutral-400 max-w-lg mx-auto text-sm sm:text-base">
                Our lead architect will review your reference and budget scope and respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-6 py-3 border border-neutral-700 font-mono text-xs uppercase tracking-[0.08em] text-[#FDFDFD] hover:border-[#bff747] cursor-pointer"
              >
                Submit Another Brief
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-neutral-300 bg-[#F4F4F2] p-6 sm:p-10"
            >
              {/* Left Column: Interest + Budget Chips */}
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-600 mb-3">
                    01 / What Are You Interested In? *
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {INTEREST_OPTIONS.map((option) => {
                      const active = formData.interest === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, interest: option }))
                          }
                          className={`px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#050505] text-[#bff747] border-[#050505]"
                              : "bg-[#FDFDFD] text-[#050505] border-neutral-300 hover:border-[#050505]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-600 mb-3">
                    02 / Target Budget (USD) *
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {BUDGET_OPTIONS.map((tier) => {
                      const active = formData.budget === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, budget: tier }))
                          }
                          className={`px-4 py-2.5 font-mono text-xs uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#bff747] text-[#050505] border-[#050505] font-semibold"
                              : "bg-[#FDFDFD] text-[#050505] border-neutral-300 hover:border-[#050505]"
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-600 mb-2">
                    03 / Reference Link or Inspiration URL
                  </label>
                  <input
                    type="text"
                    value={formData.referenceUrl}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        referenceUrl: e.target.value,
                      }))
                    }
                    placeholder="https://example.com (site, app, or design reference you like)"
                    className="w-full bg-[#FDFDFD] border border-neutral-300 px-4 py-3 text-sm text-[#050505] focus:border-[#050505] focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Column: Contact Details + Submit */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-5 bg-[#FDFDFD] border border-neutral-300 p-6 sm:p-8">
                <div className="space-y-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-600 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Founder / Lead Name"
                      className="w-full bg-[#F4F4F2] border border-neutral-300 px-4 py-3 text-sm text-[#050505] focus:border-[#050505] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-600 mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className="w-full bg-[#F4F4F2] border border-neutral-300 px-4 py-3 text-sm text-[#050505] focus:border-[#050505] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-600 mb-2">
                      Project Notes
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Key features, timeline, or goals..."
                      className="w-full bg-[#F4F4F2] border border-neutral-300 px-4 py-3 text-sm text-[#050505] focus:border-[#050505] focus:outline-none resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 border border-red-600/40 bg-red-50 text-red-700 text-xs">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 bg-[#050505] text-[#bff747] font-mono text-xs font-semibold uppercase tracking-[0.08em] flex items-center justify-center gap-2 hover:bg-[#bff747] hover:text-[#050505] border border-[#050505] transition-all duration-200 cursor-pointer disabled:opacity-60 group"
                >
                  <span>{loading ? "Sending Brief..." : "Send Interest & Scope"}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          )}
        </RevealBlock>
      </div>
    </section>
  );
}
