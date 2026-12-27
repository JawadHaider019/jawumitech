"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { SERVICES_DATA } from "@/app/data/services";

const BUDGET_TIERS = [
  "$500 – $1,000 (Brand / UI/UX Starter)",
  "$1,000 – $5,000 (Starter E-Commerce / Audit)",
  "$5,000 – $15,000 (Growth E-Commerce / Web)",
  "$15,000 – $30,000 (Marketplace / Mobile App)",
  "$30,000 – $50,000 (SaaS MVP / Custom CRM & ERP)",
  "$50,000+ (Enterprise Platform)",
  "$5,000 – $15,000/mo (Dedicated Engineering Pod)",
];

const TIMELINES = [
  "Immediate (Within 2 Weeks)",
  "This Quarter (1–3 Months)",
  "Planning Ahead (3+ Months)",
];

const REGIONS = ["UAE / Middle East", "United States / Canada", "United Kingdom / Europe", "Other"];

function ContactQualifierForm() {
  const searchParams = useSearchParams();
  const tierParam = searchParams.get("tier");
  const pillarParam = searchParams.get("pillar");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    region: "UAE / Middle East",
    projectType: "",
    referenceUrl: "",
    budgetRange: "",
    timeline: "Immediate (Within 2 Weeks)",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    emailjs.init("service_naa6wb7");
  }, []);

  useEffect(() => {
    if (tierParam === "audit") {
      setFormData((prev) => ({
        ...prev,
        budgetRange: BUDGET_TIERS[1],
      }));
    } else if (tierParam === "pod") {
      setFormData((prev) => ({
        ...prev,
        projectType: "Dedicated Engineering Pods",
        budgetRange: BUDGET_TIERS[6],
      }));
    } else if (tierParam === "build") {
      setFormData((prev) => ({
        ...prev,
        budgetRange: BUDGET_TIERS[4],
      }));
    }

    if (pillarParam) {
      const matched = SERVICES_DATA.find((s) => s.slug === pillarParam);
      if (matched) {
        setFormData((prev) => ({ ...prev, projectType: matched.title }));
      }
    }
  }, [tierParam, pillarParam]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const fullBrief = [
        `Company: ${formData.company || "Not provided"}`,
        `Region: ${formData.region}`,
        `Reference URL: ${formData.referenceUrl || "None provided"}`,
        `Timeline: ${formData.timeline}`,
        `Brief: ${formData.message}`,
      ].join("\n");

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        project_type: formData.projectType,
        budget_range: formData.budgetRange,
        message: fullBrief,
        name: formData.name,
        email: formData.email,
        to_email: "jawumitech@gmail.com",
        subject: `[${formData.budgetRange || "Scope Inquiry"}] ${formData.name} — ${formData.projectType || "Jawumitech"}`,
        reply_to: formData.email,
        time: new Date().toLocaleString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const leadRes = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Contact Qualifier",
          name: formData.name,
          email: formData.email,
          company: formData.company,
          region: formData.region,
          interest: formData.projectType,
          budget: formData.budgetRange,
          timeline: formData.timeline,
          referenceUrl: formData.referenceUrl,
          notes: formData.message,
        }),
      });

      if (!leadRes.ok) {
        throw new Error("Failed to save lead");
      }

      emailjs.send("service_naa6wb7", "template_641x5ew", templateParams).catch(() => {});
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        region: "UAE / Middle East",
        projectType: "",
        referenceUrl: "",
        budgetRange: "",
        timeline: "Immediate (Within 2 Weeks)",
        message: "",
      });
    } catch (err) {
      if (err?.status === 400) {
        setError("Invalid request. Please check all required fields.");
      } else if (err?.status === 403) {
        setError("Access denied. Please contact us directly at jawumitech@gmail.com.");
      } else {
        setError("Unable to send right now. Please email jawumitech@gmail.com or WhatsApp us directly.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Left: Qualification Info & Direct Channels */}
      <div className="lg:col-span-5 space-y-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-3">
            01 / Scope Qualifier
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FDFDFD] mb-4">
            Tell us what you are building.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Every qualified inquiry is reviewed directly by our founding engineering lead within 24 hours. For urgent builds, reach out on WhatsApp after submitting.
          </p>
        </div>

        <div className="border-t border-neutral-800 pt-6 space-y-4">
          <div className="border border-neutral-800 bg-[#0E1015] p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#bff747]" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400">
                  Direct Email
                </div>
                <a
                  href="mailto:jawumitech@gmail.com"
                  className="text-sm sm:text-base font-medium text-[#FDFDFD] hover:text-[#bff747]"
                >
                  jawumitech@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="border border-neutral-800 bg-[#0E1015] p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FaWhatsapp className="w-5 h-5 text-[#bff747]" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400">
                  Executive WhatsApp (Direct)
                </div>
                <a
                  href="https://wa.me/923291927168"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-medium text-[#FDFDFD] hover:text-[#bff747]"
                >
                  +92 329 1927168
                </a>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-500" />
          </div>

          <div className="border border-neutral-800 bg-[#0E1015] p-5 flex items-center gap-3">
            <Phone className="w-5 h-5 text-[#bff747]" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400">
                Response SLA
              </div>
              <div className="text-sm sm:text-base font-medium text-[#FDFDFD]">
                Under 24 Hours (Mon–Sat)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: High-Ticket Qualifier Form */}
      <div className="lg:col-span-7 border border-neutral-800 bg-[#0E1015] p-6 sm:p-10">
        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#bff747] mx-auto" />
            <h3 className="text-2xl font-bold text-[#FDFDFD]">
              Scope Brief Received
            </h3>
            <p className="text-neutral-400 max-w-md mx-auto text-sm sm:text-base">
              Our lead architect will review your requirements and reply within 24 hours with proposed next steps.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 px-6 py-3 border border-neutral-700 font-mono text-xs uppercase tracking-[0.08em] text-[#FDFDFD] hover:border-[#bff747] cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ahmed Al-Mansoor / Alex Rivera"
                  className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                  Work Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="founder@company.com"
                  className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                  Company / Brand
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name or URL"
                  className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                  Region / Timezone *
                </label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                >
                  {REGIONS.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                  Service Pillar *
                </label>
                <select
                  name="projectType"
                  required
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                >
                  <option value="">Select a Pillar</option>
                  {SERVICES_DATA.map((service) => (
                    <option key={service.slug} value={service.title}>
                      {service.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                  Target Investment (USD) *
                </label>
                <select
                  name="budgetRange"
                  required
                  value={formData.budgetRange}
                  onChange={handleChange}
                  className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                >
                  <option value="">Select Budget Tier</option>
                  {BUDGET_TIERS.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                  Target Launch Timeline
                </label>
                <select
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                >
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                  Reference Link / Inspiration
                </label>
                <input
                  type="text"
                  name="referenceUrl"
                  value={formData.referenceUrl}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                Project Goals &amp; Bottlenecks *
              </label>
              <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Briefly describe what you're building or replacing, and what success looks like in 90 days..."
                className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none resize-none"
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
              className="w-full py-4 px-6 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] flex items-center justify-center gap-2 hover:bg-[#FDFDFD] transition-colors cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? "Submitting Scope..." : "Submit Scope & Request Audit"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="plane-ink py-16 sm:py-24 border-b border-neutral-800 font-sans">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
        <div className="border-b border-neutral-800 pb-12 mb-14 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
            Start A Project
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase tracking-[-0.05em] leading-[0.92] text-[#FDFDFD]">
            Scope Your Build.
          </h1>
          <p className="text-neutral-300 text-base sm:text-lg mt-5 max-w-2xl">
            Qualify your engagement in 60 seconds—whether you need a 2-week Strategy Audit, a fixed-scope platform build, or a Dedicated Engineering Pod.
          </p>
        </div>

        <Suspense fallback={<div className="text-neutral-400 font-mono text-xs">Loading scope form...</div>}>
          <ContactQualifierForm />
        </Suspense>
      </div>
    </section>
  );
}
