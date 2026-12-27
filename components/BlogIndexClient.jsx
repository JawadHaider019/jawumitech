"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, Clock } from "lucide-react";

export default function BlogIndexClient({ posts }) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const featuredPost = useMemo(
    () => posts.find((p) => p.featured) || posts[0],
    [posts]
  );

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCat =
        activeCategory === "All" || post.category === activeCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [posts, activeCategory, search]);

  return (
    <>
      {/* Featured Article Hero (Ink) */}
      {featuredPost && (
        <section className="plane-ink py-14 sm:py-20 border-b border-neutral-800 font-sans">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
            <div className="border border-neutral-800 bg-[#0E1015] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-5 font-mono text-xs uppercase tracking-[0.1em]">
                    <span className="px-2.5 py-1 bg-[#bff747] text-[#050505] font-semibold">
                      Featured Guide
                    </span>
                    <span className="text-[#bff747]">
                      {featuredPost.category}
                    </span>
                    <span className="text-neutral-500 inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#FDFDFD] mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-neutral-300 text-base leading-relaxed mb-8">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div>
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#FDFDFD] transition-colors group"
                  >
                    <span>Read Full Guide</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {featuredPost.coverImage && (
                <div className="lg:col-span-5 relative min-h-[260px] border-t lg:border-t-0 lg:border-l border-neutral-800 bg-[#050505]">
                  <Image
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Filter Bar + 3-Col Editorial Grid (Paper) */}
      <section className="plane-paper py-16 sm:py-24 border-b border-neutral-300 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          {/* Category Tabs & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-300 pb-8 mb-12">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#050505] text-[#bff747] border-[#050505]"
                      : "bg-[#FDFDFD] text-[#050505] border-neutral-300 hover:border-[#050505]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search insights..."
                className="w-full bg-[#F4F4F2] border border-neutral-300 pl-10 pr-4 py-2.5 text-sm text-[#050505] focus:border-[#050505] focus:outline-none"
              />
            </div>
          </div>

          {/* 3-Col Editorial Cards with Cover Images */}
          {filteredPosts.length === 0 ? (
            <div className="py-16 text-center font-mono text-xs uppercase tracking-[0.1em] text-neutral-500">
              No articles found for this filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, idx) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="border border-neutral-300 bg-[#FDFDFD] flex flex-col justify-between hover:border-[#050505] transition-colors duration-200 group overflow-hidden"
                >
                  <div>
                    {post.coverImage && (
                      <div className="relative aspect-[16/9] w-full border-b border-neutral-200 bg-[#050505] overflow-hidden">
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}

                    <div className="p-7 pb-0">
                      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 pb-4 mb-5 font-mono text-[11px] uppercase tracking-[0.08em]">
                        <span className="text-[#050505] font-semibold">
                          0{idx + 1} / {post.category}
                        </span>
                        <span className="text-neutral-500">{post.readTime}</span>
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight leading-snug text-[#050505] group-hover:underline decoration-2 underline-offset-4 mb-3">
                        {post.title}
                      </h3>

                      <p className="text-sm text-neutral-600 leading-relaxed mb-7">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 pb-7">
                    <div className="border-t border-neutral-200 pt-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.08em] text-neutral-600">
                      <span>
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#050505] font-semibold">
                        <span>Read</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
