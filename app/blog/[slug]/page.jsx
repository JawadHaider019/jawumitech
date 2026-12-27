import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { getPostBySlug, getPublishedPosts } from "@/lib/posts";
import BlogTocSidebar from "@/components/BlogTocSidebar";
import LimeBand from "@/components/LimeBand";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  const imageUrl = post.coverImage
    ? `https://Jawumitech.com${post.coverImage}`
    : "https://Jawumitech.com/og-image.jpg";

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords || [post.category, "Jawumitech"],
    alternates: {
      canonical: `https://Jawumitech.com/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `https://Jawumitech.com/blog/${post.slug}`,
      publishedTime: post.createdAt,
      authors: [post.author || "Jawad Haider"],
      images: [{ url: imageUrl, width: 1200, height: 675, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

function renderSectionBody(body) {
  const paragraphs = String(body || "")
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs.map((block, pIdx) => {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);

    if (lines.length === 1 && lines[0].startsWith("### ")) {
      return (
        <h3
          key={pIdx}
          className="text-xl font-semibold tracking-tight text-[#050505] pt-2"
        >
          {lines[0].replace(/^###\s+/, "")}
        </h3>
      );
    }

    const isBulletList = lines.every((l) => l.startsWith("- "));
    if (isBulletList) {
      return (
        <ul key={pIdx} className="space-y-2.5 border-l-2 border-[#bff747] bg-[#F4F4F2] p-5">
          {lines.map((line, lIdx) => (
            <li
              key={lIdx}
              className="text-sm sm:text-base text-neutral-800 leading-relaxed flex items-start gap-2.5"
            >
              <span className="font-mono text-xs text-[#050505] pt-1">→</span>
              <span>{line.replace(/^-\s+/, "")}</span>
            </li>
          ))}
        </ul>
      );
    }

    const isNumberedList = lines.every((l) => /^\d+\.\s+/.test(l));
    if (isNumberedList) {
      return (
        <ol key={pIdx} className="space-y-3 border border-neutral-300 bg-[#FDFDFD] p-5">
          {lines.map((line, lIdx) => (
            <li
              key={lIdx}
              className="text-sm sm:text-base text-neutral-800 leading-relaxed flex items-start gap-3"
            >
              <span className="font-mono text-xs font-semibold text-[#050505] pt-1">
                0{lIdx + 1}
              </span>
              <span>{line.replace(/^\d+\.\s+/, "")}</span>
            </li>
          ))}
        </ol>
      );
    }

    return (
      <p
        key={pIdx}
        className="text-base sm:text-lg text-neutral-700 leading-[1.78]"
      >
        {block}
      </p>
    );
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getPublishedPosts();
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const tocSections = [
    ...(post.sections || []),
    ...(post.faqs?.length ? [{ heading: "Frequently Asked Questions" }] : []),
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage ? `https://Jawumitech.com${post.coverImage}` : undefined,
    datePublished: post.createdAt,
    author: {
      "@type": "Person",
      name: post.author || "Jawad Haider",
    },
    publisher: {
      "@type": "Organization",
      name: "Jawumitech",
      url: "https://Jawumitech.com",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://Jawumitech.com/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://Jawumitech.com/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://Jawumitech.com/blog/${post.slug}` },
    ],
  };

  const faqSchema = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Article Hero (Ink) */}
      <section className="plane-ink pt-14 sm:pt-20 pb-16 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 hover:text-[#bff747] mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Insights</span>
          </Link>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-4 mb-5 font-mono text-xs uppercase tracking-[0.1em]">
              <span className="text-[#bff747]">{post.category}</span>
              <span className="text-neutral-500 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
              <span className="text-neutral-500">
                {new Date(post.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.02] text-[#FDFDFD] mb-6">
              {post.title}
            </h1>

            <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed mb-8">
              {post.excerpt}
            </p>

            <div className="border-t border-neutral-800 pt-5 flex items-center gap-3 mb-10">
              <div className="w-9 h-9 bg-[#bff747] text-[#050505] font-mono text-xs font-bold flex items-center justify-center">
                JH
              </div>
              <div>
                <div className="text-sm font-semibold text-[#FDFDFD]">
                  {post.author}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-400">
                  {post.authorRole}
                </div>
              </div>
            </div>
          </div>

          {post.coverImage && (
            <div className="relative aspect-[16/9] max-h-[520px] w-full border border-neutral-800 bg-[#0E1015] overflow-hidden">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Article Body + Active Smooth-Scroll TOC Sidebar (Paper) */}
      <section className="plane-paper py-16 sm:py-24 border-b border-neutral-300 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] grid grid-cols-1 lg:grid-cols-12 gap-12">
          <BlogTocSidebar sections={tocSections} />

          {/* Main Reading Content */}
          <article className="lg:col-span-8 max-w-3xl space-y-12">
            {/* AEO / GEO Quick Answer Summary */}
            {post.keyTakeaways?.length > 0 && (
              <div className="border border-[#050505] bg-[#F4F4F2] p-6 sm:p-8">
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#050505] font-semibold mb-4">
                  Executive Summary · Key Takeaways
                </div>
                <ul className="space-y-2.5">
                  {post.keyTakeaways.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-sm sm:text-base text-neutral-800 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs font-bold text-[#050505] pt-1">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Main Sections */}
            {post.sections?.map((sec, idx) => (
              <div key={idx} id={`section-${idx}`} className="scroll-mt-28 space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-500">
                  0{idx + 1} /
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#050505]">
                  {sec.heading}
                </h2>
                <div className="space-y-4">{renderSectionBody(sec.body)}</div>
              </div>
            ))}

            {/* Internal Backlinks: Related Service, Proof & Scope */}
            {post.internalLinks?.length > 0 && (
              <div className="border border-neutral-300 bg-[#F4F4F2] p-6 sm:p-8">
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 mb-4">
                  Explore Related Systems &amp; Proof
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {post.internalLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="border border-neutral-300 bg-[#FDFDFD] p-4 hover:border-[#050505] transition-colors group flex flex-col justify-between gap-2"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-neutral-500">
                        {link.type}
                      </span>
                      <span className="text-sm font-semibold text-[#050505] group-hover:underline inline-flex items-center justify-between gap-2">
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Per-Article Unique FAQs (SEO / AEO) */}
            {post.faqs?.length > 0 && (
              <div
                id={`section-${post.sections?.length || 0}`}
                className="scroll-mt-28 pt-6 border-t border-neutral-300"
              >
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-500 mb-2">
                  0{(post.sections?.length || 0) + 1} / FAQ
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#050505] mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="border-t border-neutral-300">
                  {post.faqs.map((faq, fIdx) => (
                    <div
                      key={fIdx}
                      className="py-5 border-b border-neutral-300 space-y-2"
                    >
                      <h3 className="text-base sm:text-lg font-semibold text-[#050505]">
                        {faq.question}
                      </h3>
                      <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* Related Articles (Ink) */}
      {related.length > 0 && (
        <section className="plane-ink py-16 border-b border-neutral-800 font-sans">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
            <div className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-400 mb-6">
              Continue Reading
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="border border-neutral-800 p-6 flex items-center justify-between gap-4 hover:border-[#bff747] transition-colors group"
                >
                  <div>
                    <div className="font-mono text-xs uppercase text-[#bff747] mb-1">
                      {item.category} · {item.readTime}
                    </div>
                    <div className="text-lg font-semibold text-[#FDFDFD] group-hover:text-[#bff747] transition-colors">
                      {item.title}
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-[#bff747] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <LimeBand />
    </>
  );
}
