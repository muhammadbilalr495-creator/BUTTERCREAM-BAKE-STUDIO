import React from 'react';
import { Star, Instagram, Phone, MapPin, Heart } from 'lucide-react';
import {
  CLIENT_DIARIES,
  INSTAGRAM_FEED,
  STUDIO_LOGO,
  STUDIO_PHONES,
} from '../data/bakeryData';

export const ClientDiaries: React.FC = () => {
  return (
    <footer id="client-diaries" className="bg-[#FFFDF9] pt-16">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8DDD3] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C44369]">
              71K+ Community · Lahore Celebrations
            </p>
            <h2 className="font-editorial mt-1.5 text-3xl font-semibold tracking-tight text-[#2B1E1A] sm:text-4xl">
              Client Diaries
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5B463F]">
            Notes from brides, birthday hosts, and Lahore families we have served since
            2014.
          </p>
        </div>

        {/* 3 Customer Testimonial Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLIENT_DIARIES.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE0D6] bg-[#FAF4ED]/65 p-6"
            >
              <div>
                {/* 5-Star Rating */}
                <div
                  className="flex items-center gap-1 text-[#C9A46B]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-[#2B1E1A]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#E5D7CB] pt-4">
                <p className="font-editorial text-base font-semibold text-[#2B1E1A]">
                  {review.clientName}
                </p>
                <p className="mt-0.5 text-xs text-[#6B544C]">
                  {review.eventTitle} · {review.location} · {review.date}
                </p>
                <p className="mt-1.5 text-[11px] font-medium text-[#C44369]">
                  {review.orderedItem}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Customer Instagram Grid Preview */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Instagram className="h-4.5 w-4.5 text-[#C44369]" />
              <span className="text-sm font-semibold text-[#2B1E1A]">
                @buttercreambakestudio &amp; @floralboutiquebybuttercream
              </span>
            </div>
            <span className="text-xs font-medium text-[#6B544C]">
              Tap any studio moment to view full details
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_FEED.map((post) => (
              <div
                key={post.id}
                className="group relative aspect-square overflow-hidden rounded-xl border border-[#EAE0D6] bg-[#FAF4ED]"
              >
                <img
                  src={post.imageSrc}
                  alt={post.caption}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#2B1E1A]/85 via-[#2B1E1A]/20 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#FCE4EC]">
                    <Heart className="h-3 w-3 fill-current" />
                    {post.handle}
                  </span>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-white">
                    {post.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Boutique Footer Contact Band */}
      <div className="mt-14 border-t border-[#E8D8CA] bg-[#2B1E1A] py-10 text-[#FFFDF9]">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-5 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-center gap-4">
            <img
              src={STUDIO_LOGO}
              alt="Buttercream Bake Studio Emblem"
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-full border border-[#C9A46B]/70 object-cover shrink-0"
            />
            <div>
              <p className="font-editorial text-xl font-semibold">
                Buttercream Bake Studio
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#E5D7CB]">
                <MapPin className="h-3.5 w-3.5 text-[#E89BAE]" />
                Artisan Bakery &amp; Floral Boutique · Lahore, Pakistan · Est. 2014
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs text-[#E5D7CB] lg:items-end">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-[#FFFDF9]">
              <Phone className="h-3.5 w-3.5 text-[#E89BAE]" />
              {STUDIO_PHONES.map((phone, idx) => (
                <React.Fragment key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="tabular-nums transition-colors hover:text-[#F8D3DE]"
                  >
                    {phone}
                  </a>
                  {idx < STUDIO_PHONES.length - 1 && (
                    <span aria-hidden="true" className="text-[#C9A46B]">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="text-[#D8C5B8]">
              @buttercreambakestudio &amp; @floralboutiquebybuttercream
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
