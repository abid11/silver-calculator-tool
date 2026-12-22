import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogPosts';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#F8FAFC]">Article Not Found</h1>
        <p className="text-sm sm:text-base text-[#CBD5E1]">
          The guide you requested could not be found. Browse our complete library of silver valuation articles or return to the calculator.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="px-4 py-2.5 text-sm font-semibold bg-[#CBD5E1] text-[#080E1A] rounded-md hover:bg-[#F8FAFC]"
          >
            View All Guides
          </a>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="px-4 py-2.5 text-sm font-medium border border-[#22304A] text-[#CBD5E1] rounded-md hover:bg-[#162033]"
          >
            Open Calculator
          </a>
        </div>
      </div>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Main Article Column */}
        <article className="lg:col-span-8 space-y-8">
          <div className="space-y-4 border-b border-[#22304A] pb-6">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              <ArrowLeft size={14} />
              <span>Back to all guides</span>
            </a>

            <p className="text-xs text-[#94A3B8]">
              {post.category} · Published {post.publishedDate} · {post.readTime}
            </p>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight text-balance">
              {post.title}
            </h1>

            <p className="text-base text-[#CBD5E1] leading-relaxed">{post.excerpt}</p>
          </div>

          <AdSlot slotType="in-content" />

          <div className="space-y-8">
            {post.sections.map((section, idx) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC] leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] sm:text-base text-[#CBD5E1] leading-[1.72]"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pl-5 list-disc text-[15px] text-[#CBD5E1] leading-relaxed marker:text-[#64748B]">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {idx === 2 && (
                  <div className="pt-3">
                    <AdSlot slotType="in-content" />
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Call to Action back to Calculator */}
          <div className="rounded-lg border border-[#334666] bg-[#162033] p-6 space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Ready to run your own silver estimate?
            </h2>
            <p className="text-sm text-[#CBD5E1]">
              Weigh your silver in grams, troy ounces, or tola and enter your current price per troy ounce to see instant melt and scrap values in USD or PKR.
            </p>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#CBD5E1] hover:bg-[#F8FAFC] text-[#080E1A] rounded-md transition-colors"
            >
              <span>Open Silver Calculator</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <AdSlot slotType="sidebar" />

          <div className="rounded-lg border border-[#22304A] bg-[#111A2C] p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
              More Silver Guides
            </h2>
            <ul className="divide-y divide-[#22304A]">
              {relatedPosts.map((rel) => (
                <li key={rel.slug} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <p className="text-[11px] text-[#94A3B8]">
                    {rel.category} · {rel.readTime}
                  </p>
                  <a
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${rel.slug}`);
                    }}
                    className="block text-sm font-medium text-[#E2E8F0] hover:text-[#F8FAFC] hover:underline underline-offset-4 leading-snug"
                  >
                    {rel.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
