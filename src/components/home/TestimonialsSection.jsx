import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS_CONFIG } from '../../data/testimonials';
import TextReveal from '../animations/TextReveal';
import Reveal from '../animations/Reveal';

export default function TestimonialsSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const items = TESTIMONIALS_CONFIG.isVerifiedReviewsAvailable
    ? TESTIMONIALS_CONFIG.verifiedReviews
    : TESTIMONIALS_CONFIG.samplePreviewItems;

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-prime">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Client Feedback
            </span>
            <TextReveal
              as="h2"
              mode="words"
              text="Trusted Across Homes & Workplaces"
              className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
            />
            {!TESTIMONIALS_CONFIG.isVerifiedReviewsAvailable && (
              <p className="mt-2 text-xs font-medium text-[#667085]">
                Sample testimonial layout shown below until verified client reviews are published.
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              ref={prevRef}
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E7EC] bg-white text-[#061C35] transition-colors hover:border-[#268C08] hover:bg-[#F0F9E7]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              ref={nextRef}
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E7EC] bg-white text-[#061C35] transition-colors hover:border-[#268C08] hover:bg-[#F0F9E7]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <Reveal className="mt-10">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5500, disableOnInteraction: true }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            className="pb-12!"
          >
            {items.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Quote className="h-8 w-8 text-[#268C08]/35" />
                      <span className="rounded-full bg-[#F0F9E7] px-3 py-1 text-[11px] font-semibold text-[#155D08]">
                        {item.category}
                      </span>
                    </div>

                    {!item.isSample && (
                      <div className="mt-4 flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-[#268C08] text-[#268C08]"
                          />
                        ))}
                      </div>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-[#101828] sm:text-base">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#E4E7EC] pt-4">
                    {item.avatar ? (
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#061C35] text-xs font-bold text-[#8CD923]">
                        {item.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <div className="font-display text-sm font-bold text-[#061C35]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#667085]">{item.role}</div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
