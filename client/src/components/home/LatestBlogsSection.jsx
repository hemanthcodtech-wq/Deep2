import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blogs';
import { fetchPublicBlogs, isAdminApiConfigured } from '../../api/adminApi';
import TextReveal from '../animations/TextReveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

export default function LatestBlogsSection() {
  const apiEnabled = isAdminApiConfigured();
  const [posts, setPosts] = useState(() =>
    apiEnabled ? [] : BLOG_POSTS.filter((p) => p.featured).slice(0, 3)
  );

  useEffect(() => {
    if (!apiEnabled) return;
    let active = true;
    fetchPublicBlogs().then((remote) => {
      if (active) setPosts(remote.slice(0, 3));
    });
    return () => {
      active = false;
    };
  }, [apiEnabled]);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-prime">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Latest Articles
            </span>
            <TextReveal
              as="h2"
              mode="words"
              text="Insights for Cleaner Living"
              className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
            />
          </div>
          <Link
            to="/blog"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#061C35] transition-colors hover:border-[#268C08] hover:bg-[#F0F9E7]"
          >
            <span>Explore Our Blog</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <StaggerItem key={post.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#268C08]/40 hover:shadow-xl">
                <Link
                  to={`/blog/${post.slug}`}
                  data-cursor="View"
                  className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#F5F7FA]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#061C35]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {post.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-[#667085]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#268C08]" />
                        {post.dateFormatted}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#268C08]" />
                        {post.readingTime}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#061C35] transition-colors group-hover:text-[#268C08] sm:text-xl">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#667085]">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#268C08] hover:text-[#155D08]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
