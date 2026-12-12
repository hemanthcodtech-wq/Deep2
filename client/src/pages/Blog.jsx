import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Images,
  Play,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_PHOTO_GALLERY, BLOG_POSTS } from '../data/blogs';
import { isAdminApiConfigured, loadDynamicBlogs } from '../api/adminApi';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ShareBlogBar from '../components/blog/ShareBlogBar';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import TextReveal from '../components/animations/TextReveal';
import { buildBreadcrumbSchema } from '../utils/seo';

export default function Blog() {
  const apiEnabled = isAdminApiConfigured();
  const [posts, setPosts] = useState(() => (apiEnabled ? [] : BLOG_POSTS));
  const [loading, setLoading] = useState(apiEnabled);
  const [loadError, setLoadError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);
  const [activeVideoPost, setActiveVideoPost] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const fetchPosts = useCallback(async () => {
    if (!apiEnabled) {
      setPosts(BLOG_POSTS);
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError('');
    try {
      const dynamicPosts = await loadDynamicBlogs();
      setPosts(dynamicPosts);
    } catch (err) {
      setLoadError(err?.message || 'Unable to fetch blog articles right now.');
    } finally {
      setLoading(false);
    }
  }, [apiEnabled]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Dynamic photo showcase from published Admin Panel posts (gallery items + featured photos)
  const photoGallery = useMemo(() => {
    if (!apiEnabled) {
      return BLOG_PHOTO_GALLERY;
    }

    const items = [];
    const seen = new Set();

    posts.forEach((post) => {
      if (Array.isArray(post.gallery)) {
        post.gallery.forEach((photo, idx) => {
          if (photo?.src && !seen.has(photo.src)) {
            seen.add(photo.src);
            items.push({
              id: `${post.id}-gal-${idx}`,
              src: photo.src,
              title: photo.caption || photo.alt || post.title,
              category: post.category,
            });
          }
        });
      }
      if (post.image && !seen.has(post.image)) {
        seen.add(post.image);
        items.push({
          id: `${post.id}-feat`,
          src: post.image,
          title: post.title,
          category: post.category,
        });
      }
    });

    return items;
  }, [apiEnabled, posts]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveVideoPost(null);
        setLightboxIdx(null);
      } else if (lightboxIdx !== null && photoGallery.length > 0 && e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % photoGallery.length);
      } else if (lightboxIdx !== null && photoGallery.length > 0 && e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + photoGallery.length) % photoGallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, photoGallery.length]);

  const categories = useMemo(() => {
    const merged = new Set(BLOG_CATEGORIES);
    posts.forEach((p) => {
      if (p.category) merged.add(p.category);
    });
    return Array.from(merged);
  }, [posts]);

  const featuredPost = posts[0] || null;
  const videoPosts = useMemo(() => posts.filter((p) => p.isVideo && p.video?.src), [posts]);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const catOk =
        activeCategory === 'All' ||
        post.category === activeCategory ||
        (activeCategory === 'Videos' && post.isVideo);
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [posts, activeCategory, search]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);

  return (
    <PageTransition>
      <SeoHead
        title="Our Blog — Cleaning Guides, Photos & Videos"
        description="Cleaning tips, expert advice, video walkthroughs, and photo galleries for cleaner and healthier spaces."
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
              Cleaning tips, expert advice, video walkthroughs, and before-and-after photo stories
              published directly by the Vijay Laxmi Deep Cleaning team.
            </p>
          </div>
        </div>
      </section>

      {/* Loading Skeleton */}
      {loading && (
        <section className="bg-white py-14">
          <div className="container-prime">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA]"
                >
                  <div className="aspect-[16/10] bg-slate-200" />
                  <div className="space-y-3 p-6">
                    <div className="h-3 w-24 rounded bg-slate-200" />
                    <div className="h-5 w-4/5 rounded bg-slate-200" />
                    <div className="h-4 w-full rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Backend Error Retry Banner */}
      {!loading && loadError && (
        <section className="bg-white py-14">
          <div className="container-prime">
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center">
              <p className="font-display text-lg font-bold text-[#061C35]">
                Unable to load articles from the server
              </p>
              <p className="mt-1.5 text-sm text-[#667085]">{loadError}</p>
              <button
                type="button"
                onClick={fetchPosts}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#061C35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#073B70]"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Try Again</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Empty State when Admin has not published articles yet */}
      {!loading && !loadError && posts.length === 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="container-prime">
            <div className="mx-auto max-w-2xl rounded-3xl border border-[#E4E7EC] bg-[#F5F7FA] p-10 text-center">
              <span className="inline-block rounded-full bg-[#F0F9E7] px-3.5 py-1 text-xs font-bold text-[#155D08]">
                Coming Soon
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#061C35]">
                No Blog Articles Published Yet
              </h2>
              <p className="mt-2 text-sm text-[#667085]">
                Our team has not published any articles yet. Check back soon for cleaning guides,
                photo showcases, and video walkthroughs.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#268C08] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#155D08]"
                >
                  <span>Explore Cleaning Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Content Sections */}
      {!loading && !loadError && posts.length > 0 && (
        <>
          {/* Featured Article */}
          {featuredPost && (
            <section className="border-b border-[#E4E7EC] bg-[#F5F7FA] py-10 sm:py-14">
              <div className="container-prime">
                <article className="grid grid-cols-1 rounded-3xl border border-[#E4E7EC] bg-white shadow-sm lg:grid-cols-12">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    data-cursor="View"
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-t-3xl lg:col-span-6 lg:aspect-auto lg:rounded-l-3xl lg:rounded-tr-none"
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
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#268C08] hover:text-[#155D08]"
                      >
                        <span>Read Full Article</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <ShareBlogBar post={featuredPost} variant="compact" />
                    </div>
                  </div>
                </article>
              </div>
            </section>
          )}

          {/* Video Walkthroughs Section */}
          {videoPosts.length > 0 && (
            <section className="border-b border-[#E4E7EC] bg-white py-12 sm:py-16">
              <div className="container-prime">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
                      <Film className="h-4 w-4" />
                      <span>Video Walkthroughs</span>
                    </span>
                    <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#061C35] sm:text-3xl">
                      Watch Our Cleaning Process in Action
                    </h2>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {videoPosts.map((vPost) => (
                    <div
                      key={vPost.id}
                      className="group overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] transition-all hover:-translate-y-1 hover:border-[#268C08]/50 hover:shadow-lg"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveVideoPost(vPost)}
                        data-cursor="Play"
                        aria-label={`Play video: ${vPost.title}`}
                        className="relative block aspect-[16/9] w-full overflow-hidden bg-[#061C35] text-left"
                      >
                        <img
                          src={vPost.video.poster || vPost.image}
                          alt={vPost.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#061C35]/30 transition-colors group-hover:bg-[#061C35]/20" />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#268C08] text-white shadow-xl ring-4 ring-white/30 transition-transform group-hover:scale-110">
                            <Play className="ml-0.5 h-6 w-6 fill-white" />
                          </span>
                        </span>
                        {(vPost.video.duration || vPost.videoDuration) && (
                          <span className="absolute right-3 bottom-3 rounded-md bg-[#061C35]/85 px-2.5 py-0.5 text-xs font-semibold text-[#8CD923]">
                            {vPost.video.duration || vPost.videoDuration}
                          </span>
                        )}
                      </button>

                      <div className="p-5">
                        <span className="text-[11px] font-bold tracking-wider text-[#268C08] uppercase">
                          {vPost.category}
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold text-[#061C35] sm:text-lg">
                          <Link to={`/blog/${vPost.slug}`} className="hover:text-[#268C08]">
                            {vPost.title}
                          </Link>
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs text-[#667085]">
                          {vPost.video.caption || vPost.excerpt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Search, Category Filters & Articles Grid */}
          <section className="bg-white pt-10 pb-16 sm:pt-12 sm:pb-20">
            <div className="container-prime">
              <div className="flex flex-col justify-between gap-4 border-b border-[#E4E7EC] pb-6 lg:flex-row lg:items-center">
                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                  {categories.map((cat) => {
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

              {displayedPosts.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedPosts.map((post) => (
                    <article
                      key={post.id}
                      className="group flex flex-col rounded-2xl border border-[#E4E7EC] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#268C08]/40 hover:shadow-xl"
                    >
                      <Link
                        to={`/blog/${post.slug}`}
                        data-cursor={post.isVideo ? 'Play' : 'View'}
                        className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-t-2xl bg-[#F5F7FA]"
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3.5 left-3.5 rounded-full bg-[#061C35]/85 px-3 py-1 text-[11px] font-semibold text-white">
                          {post.category}
                        </span>

                        {post.gallery?.length > 0 && (
                          <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-[#061C35]">
                            <Images className="h-3 w-3 text-[#268C08]" />
                            <span>{post.gallery.length} Photos</span>
                          </span>
                        )}

                        {post.isVideo && (
                          <span className="absolute inset-0 flex items-center justify-center bg-[#061C35]/20">
                            <span className="flex h-13 w-13 items-center justify-center rounded-full bg-[#268C08] text-white shadow-lg transition-transform group-hover:scale-110">
                              <Play className="ml-0.5 h-5 w-5 fill-white" />
                            </span>
                          </span>
                        )}

                        {post.isVideo && post.videoDuration && (
                          <span className="absolute right-3 bottom-3 rounded bg-black/80 px-2 py-0.5 text-[11px] font-semibold text-[#8CD923]">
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

                        <div className="mt-5 flex items-center justify-between gap-2">
                          <Link
                            to={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#268C08]"
                          >
                            <span>Read More</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                          <div className="flex items-center gap-2">
                            {post.isVideo && post.video?.src && (
                              <button
                                type="button"
                                onClick={() => setActiveVideoPost(post)}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#F0F9E7] px-2.5 py-1 text-xs font-semibold text-[#155D08] hover:bg-[#268C08] hover:text-white"
                              >
                                <Play className="h-3 w-3 fill-current" />
                                <span>Watch</span>
                              </button>
                            )}
                            <ShareBlogBar post={post} variant="compact" />
                          </div>
                        </div>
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

          {/* Dynamic Customer Photo Showcase Gallery */}
          {photoGallery.length > 0 && (
            <section className="border-t border-[#E4E7EC] bg-[#F5F7FA] py-14 sm:py-20">
              <div className="container-prime">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
                    <Images className="h-4 w-4" />
                    <span>Photo Gallery</span>
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#061C35] sm:text-3xl">
                    Spaces Transformed Across Sectors
                  </h2>
                  <p className="mt-2 text-sm text-[#667085]">
                    Click any photograph to view full resolution across our uploaded cleaning
                    stories.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
                  {photoGallery.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      data-cursor="View"
                      className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white text-left shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg"
                    >
                      <img
                        src={photo.src}
                        alt={photo.title}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061C35]/85 via-transparent to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                        <span className="inline-block rounded bg-[#268C08] px-2 py-0.5 text-[10px] font-bold text-white uppercase">
                          {photo.category}
                        </span>
                        <div className="mt-1 line-clamp-1 font-display text-xs font-bold text-white sm:text-sm">
                          {photo.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideoPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideoPost.title}
            onClick={() => setActiveVideoPost(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#061C35]/90 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-3xl bg-[#061C35] text-white shadow-2xl ring-1 ring-white/15"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#8CD923] uppercase">
                    {activeVideoPost.category}
                  </span>
                  <h3 className="font-display text-base font-bold sm:text-lg">
                    {activeVideoPost.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideoPost(null)}
                  aria-label="Close video modal"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="bg-black">
                <video
                  src={activeVideoPost.video.src}
                  poster={activeVideoPost.video.poster || activeVideoPost.image}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-video w-full"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs text-slate-300">
                <span>{activeVideoPost.video.caption || activeVideoPost.excerpt}</span>
                <Link
                  to={`/blog/${activeVideoPost.slug}`}
                  onClick={() => setActiveVideoPost(null)}
                  className="font-semibold text-[#8CD923] hover:underline"
                >
                  Read Full Guide →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && photoGallery[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery preview"
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#061C35]/92 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-[#061C35]/80 text-white hover:bg-[#061C35]"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={photoGallery[lightboxIdx].src}
                alt={photoGallery[lightboxIdx].title}
                className="max-h-[72vh] w-full object-cover"
              />

              <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
                <div>
                  <span className="text-xs font-bold text-[#268C08] uppercase">
                    {photoGallery[lightboxIdx].category}
                  </span>
                  <p className="font-display text-base font-bold text-[#061C35]">
                    {photoGallery[lightboxIdx].title}
                  </p>
                </div>

                {photoGallery.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (i) => (i - 1 + photoGallery.length) % photoGallery.length
                        )
                      }
                      aria-label="Previous photo"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35] hover:border-[#268C08]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((i) => (i + 1) % photoGallery.length)
                      }
                      aria-label="Next photo"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35] hover:border-[#268C08]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
