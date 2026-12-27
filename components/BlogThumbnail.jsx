"use client";

import { Check, Lock, Smartphone, GitMerge, Layers } from "lucide-react";

function EcommerceUI() {
  return (
    <div className="w-full h-full flex flex-col bg-[#0B0D12] border border-neutral-800 overflow-hidden shadow-2xl">
      {/* Browser Bar */}
      <div className="h-6 px-3 border-b border-neutral-800 bg-[#12151C] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#bff747]" />
        </div>
        <span className="font-mono text-[9px] text-neutral-500">store.brand.com/checkout</span>
        <Lock className="w-2.5 h-2.5 text-neutral-500" />
      </div>

      {/* Storefront + Checkout Split */}
      <div className="flex-1 grid grid-cols-12 gap-3 p-3.5 items-stretch">
        {/* Product Card */}
        <div className="col-span-7 border border-neutral-800 bg-[#0F1218] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-wider px-1.5 py-0.5 bg-[#bff747]/15 text-[#bff747]">
              In Stock
            </span>
            <span className="font-mono text-[10px] font-bold text-[#FDFDFD]">$149.00</span>
          </div>
          <div className="my-2 h-12 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black border border-neutral-700/60 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border border-[#bff747]/50 bg-[#bff747]/10" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 border border-[#bff747] bg-[#bff747]/10 font-mono text-[8px] text-[#bff747]">
              100ml
            </span>
            <span className="px-2 py-0.5 border border-neutral-700 font-mono text-[8px] text-neutral-400">
              200ml
            </span>
          </div>
        </div>

        {/* Express Checkout */}
        <div className="col-span-5 border border-neutral-800 bg-[#12161F] p-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="font-mono text-[8px] uppercase text-neutral-400">Order Summary</div>
            <div className="flex justify-between text-[9px] text-neutral-300">
              <span>Subtotal</span>
              <span>$149</span>
            </div>
            <div className="flex justify-between text-[9px] text-[#bff747]">
              <span>Express</span>
              <span>Free</span>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="h-5 bg-[#bff747] text-[#050505] font-mono text-[8px] font-bold uppercase flex items-center justify-center">
              Pay / COD
            </div>
            <div className="h-4 border border-neutral-700 text-neutral-400 font-mono text-[7px] uppercase flex items-center justify-center">
              WhatsApp Order
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SaasMobileUI() {
  return (
    <div className="relative w-full h-full flex items-center">
      {/* Main SaaS Web Dashboard */}
      <div className="w-[84%] h-full border border-neutral-800 bg-[#0B0D12] flex flex-col overflow-hidden shadow-2xl">
        <div className="h-6 px-3 border-b border-neutral-800 bg-[#12151C] flex items-center justify-between">
          <span className="font-mono text-[9px] text-neutral-400">app.saasplatform.io</span>
          <span className="font-mono text-[8px] text-[#bff747]">● LIVE</span>
        </div>
        <div className="flex-1 p-3.5 flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-2">
            <div className="border border-neutral-800 bg-[#10131A] p-2">
              <div className="font-mono text-[8px] text-neutral-500">MRR</div>
              <div className="text-sm font-bold text-[#FDFDFD] tabular-nums">$42.8K</div>
            </div>
            <div className="border border-neutral-800 bg-[#10131A] p-2">
              <div className="font-mono text-[8px] text-neutral-500">ACTIVE</div>
              <div className="text-sm font-bold text-[#bff747] tabular-nums">+24.6%</div>
            </div>
          </div>
          {/* Mini Bar Chart */}
          <div className="flex items-end gap-1.5 h-14 pt-2 border-t border-neutral-800/80">
            {[35, 52, 44, 68, 60, 84, 96].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 ${i >= 5 ? "bg-[#bff747]" : "bg-neutral-700"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping Mobile App Frame */}
      <div className="absolute right-0 bottom-0 w-[34%] h-[86%] border border-neutral-600 bg-[#050505] rounded-t-xl p-2 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.9)]">
        <div className="w-8 h-1 bg-neutral-700 rounded-full mx-auto" />
        <div className="space-y-1.5 my-auto">
          <div className="flex items-center gap-1 text-[8px] font-mono text-[#bff747]">
            <Smartphone className="w-2.5 h-2.5" />
            <span>iOS / Android</span>
          </div>
          <div className="h-6 bg-[#12151C] border border-neutral-800 px-1.5 flex items-center justify-between">
            <span className="w-6 h-1.5 bg-neutral-600" />
            <span className="w-2 h-2 rounded-full bg-[#bff747]" />
          </div>
          <div className="h-6 bg-[#12151C] border border-neutral-800 px-1.5 flex items-center justify-between">
            <span className="w-8 h-1.5 bg-neutral-600" />
            <span className="w-2 h-2 rounded-full bg-neutral-600" />
          </div>
        </div>
        <div className="h-4 bg-[#bff747] text-[#050505] font-mono text-[7px] font-bold flex items-center justify-center">
          LAUNCH
        </div>
      </div>
    </div>
  );
}

function CrmErpUI() {
  const rows = [
    { id: "#ERP-402", client: "Al-Futtaim Ops", status: "Approved", val: "$18,400" },
    { id: "#ERP-403", client: "Apex Logistics", status: "Invoiced", val: "$12,900" },
    { id: "#ERP-404", client: "Metro Retail", status: "Synced", val: "$9,250" },
  ];

  return (
    <div className="w-full h-full border border-neutral-800 bg-[#0B0D12] flex flex-col overflow-hidden shadow-2xl">
      <div className="h-6 px-3 border-b border-neutral-800 bg-[#12151C] flex items-center justify-between">
        <span className="font-mono text-[9px] text-neutral-300">Custom CRM &amp; ERP Portal</span>
        <span className="font-mono text-[8px] px-1.5 py-0.5 bg-[#bff747] text-[#050505] font-semibold">
          ADMIN
        </span>
      </div>
      <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "Pipelines", v: "48" },
            { k: "Quote Speed", v: "1.4s" },
            { k: "Branches", v: "12" },
          ].map((m) => (
            <div key={m.k} className="border border-neutral-800 bg-[#10131A] px-2 py-1.5">
              <div className="font-mono text-[7px] uppercase text-neutral-500">{m.k}</div>
              <div className="font-mono text-xs font-bold text-[#FDFDFD]">{m.v}</div>
            </div>
          ))}
        </div>

        <div className="border border-neutral-800 divide-y divide-neutral-800/80">
          {rows.map((r) => (
            <div
              key={r.id}
              className="px-2.5 py-1.5 flex items-center justify-between text-[9px] bg-[#0E1015]"
            >
              <span className="font-mono text-neutral-500">{r.id}</span>
              <span className="text-neutral-200 font-medium truncate max-w-[36%]">{r.client}</span>
              <span className="px-1.5 py-0.5 bg-[#bff747]/15 text-[#bff747] font-mono text-[8px]">
                {r.status}
              </span>
              <span className="font-mono text-neutral-300">{r.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EngineeringPodUI() {
  const sprints = [
    { pr: "feat/checkout-stripe-v2", state: "Merged", time: "2h ago" },
    { pr: "feat/crm-role-permissions", state: "Deployed", time: "5h ago" },
    { pr: "perf/nextjs-edge-cache", state: "QA Passed", time: "Today" },
  ];

  return (
    <div className="w-full h-full border border-neutral-800 bg-[#0B0D12] flex flex-col overflow-hidden shadow-2xl">
      <div className="h-6 px-3 border-b border-neutral-800 bg-[#12151C] flex items-center justify-between">
        <span className="font-mono text-[9px] text-neutral-300">Pod Sprint Board · #14</span>
        <span className="font-mono text-[8px] text-[#bff747]">SLA &lt; 24H</span>
      </div>
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between border border-neutral-800 bg-[#10131A] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#bff747] animate-pulse" />
            <span className="font-mono text-[9px] text-[#FDFDFD]">Senior Architect + 2 Eng</span>
          </div>
          <span className="font-mono text-[8px] text-neutral-400">Friday Demo</span>
        </div>

        <div className="space-y-1.5">
          {sprints.map((item) => (
            <div
              key={item.pr}
              className="border border-neutral-800 bg-[#0E1015] px-2.5 py-1.5 flex items-center justify-between text-[9px]"
            >
              <div className="flex items-center gap-1.5 truncate max-w-[58%]">
                <GitMerge className="w-3 h-3 text-[#bff747] shrink-0" />
                <span className="font-mono text-neutral-300 truncate">{item.pr}</span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[8px] text-[#bff747]">
                <Check className="w-2.5 h-2.5" />
                {item.state}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BrandUiUxUI() {
  return (
    <div className="w-full h-full border border-neutral-800 bg-[#0B0D12] flex flex-col overflow-hidden shadow-2xl">
      <div className="h-6 px-3 border-b border-neutral-800 bg-[#12151C] flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-neutral-300">
          <Layers className="w-3 h-3 text-[#bff747]" />
          <span>Design System · Figma</span>
        </div>
        <span className="font-mono text-[8px] text-neutral-400">8px Grid · WCAG AA</span>
      </div>
      <div className="flex-1 grid grid-cols-12">
        {/* Left Tokens Panel */}
        <div className="col-span-4 border-r border-neutral-800 bg-[#0E1015] p-2.5 space-y-2">
          <div className="font-mono text-[8px] uppercase text-neutral-500">Tokens</div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-[#bff747]" />
            <span className="font-mono text-[8px] text-neutral-300">#BFF747</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-[#050505] border border-neutral-600" />
            <span className="font-mono text-[8px] text-neutral-300">#050505</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-[#FDFDFD]" />
            <span className="font-mono text-[8px] text-neutral-300">#FDFDFD</span>
          </div>
        </div>

        {/* Right Component Canvas */}
        <div className="col-span-8 p-3 flex flex-col justify-center items-center relative bg-[radial-gradient(circle_at_50%_50%,rgba(191,247,71,0.08),transparent_70%)]">
          <div className="w-full border border-[#bff747]/70 p-3 bg-[#10131A] relative">
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-[#bff747]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#bff747]" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#bff747]" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#bff747]" />
            <div className="h-2 w-16 bg-neutral-400 mb-2" />
            <div className="h-2 w-24 bg-neutral-600 mb-3" />
            <div className="inline-block px-3 py-1 bg-[#bff747] text-[#050505] font-mono text-[8px] font-bold">
              PRIMARY CTA
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogThumbnail({
  category = "Engineering",
  variant = "card",
}) {
  const isHero = variant === "hero";

  const renderUI = () => {
    switch (category) {
      case "E-Commerce":
        return <EcommerceUI />;
      case "SaaS & MVPs":
        return <SaasMobileUI />;
      case "CRM & ERP":
        return <CrmErpUI />;
      case "Engineering Pods":
        return <EngineeringPodUI />;
      case "Brand & UI/UX":
        return <BrandUiUxUI />;
      default:
        return <SaasMobileUI />;
    }
  };

  return (
    <div
      className={`relative w-full h-full bg-[#07090C] overflow-hidden flex items-center justify-center select-none ${
        isHero ? "p-6 sm:p-10 lg:p-12" : "p-4 sm:p-5"
      }`}
    >
      {/* Subtle Studio Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(191,247,71,0.14),transparent_70%)]"
      />
      <div className="relative z-10 w-full h-full max-w-2xl">
        {renderUI()}
      </div>
    </div>
  );
}
