import React from 'react';
import { ArrowRight, MessageCircle, Award, Instagram } from 'lucide-react';
import { HERO_IMAGE, STUDIO_WHATSAPP_PRIMARY } from '../data/bakeryData';

interface HeroSectionProps {
  onExploreMenu: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreMenu }) => {
  const whatsappUrl = `https://wa.me/${STUDIO_WHATSAPP_PRIMARY}?text=${encodeURIComponent(
    'Assalam-o-Alaikum Buttercream Bake Studio! I would like to inquire about ordering a cake in Lahore.'
  )}`;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E89BAE]/30 bg-gradient-to-br from-[#FCE4EC] via-[#F8D3DE] to-[#F4C2D2]"
    >
      {/* Soft warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#FFFDF9]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/3 h-80 w-80 rounded-full bg-[#E89BAE]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            {/* Clean unboxed trust markers with hairline separators */}
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-[#5B3A3E]">
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-[#C44369]" />
                Established 2014
              </span>
              <span aria-hidden="true" className="text-[#C9A46B]">
                ·
              </span>
              <span>Certified Pastry &amp; Kitchen Chef</span>
              <span aria-hidden="true" className="text-[#C9A46B]">
                ·
              </span>
              <span>Lahore, Pakistan</span>
            </div>

            <h1 className="font-editorial text-balance text-4xl font-semibold leading-[1.09] tracking-tight text-[#2B1E1A] sm:text-5xl xl:text-[54px]">
              Artisan Cakes Crafted for Your Sweetest Milestones
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#4A3236] sm:text-base">
              From viral vintage bento cakes to grand bespoke wedding tiers—handcrafted by
              certified pastry chefs in Lahore since 2014.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex items-center gap-2 rounded-full bg-[#E05A80] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(224,90,128,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C44369] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1E1A]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2B1E1A]/25 bg-[#FFFDF9]/70 px-5 py-3 text-sm font-semibold text-[#2B1E1A] backdrop-blur-xs transition-all duration-200 hover:border-[#2B1E1A] hover:bg-[#FFFDF9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A80]"
              >
                <MessageCircle className="h-4 w-4 text-[#C44369]" />
                <span>Order on WhatsApp (+92 320 4130264)</span>
              </a>
            </div>

            {/* Social Proof Line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#2B1E1A]/10 pt-5 text-xs font-medium text-[#4A3236]">
              <span className="inline-flex items-center gap-1.5 text-[#2B1E1A]">
                <Instagram className="h-3.5 w-3.5 text-[#C44369]" />
                Loved by 71K+ on Instagram
              </span>
              <span aria-hidden="true" className="text-[#C9A46B]">
                ·
              </span>
              <span>@buttercreambakestudio &amp; @floralboutiquebybuttercream</span>
            </div>
          </div>

          {/* Right Lavish Table Display */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#FFFDF9]/80 bg-[#F4C9D6] shadow-[0_24px_60px_-15px_rgba(43,30,26,0.22)]">
              <img
                src={HERO_IMAGE}
                alt="Lavish Buttercream Bake Studio dessert table displaying Lambeth vintage cakes, ruffled cherry heart cake, ribbon bento cake, tiered pearl wedding cake, and fresh pink roses"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center lg:h-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1E1A]/75 via-[#2B1E1A]/25 to-transparent p-5 text-[#FFFDF9]">
                <p className="text-[11px] font-medium tracking-widest uppercase text-[#FCE4EC]">
                  Atelier Showcase · Lahore
                </p>
                <p className="font-editorial mt-0.5 text-base font-medium">
                  Lambeth Vintage Piping, Coquette Hearts &amp; Fresh Floral Pairings
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
