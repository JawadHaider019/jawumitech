import { getPublishedPosts } from "@/lib/posts";
import BlogIndexClient from "@/components/BlogIndexClient";
import LimeBand from "@/components/LimeBand";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Insights & Engineering Playbooks",
  description:
    "Practical guides on scaling e-commerce ($1K–$50K), shipping SaaS MVPs in 4–8 weeks, replacing spreadsheets with custom CRM/ERP (4–10 weeks), and dedicated engineering pods.",
  alternates: {
    canonical: "https://Jawumitech.com/blog",
  },
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <section className="plane-ink pt-16 sm:pt-24 pb-12 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
            Insights &amp; Playbooks
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-semibold uppercase tracking-[-0.05em] leading-[0.92] text-[#FDFDFD] max-w-5xl">
            Engineering Insights.
          </h1>
          <p className="text-lg sm:text-xl text-neutral-300 max-w-2xl mt-6 leading-relaxed">
            Architecture teardowns, ROI benchmarks, and practical guides for founders worldwide.
          </p>
        </div>
      </section>

      <BlogIndexClient posts={posts} />
      <LimeBand />
    </>
  );
}
