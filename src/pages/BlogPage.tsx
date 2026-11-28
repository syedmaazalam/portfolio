import { Link } from 'react-router-dom';
import { ChevronRight, BookOpen, Clock, ArrowRight } from 'lucide-react';
import { PublicLayout } from '../components/PublicLayout';
import { SEOHead } from '../components/SEOHead';
import { PAGE_META } from '../lib/seoConfig';
import { BLOG_POSTS } from '../data/blogPosts';
import { buildBreadcrumbSchema } from '../lib/structuredData';

export default function BlogPage() {
  const meta = PAGE_META.blog;

  return (
    <PublicLayout>
      <SEOHead
        title={meta.title}
        description={meta.description}
        path={meta.path}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />

      <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-6">
          <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">Blog</span>
        </nav>

        <header className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA] text-xs font-mono font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Engineering &amp; Web Development Blog</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] mb-4">
            Blog by Syed Maaz Alam — Web Development Insights
          </h1>
          <p className="text-base sm:text-lg text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed">
            Guides on real estate website development, website pricing in Lahore, hiring freelance developers in Pakistan, and offline-first POS engineering.
          </p>
        </header>

        <section aria-label="Blog Articles" className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-7 sm:p-8 shadow-sm hover:border-[#60A5FA] transition-all"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                  {post.category}
                </span>
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readingTime}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3">
                <Link to={`/blog/${post.slug}`} className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors">
                  {post.title}
                </Link>
              </h2>

              <p className="text-sm sm:text-base text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed mb-5">
                {post.excerpt}
              </p>

              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </section>
      </div>
    </PublicLayout>
  );
}
