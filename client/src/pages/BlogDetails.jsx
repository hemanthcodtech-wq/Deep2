import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Images,
  Share2,
  User,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { BLOG_POSTS, getBlogBySlug, getRelatedBlogs } from '../data/blogs';
import {
  fetchPublicBlogBySlug,
  fetchPublicBlogs,
  isAdminApiConfigured,
} from '../api/adminApi';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import NotFound from './NotFound';
import { buildBlogPostingSchema, buildBreadcrumbSchema } from '../utils/seo';

export default function BlogDetails() {
  const { slug } = useParams();
  const apiEnabled = isAdminApiConfigured();
  const [post, setPost] = useState(() => (apiEnabled ? null : getBlogBySlug(slug)));
  const [relatedPosts, setRelatedPosts] = useState(() =>
    apiEnabled ? [] : getRelatedBlogs(getBlogBySlug(slug), 3)
  );
  const [loadingRemote, setLoadingRemote] = useState(apiEnabled);
  const [tocOpenMobile, setTocOpenMobile] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadArticle() {
      if (!apiEnabled) {
        const local = getBlogBySlug(slug);
        if (!active) return;
        setPost(local);
        setRelatedPosts(getRelatedBlogs(local, 3));
        setLoadingRemote(false);
        return;
      }

      setLoadingRemote(true);
      try {
        const [remote, allRemote] = await Promise.all([
          fetchPublicBlogBySlug(slug),
          fetchPublicBlogs(),
        ]);
        if (!active) return;
        setPost(remote);
        setRelatedPosts(
          allRemote.filter((item) => item.slug !== slug).slice(0, 3)
        );
      } finally {
        if (active) setLoadingRemote(false);
      }
    }

    loadArticle();
    return () => {
      active = false;
    };
  }, [slug, apiEnabled]);

  useEffect(() => {
    if (!post?.gallery?.length) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (lightboxIdx !== null && e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % post.gallery.length);
      }
      if (lightboxIdx !== null && e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + post.gallery.length) % post.gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, post]);

  if (loadingRemote) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#667085]">
        Loading article...
      </div>
    );
  }

  if (!post) {
    return <NotFound />;
  }

  const related = apiEnabled
    ? relatedPosts
    : relatedPosts.length
      ? relatedPosts
      : BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Article link copied to clipboard.');
    } catch {
      toast.error('Unable to copy link.');
    }
  };

  return (
    <PageTransition>
      <SeoHead
        title={post.title}
        description={post.excerpt}
        image={post.image}
        type="article"
        schemas={[
          buildBlogPostingSchema(post),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      {/* Article Header */}
      <section className="bg-[#061C35] pt-28 pb-14 text-white lg:pt-40 lg:pb-20">
        <div className="container-prime max-w-5xl">
          <Breadcrumbs
            items={[{ name: 'Blog', path: '/blog' }, { name: post.title }]}
            onDark
          />

          <div className="mt-6">
            <span className="inline-block rounded-full bg-[#268C08] px-3.5 py-1 text-xs font-semibold text-white">
              {post.category}
            </span>
            <h1 className="mt-4 font-display text-page-heading font-extrabold text-white">
              {post.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-slate-300 sm:text-sm">
              {post.author?.name && (
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4 text-[#8CD923]" />
                  <span>{post.author.name}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#8CD923]" />
                <span>{post.dateFormatted}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#8CD923]" />
                <span>{post.readingTime}</span>
              </span>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                <Share2 className="h-3.5 w-3.5 text-[#8CD923]" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <article className="bg-white py-12 sm:py-16">
        <div className="container-prime max-w-5xl">
          {/* Embedded Video Player when post includes a video, else featured image */}
          {post.video?.src ? (
            <div className="overflow-hidden rounded-3xl border border-[#E4E7EC] bg-[#061C35] shadow-md">
              <video
                src={post.video.src}
                poster={post.video.poster || post.image}
                controls
                playsInline
                preload="metadata"
                className="aspect-[16/9] w-full bg-black"
              />
              {post.video.caption && (
                <div className="flex items-center gap-2 px-5 py-3 text-xs text-slate-300 sm:text-sm">
                  <Film className="h-4 w-4 shrink-0 text-[#8CD923]" />
                  <span>{post.video.caption}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-[#E4E7EC]">
              <img
                src={post.image}
                alt={post.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Mobile Collapsible TOC */}
            <div className="lg:hidden">
              <div className="rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-4">
                <button
                  type="button"
                  onClick={() => setTocOpenMobile((o) => !o)}
                  aria-expanded={tocOpenMobile}
                  className="flex w-full items-center justify-between text-sm font-bold text-[#061C35]"
                >
                  <span>Table of Contents</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      tocOpenMobile ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {tocOpenMobile && (
                  <ul className="mt-3 space-y-2 border-t border-[#E4E7EC] pt-3 text-sm">
                    {post.sections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          onClick={() => setTocOpenMobile(false)}
                          className="text-[#073B70] hover:text-[#268C08]"
                        >
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Desktop Sticky TOC */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-6">
                <h2 className="font-display text-sm font-bold tracking-wider text-[#061C35] uppercase">
                  Table of Contents
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {post.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block text-[#667085] transition-colors hover:text-[#268C08]"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#E4E7EC] pt-5">
                  <p className="text-xs font-semibold text-[#061C35]">
                    Need help with your property?
                  </p>
                  <Link
                    to="/get-a-quote"
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#268C08] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#155D08]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Editorial Prose + Photo Gallery */}
            <div className="space-y-8 lg:col-span-8">
              <p className="border-l-4 border-[#268C08] pl-4 text-base leading-relaxed font-medium text-[#061C35] sm:text-lg">
                {post.introduction}
              </p>

              {post.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-3">
                  <h2 className="font-display text-xl font-bold text-[#061C35] sm:text-2xl">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-body-fluid text-[#667085]">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2 rounded-2xl bg-[#F0F9E7]/70 p-5 text-sm text-[#101828]">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#268C08]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Article Photo Gallery */}
              {post.gallery?.length > 0 && (
                <section className="space-y-4 border-t border-[#E4E7EC] pt-8">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#268C08] uppercase">
                    <Images className="h-4 w-4" />
                    <span>Article Photo Gallery</span>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {post.gallery.map((pic, idx) => (
                      <button
                        key={pic.src + idx}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        data-cursor="View"
                        className="group overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] text-left transition-all hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={pic.src}
                            alt={pic.alt || post.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        {pic.caption && (
                          <p className="p-3 text-xs leading-snug text-[#667085]">{pic.caption}</p>
                        )}
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Service CTA Box */}
              <div className="rounded-3xl bg-[#061C35] p-7 text-white sm:p-8">
                <span className="text-xs font-bold tracking-wider text-[#8CD923] uppercase">
                  PrimeDeepCleaning Services
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Book Professional Deep Cleaning Today
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Let our trained teams handle the heavy lifting with commercial-grade tools and
                  systematic checklists.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/get-a-quote"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#268C08] px-5 py-3 text-sm font-semibold text-white hover:bg-[#155D08]"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    <span>Explore Services</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="border-t border-[#E4E7EC] bg-[#F5F7FA] py-14 sm:py-16">
          <div className="container-prime">
            <h2 className="font-display text-2xl font-bold text-[#061C35]">Related Articles</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="block aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-[#268C08]">{rel.category}</span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#061C35] group-hover:text-[#268C08]">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal for Article Gallery */}
      <AnimatePresence>
        {lightboxIdx !== null && post.gallery?.[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Article photo preview"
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
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-[#061C35]/80 text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={post.gallery[lightboxIdx].src}
                alt={post.gallery[lightboxIdx].alt || post.title}
                className="max-h-[72vh] w-full object-cover"
              />

              <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
                <p className="text-sm font-medium text-[#061C35]">
                  {post.gallery[lightboxIdx].caption || post.title}
                </p>
                {post.gallery.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (i) => (i - 1 + post.gallery.length) % post.gallery.length
                        )
                      }
                      aria-label="Previous photo"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((i) => (i + 1) % post.gallery.length)
                      }
                      aria-label="Next photo"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35]"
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
