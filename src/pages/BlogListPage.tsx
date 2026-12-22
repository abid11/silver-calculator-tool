import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { BLOG_POSTS } from '../data/blogPosts';

interface BlogListPageProps {
  onNavigate: (path: string) => void;
}

export function BlogListPage({ onNavigate }: BlogListPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
      <section className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold text-[#94A3B8]">Educational Library · 10 Full Guides</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Silver Valuation Guides &amp; Blog
        </h1>
        <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          Clear, practical guides covering scrap silver formulas, sterling 925 hallmarks, coin silver specifications, dealer payout ranges, and Pakistani tola conversions.
        </p>
      </section>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#22304A] pb-5">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#CBD5E1] text-[#080E1A] border-[#CBD5E1] font-semibold'
                  : 'bg-[#111A2C] text-[#CBD5E1] border-[#22304A] hover:border-[#334666] hover:text-[#F8FAFC]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <AdSlot slotType="horizontal" />

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="rounded-lg border border-[#22304A] bg-[#111A2C] p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <p className="text-xs text-[#94A3B8]">
                {post.category} · {post.publishedDate} · {post.readTime}
              </p>
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC] leading-snug">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="hover:underline underline-offset-4"
                >
                  {post.title}
                </a>
              </h2>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">{post.excerpt}</p>
            </div>

            <a
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}`);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] self-start"
            >
              <span>Read full guide</span>
              <ArrowRight size={14} />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
