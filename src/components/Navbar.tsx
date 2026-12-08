import React, { useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { CategoryId } from '../types/bakery';
import { STUDIO_LOGO } from '../data/bakeryData';

interface NavbarProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onOpenCustomBuilder: () => void;
}

const NAV_ITEMS: { label: string; category?: CategoryId; sectionId: string }[] = [
  { label: 'Signature Cakes', category: 'all', sectionId: 'menu-catalog' },
  { label: 'Bento Cakes', category: 'bento', sectionId: 'menu-catalog' },
  { label: 'Wedding & Events', category: 'wedding', sectionId: 'menu-catalog' },
  { label: 'Cookies & Treats', category: 'cookies', sectionId: 'menu-catalog' },
  { label: 'Floral Boutique', category: 'floral', sectionId: 'menu-catalog' },
  { label: 'Client Diaries', sectionId: 'client-diaries' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onSelectCategory,
  onOpenCustomBuilder,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.category) {
      onSelectCategory(item.category);
    }
    const target = document.getElementById(item.sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#C9A46B]/25 bg-[#FFFDF9]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 lg:px-8">
        {/* Zone 1: Brand Wordmark with rose motif & studio seal */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A80] rounded-md"
        >
          <img
            src={STUDIO_LOGO}
            alt="Buttercream Bake Studio crest"
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full object-cover border border-[#C9A46B]/60 shrink-0"
          />
          <span className="font-editorial text-lg font-semibold tracking-tight text-[#2B1E1A]">
            Buttercream Bake Studio
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium text-[#4A3530]"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className="group relative py-1 transition-colors hover:text-[#E05A80] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A80] rounded"
            >
              <span>{item.label}</span>
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#E05A80] transition-transform duration-200 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        {/* Zone 3: Search, Cart Badge, and Gold-Bordered Custom Order CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Close search' : 'Search cakes and floral items'}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#2B1E1A] transition-colors hover:bg-[#FCE4EC]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A80]"
          >
            {searchOpen ? <X className="h-4.5 w-4.5" /> : <Search className="h-4.5 w-4.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open order bag (${cartCount} items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#2B1E1A] transition-colors hover:bg-[#FCE4EC]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A80]"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            <span className="tabular-nums absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E05A80] px-1 text-[11px] font-semibold text-white shadow-xs">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCustomBuilder}
            className="ml-1 rounded-full border border-[#C9A46B] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold tracking-wider text-[#2B1E1A] transition-colors hover:bg-[#C9A46B]/12 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B]"
          >
            Custom Order
          </button>
        </div>
      </div>

      {/* Expandable Inline Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E7DDD4] bg-[#FFFDF9] px-5 py-3 lg:px-8">
          <div className="mx-auto flex max-w-[1320px] items-center gap-3">
            <Search className="h-4 w-4 text-[#8B6F65] shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                document
                  .getElementById('menu-catalog')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }}
              placeholder="Search bento cakes, Lambeth vintage, pistachio, Biscoff cookies, or bouquets..."
              className="w-full bg-transparent text-sm text-[#2B1E1A] placeholder:text-[#9A8178] focus:outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs font-medium text-[#E05A80] hover:underline whitespace-nowrap shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
