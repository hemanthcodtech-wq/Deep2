import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Play, Search, X } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogs';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import TextReveal from '../components/animations/TextReveal';
import { buildBreadcrumbSchema } from '../utils/seo';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const featuredPost = BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catOk = activeCategory === 'All' || post.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, search]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);

  return (
    <PageTransition>
      <SeoHead
        title="Our Blog"
        description="Cleaning tips, expert advice, before-and-after stories and helpful guides for cleaner and healthier spaces."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="relative bg-[#061C35] pt-28 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="container-prime">
          <Breadcrumbs items={[{ name: 'Blog' }]} onDark />
          <div className="mt-6 max-w-2xl">
            <h1 className="font-display text-page-heading font-extrabold text-white">
              <TextReveal
                as="span"
                mode="words"
                immediate
                text="Our Blog"
                highlightWords={['Blog']}
              />
            </h1>
            <p className="mt-4 text-body-fluid text-slate-300">
              Cleaning tips, expert advice, before-and-after stories and helpful guides for cleaner
              and healthier spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && (
        <section className="border-b border-[#E4E7EC] bg-[#F5F7FA] py-10 sm:py-14">
          <div className="container-prime">
            <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E4E7EC] bg-white shadow-sm lg:grid-cols-12">
              <Link
                to={`/blog/${featuredPost.slug}`}
                data-cursor="View"
                className="relative block w-full aspect-[16/10] overflow-hidden lg:col-span-6 lg:aspect-auto"
              >
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#268C08] px-3.5 py-1 text-xs font-semibold text-white">
                  Featured · {featuredPost.category}
                </span>
              </Link>

              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
                <div className="flex items-center gap-4 text-xs text-[#667085]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#268C08]" />
                    {featuredPost.dateFormatted}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#268C08]" />
                    {featuredPost.readingTime}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#061C35] sm:text-3xl">
                  <Link to={`/blog/${featuredPost.slug}`} className="hover:text-[#268C08]">
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#667085] sm:text-base">
                  {featuredPost.excerpt}
                </p>
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#268C08] hover:text-[#155D08]"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Search & Category Filters */}
      <section className="bg-white pt-10 pb-16 sm:pt-12 sm:pb-24">
        <div className="container-prime">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E4E7EC] pb-6 lg:flex-row lg:items-center">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {BLOG_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setVisibleCount(6);
                    }}
                    className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'bg-[#061C35] text-white'
                        : 'border border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35] hover:border-[#268C08]/40'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] py-2.5 pr-9 pl-10 text-sm text-[#101828] focus:border-[#268C08] focus:bg-white focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear blog search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#667085]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Articles Grid */}
          {displayedPosts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayedPosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#268C08]/40 hover:shadow-xl"
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    data-cursor={post.isVideo ? 'Play' : 'View'}
                    className="relative block w-full shrink-0 aspect-[16/10] overflow-hidden bg-[#F5F7FA]"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#061C35]/85 px-3 py-1 text-[11px] font-semibold text-white">
                      {post.category}
                    </span>

                    {post.isVideo && (
                      <span className="absolute inset-0 flex items-center justify-center bg-[#061C35]/25">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#268C08] text-white shadow-lg transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6 fill-white" />
                        </span>
                      </span>
                    )}

                    {post.isVideo && post.videoDuration && (
                      <span className="absolute right-3 bottom-3 rounded bg-black/75 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {post.videoDuration}
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-4 text-xs text-[#667085]">
                        <span>{post.dateFormatted}</span>
                        <span>•</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-bold text-[#061C35] group-hover:text-[#268C08] sm:text-xl">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm text-[#667085]">{post.excerpt}</p>
                    </div>

                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#268C08]"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-10 text-center">
              <p className="font-display text-lg font-bold text-[#061C35]">
                No articles match your filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearch('');
                }}
                className="mt-4 rounded-xl bg-[#061C35] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Show All Articles
              </button>
            </div>
          )}

          {visibleCount < filteredPosts.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 3)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] px-6 py-3 text-sm font-semibold text-[#061C35] hover:border-[#268C08]"
              >
                Load More Articles
              </button>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
