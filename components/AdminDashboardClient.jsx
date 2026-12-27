"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogOut,
  Search,
  ExternalLink,
  Trash2,
  X,
  RefreshCw,
  Plus,
  ArrowUpRight,
} from "lucide-react";

const STATUSES = ["All", "New", "Contacted", "Qualified", "Won", "Archived"];
const EDITABLE_STATUSES = ["New", "Contacted", "Qualified", "Won", "Archived"];
const BLOG_CATEGORIES = ["E-Commerce", "SaaS & MVPs", "CRM & ERP", "Engineering Pods"];

export default function AdminDashboardClient({
  initialLeads,
  initialPosts = [],
  adminEmail,
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("leads"); // "leads" | "blog"
  const [leads, setLeads] = useState(initialLeads);
  const [posts, setPosts] = useState(initialPosts);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // New Blog Post State
  const [showNewPost, setShowNewPost] = useState(false);
  const [postForm, setPostForm] = useState({
    title: "",
    category: BLOG_CATEGORIES[0],
    excerpt: "",
    content: "",
    featured: false,
  });
  const [savingPost, setSavingPost] = useState(false);
  const [postError, setPostError] = useState("");

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesStatus =
        statusFilter === "All" || lead.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.company?.toLowerCase().includes(q) ||
        lead.interest?.toLowerCase().includes(q) ||
        lead.budget?.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [leads, statusFilter, search]);

  const stats = useMemo(() => {
    const total = leads.length;
    const newCount = leads.filter((l) => l.status === "New").length;
    const qualifiedWon = leads.filter(
      (l) => l.status === "Qualified" || l.status === "Won"
    ).length;
    const latest = leads[0]
      ? new Date(leads[0].createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })
      : "—";
    return { total, newCount, qualifiedWon, latest };
  }, [leads]);

  const refreshData = async () => {
    setRefreshing(true);
    try {
      const [leadsRes, postsRes] = await Promise.all([
        fetch("/api/leads"),
        fetch("/api/posts"),
      ]);
      if (leadsRes.status === 401) {
        router.refresh();
        return;
      }
      const leadsData = await leadsRes.json();
      const postsData = await postsRes.json();
      if (Array.isArray(leadsData.leads)) setLeads(leadsData.leads);
      if (Array.isArray(postsData.posts)) setPosts(postsData.posts);
    } finally {
      setRefreshing(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      const data = await res.json();
      setLeads((prev) =>
        prev.map((item) => (item.id === id ? data.lead : item))
      );
      if (selectedLead?.id === id) setSelectedLead(data.lead);
    }
  };

  const handleDeleteLead = async (id) => {
    const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((item) => item.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    setSavingPost(true);
    setPostError("");

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setPostError(data.error || "Unable to publish article.");
        return;
      }
      setPosts((prev) => [data.post, ...prev]);
      setPostForm({
        title: "",
        category: BLOG_CATEGORIES[0],
        excerpt: "",
        content: "",
        featured: false,
      });
      setShowNewPost(false);
    } catch {
      setPostError("Network error while publishing.");
    } finally {
      setSavingPost(false);
    }
  };

  const handleDeletePost = async (id) => {
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FDFDFD] font-sans">
      {/* Dedicated Minimal Admin Topbar */}
      <header className="sticky top-0 z-40 h-16 border-b border-neutral-800 bg-[#050505]/95 backdrop-blur-md px-5 sm:px-10 lg:px-[72px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative w-7 h-7">
            <Image src="/iconjt.png" alt="Jawumitech" fill className="object-contain" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#FDFDFD]">
            Jawumitech <span className="text-[#bff747]">/ Admin</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-neutral-800 font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-300 hover:border-[#bff747] hover:text-[#bff747] transition-colors"
          >
            <span>Live Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={refreshData}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-neutral-800 font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-300 hover:border-[#bff747] transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-neutral-700 font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-200 hover:border-[#bff747] hover:text-[#bff747] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <section className="py-10 sm:py-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          {/* Section Title */}
          <div className="border-b border-neutral-800 pb-6 mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-2">
              Signed in as {adminEmail}
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FDFDFD]">
              {activeTab === "leads" ? "Inbound Leads & Scopes" : "Blog CMS"}
            </h1>
          </div>

        {/* Workspace Switcher Tabs */}
        <div className="flex gap-2 border-b border-neutral-800 pb-6 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("leads")}
            className={`px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
              activeTab === "leads"
                ? "bg-[#bff747] text-[#050505] border-[#bff747] font-semibold"
                : "bg-[#0E1015] text-neutral-300 border-neutral-800 hover:border-neutral-600"
            }`}
          >
            Inbound Leads ({leads.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("blog")}
            className={`px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
              activeTab === "blog"
                ? "bg-[#bff747] text-[#050505] border-[#bff747] font-semibold"
                : "bg-[#0E1015] text-neutral-300 border-neutral-800 hover:border-neutral-600"
            }`}
          >
            Blog CMS ({posts.length})
          </button>
        </div>

        {activeTab === "leads" ? (
          <>
            {/* 4 KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {[
                { label: "Total Leads", value: stats.total },
                { label: "New Unreviewed", value: stats.newCount },
                { label: "Qualified / Won", value: stats.qualifiedWon },
                { label: "Latest Submission", value: stats.latest },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border border-neutral-800 bg-[#0E1015] p-5"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#FDFDFD] tabular-nums">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                      statusFilter === status
                        ? "bg-[#bff747] text-[#050505] border-[#bff747] font-semibold"
                        : "bg-[#0E1015] text-neutral-300 border-neutral-800 hover:border-neutral-600"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email, budget..."
                  className="w-full bg-[#0E1015] border border-neutral-800 pl-10 pr-4 py-2.5 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                />
              </div>
            </div>

            {/* Leads Table */}
            <div className="border border-neutral-800 bg-[#0E1015] overflow-x-auto">
              {filteredLeads.length === 0 ? (
                <div className="p-12 text-center text-neutral-400 font-mono text-xs uppercase tracking-[0.1em]">
                  No leads found matching this filter.
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-800 font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400">
                      <th className="py-4 px-5">Lead</th>
                      <th className="py-4 px-5">Interest</th>
                      <th className="py-4 px-5">Budget</th>
                      <th className="py-4 px-5">Source</th>
                      <th className="py-4 px-5">Status</th>
                      <th className="py-4 px-5">Date</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeads.map((lead) => (
                      <tr
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        className="border-b border-neutral-800/80 hover:bg-white/[0.03] transition-colors cursor-pointer"
                      >
                        <td className="py-4 px-5">
                          <div className="font-semibold text-sm text-[#FDFDFD]">
                            {lead.name}
                          </div>
                          <div className="text-xs text-neutral-400">
                            {lead.email}
                          </div>
                        </td>
                        <td className="py-4 px-5 text-sm text-neutral-300">
                          {lead.interest || "—"}
                        </td>
                        <td className="py-4 px-5 font-mono text-xs text-[#bff747] whitespace-nowrap">
                          {lead.budget || "—"}
                        </td>
                        <td className="py-4 px-5 font-mono text-[11px] uppercase text-neutral-400">
                          {lead.source}
                        </td>
                        <td
                          className="py-4 px-5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleStatusChange(lead.id, e.target.value)
                            }
                            className="bg-[#050505] border border-neutral-700 px-2.5 py-1.5 font-mono text-xs text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                          >
                            {EDITABLE_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-4 px-5 font-mono text-xs text-neutral-400 whitespace-nowrap">
                          {new Date(lead.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>
                        <td
                          className="py-4 px-5 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.id)}
                            aria-label="Delete lead"
                            className="p-2 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        ) : (
          /* Blog CMS Tab */
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-neutral-400">
                Publish guides directly to{" "}
                <Link href="/blog" className="text-[#bff747] hover:underline">
                  /blog
                </Link>
                . Separate paragraphs with a blank line; prefix headings with{" "}
                <code className="text-[#bff747]">## </code>.
              </p>
              <button
                type="button"
                onClick={() => setShowNewPost((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#FDFDFD] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{showNewPost ? "Close Editor" : "New Article"}</span>
              </button>
            </div>

            {showNewPost && (
              <form
                onSubmit={handleCreatePost}
                className="border border-neutral-800 bg-[#0E1015] p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-2">
                    <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                      Article Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={postForm.title}
                      onChange={(e) =>
                        setPostForm((p) => ({ ...p, title: e.target.value }))
                      }
                      placeholder="e.g. How to Scale a Custom Marketplace in 6 Weeks"
                      className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                      Category *
                    </label>
                    <select
                      value={postForm.category}
                      onChange={(e) =>
                        setPostForm((p) => ({ ...p, category: e.target.value }))
                      }
                      className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                    >
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                    Short Excerpt *
                  </label>
                  <input
                    type="text"
                    required
                    value={postForm.excerpt}
                    onChange={(e) =>
                      setPostForm((p) => ({ ...p, excerpt: e.target.value }))
                    }
                    placeholder="1–2 sentence summary shown on the /blog index card"
                    className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                    Article Body *
                  </label>
                  <textarea
                    required
                    rows={8}
                    value={postForm.content}
                    onChange={(e) =>
                      setPostForm((p) => ({ ...p, content: e.target.value }))
                    }
                    placeholder={"## First Section Heading\nYour paragraph content here...\n\n## Second Section Heading\nMore practical insights..."}
                    className="w-full bg-[#050505] border border-neutral-700 px-4 py-3 text-sm text-[#FDFDFD] focus:border-[#bff747] focus:outline-none"
                  />
                </div>

                <label className="inline-flex items-center gap-2.5 text-sm text-neutral-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={postForm.featured}
                    onChange={(e) =>
                      setPostForm((p) => ({ ...p, featured: e.target.checked }))
                    }
                    className="accent-[#bff747]"
                  />
                  <span>Feature at top of /blog</span>
                </label>

                {postError && (
                  <div className="p-3 border border-red-500/50 bg-red-950/30 text-red-300 text-xs">
                    {postError}
                  </div>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={savingPost}
                    className="px-6 py-3.5 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#FDFDFD] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {savingPost ? "Publishing..." : "Publish Article"}
                  </button>
                </div>
              </form>
            )}

            {/* Published Posts Table */}
            <div className="border border-neutral-800 bg-[#0E1015] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-800 font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400">
                    <th className="py-4 px-5">Title</th>
                    <th className="py-4 px-5">Category</th>
                    <th className="py-4 px-5">Read Time</th>
                    <th className="py-4 px-5">Published</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr
                      key={post.id}
                      className="border-b border-neutral-800/80 hover:bg-white/[0.03]"
                    >
                      <td className="py-4 px-5">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="font-semibold text-sm text-[#FDFDFD] hover:text-[#bff747] inline-flex items-center gap-1.5"
                        >
                          <span>{post.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                      </td>
                      <td className="py-4 px-5 font-mono text-xs text-[#bff747]">
                        {post.category}
                      </td>
                      <td className="py-4 px-5 font-mono text-xs text-neutral-400">
                        {post.readTime}
                      </td>
                      <td className="py-4 px-5 font-mono text-xs text-neutral-400">
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post.id)}
                          aria-label="Delete post"
                          className="p-2 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      </section>

      {/* Slide-Over Detail Drawer */}
      <AnimatePresence>
        {selectedLead && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex justify-end"
            onClick={() => setSelectedLead(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
              className="w-full max-w-lg bg-[#0E1015] border-l border-neutral-800 h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
            <div>
              <div className="flex items-center justify-between border-b border-neutral-800 pb-5 mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747]">
                  Lead Details · {selectedLead.source}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedLead(null)}
                  className="w-9 h-9 border border-neutral-700 flex items-center justify-center text-[#FDFDFD] hover:border-[#bff747] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="text-2xl font-bold text-[#FDFDFD] mb-1">
                {selectedLead.name}
              </h2>
              <a
                href={`mailto:${selectedLead.email}`}
                className="text-sm text-[#bff747] hover:underline"
              >
                {selectedLead.email}
              </a>

              <div className="grid grid-cols-2 gap-4 border-y border-neutral-800 py-5 my-6">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-1">
                    Budget
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#bff747]">
                    {selectedLead.budget || "—"}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-1">
                    Status
                  </div>
                  <select
                    value={selectedLead.status}
                    onChange={(e) =>
                      handleStatusChange(selectedLead.id, e.target.value)
                    }
                    className="bg-[#050505] border border-neutral-700 px-2.5 py-1 font-mono text-xs text-[#FDFDFD]"
                  >
                    {EDITABLE_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-1">
                    Interest
                  </div>
                  <div className="text-sm text-neutral-200">
                    {selectedLead.interest || "—"}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-1">
                    Region / Timeline
                  </div>
                  <div className="text-sm text-neutral-200">
                    {[selectedLead.region, selectedLead.timeline]
                      .filter(Boolean)
                      .join(" · ") || "—"}
                  </div>
                </div>
              </div>

              {selectedLead.company && (
                <div className="mb-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-1">
                    Company
                  </div>
                  <div className="text-sm text-neutral-200">
                    {selectedLead.company}
                  </div>
                </div>
              )}

              {selectedLead.referenceUrl && (
                <div className="mb-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-1">
                    Reference URL
                  </div>
                  <a
                    href={
                      selectedLead.referenceUrl.startsWith("http")
                        ? selectedLead.referenceUrl
                        : `https://${selectedLead.referenceUrl}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#bff747] hover:underline break-all"
                  >
                    <span>{selectedLead.referenceUrl}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              )}

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-2">
                  Project Notes
                </div>
                <div className="border border-neutral-800 bg-[#050505] p-4 text-sm text-neutral-300 leading-relaxed whitespace-pre-wrap">
                  {selectedLead.notes || "No additional notes provided."}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800 mt-6 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-neutral-500">
                Submitted {new Date(selectedLead.createdAt).toLocaleString()}
              </span>
              <a
                href={`mailto:${selectedLead.email}?subject=Re: Your Jawumitech Project Scope`}
                className="px-5 py-2.5 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em]"
              >
                Reply via Email
              </a>
            </div>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
