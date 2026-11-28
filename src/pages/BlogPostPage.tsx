import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Clock, ArrowRight, Share2, User } from 'lucide-react';
import { PublicLayout } from '../components/PublicLayout';
import { SEOHead } from '../components/SEOHead';
import { BLOG_POSTS } from '../data/blogPosts';
import { IDENTITY, SITE_URL } from '../lib/seoConfig';
import { buildArticleSchema, buildBreadcrumbSchema } from '../lib/structuredData';
import NotFoundPage from './NotFoundPage';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const shareUrl = encodeURIComponent(`${SITE_URL}/blog/${post.slug}`);
  const shareText = encodeURIComponent(post.title);

  return (
    <PublicLayout>
      <SEOHead
        title={post.metaTitle}
        description={post.description}
        path={`/blog/${post.slug}`}
        ogType="article"
        schemas={[
          buildArticleSchema({
            title: post.title,
            description: post.description,
            slug: post.slug,
            publishedAt: post.publishedAt,
            keywords: post.keywords,
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <article className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-6 flex-wrap">
          <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/blog" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold line-clamp-1">{post.category}</span>
        </nav>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              {post.category}
            </span>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] leading-tight mb-5">
            {post.title}
          </h1>

          <div className="flex items-center justify-between flex-wrap gap-4 py-4 border-y border-[#DBEAFE] dark:border-[#60A5FA]/20 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0B1F3B] text-white flex items-center justify-center font-bold">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  By {IDENTITY.fullName}
                </p>
                <p className="text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 font-mono">
                  Web Developer · {IDENTITY.location.formatted}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono">
              <Share2 className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 hover:text-[#1D4ED8]"
              >
                LinkedIn
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 hover:text-[#1D4ED8]"
              >
                X
              </a>
              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 hover:text-emerald-600"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </header>

        <div className="space-y-8 text-[#0B1F3B]/85 dark:text-[#F0F7FF]/85 leading-relaxed">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="mb-3 text-sm sm:text-base">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mt-3">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Internal Links Footer */}
        <footer className="mt-12 rounded-3xl bg-gradient-to-r from-[#0B1F3B] to-[#1E3A8A] text-white p-8 shadow-xl">
          <h2 className="text-xl font-bold mb-2">Work With Syed Maaz Alam</h2>
          <p className="text-sm text-white/85 mb-5">
            Looking for a web developer in Lahore or a custom real estate website / POS application in Pakistan?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/services"
              className="px-5 py-2.5 rounded-full bg-white text-[#0B1F3B] font-bold text-xs hover:bg-[#DBEAFE]"
            >
              View Services &amp; Pricing
            </Link>
            <Link
              to="/projects"
              className="px-5 py-2.5 rounded-full bg-white/15 border border-white/25 text-white font-bold text-xs hover:bg-white/25"
            >
              Browse Case Studies
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-full bg-[#2563EB] text-white font-bold text-xs hover:bg-[#1D4ED8] inline-flex items-center gap-1.5"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </footer>
      </article>
    </PublicLayout>
  );
}
