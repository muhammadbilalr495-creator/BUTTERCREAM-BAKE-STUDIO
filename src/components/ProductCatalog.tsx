import React from 'react';
import { Plus, Sparkles, SearchX, Eye } from 'lucide-react';
import { CATEGORIES } from '../data/bakeryData';
import { CategoryId, Product } from '../types/bakery';
import { FloralBouquetVisual } from './FloralBouquetVisual';

interface ProductCatalogProps {
  products: Product[];
  activeCategory: CategoryId;
  searchQuery: string;
  justAddedId: string | null;
  onSelectCategory: (category: CategoryId) => void;
  onClearSearch: () => void;
  onAddToCart: (product: Product, flavor?: string) => void;
  onInquireProduct: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  activeCategory,
  searchQuery,
  justAddedId,
  onSelectCategory,
  onClearSearch,
  onAddToCart,
  onInquireProduct,
  onInspectProduct,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.craftNote.toLowerCase().includes(normalizedQuery) ||
      product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu-catalog" className="bg-[#FFFDF9] py-14 lg:py-16">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        {/* Editorial Section Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8DDD3] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C44369]">
              Signature Menu · Lahore Atelier
            </p>
            <h2 className="font-editorial mt-1.5 text-3xl font-semibold tracking-tight text-[#2B1E1A] sm:text-4xl">
              Curated Cakes, Cookies &amp; Floral Pairings
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5B463F]">
            Hand-finished to order using Belgian Couverture chocolate, pure dairy cream,
            and fresh daily florals.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter bakery menu by category"
          className="mt-7 flex flex-wrap items-center gap-2.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A80] ${
                  isActive
                    ? 'bg-[#2B1E1A] text-[#FFFDF9] shadow-xs'
                    : 'border border-[#E5D7CB] bg-[#FAF4ED] text-[#4A3530] hover:border-[#C9A46B] hover:bg-[#FCE4EC]/50'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Search Feedback */}
        {normalizedQuery && (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-[#E8DDD3] bg-[#FAF4ED] px-4 py-2.5 text-xs text-[#4A3530]">
            <span>
              Showing <strong className="tabular-nums">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'creation' : 'creations'} matching &ldquo;
              {searchQuery}&rdquo;
            </span>
            <button
              type="button"
              onClick={onClearSearch}
              className="font-semibold text-[#C44369] hover:underline whitespace-nowrap shrink-0"
            >
              Reset search
            </button>
          </div>
        )}

        {/* 6-Card Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-[#E8DDD3] bg-[#FAF4ED]/60 px-6 py-16 text-center">
            <SearchX className="h-8 w-8 text-[#C44369]" />
            <h3 className="font-editorial mt-3 text-xl font-semibold text-[#2B1E1A]">
              No matching cakes or florals found
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-[#5B463F]">
              Try clearing your search or selecting &ldquo;All&rdquo; to browse our full
              Lahore atelier menu.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onClearSearch();
              }}
              className="mt-5 rounded-full bg-[#E05A80] px-5 py-2 text-xs font-semibold text-white hover:bg-[#C44369]"
            >
              Show All Creations
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const wasJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE0D6] bg-[#FFFDF9] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-14px_rgba(43,30,26,0.14)]"
                >
                  {/* 4:3 Uniform Media Frame */}
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-[#FAF4ED]">
                    {product.visualType === 'floral-bouquet' ? (
                      <FloralBouquetVisual />
                    ) : (
                      <img
                        src={product.imageSrc}
                        alt={product.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}

                    {/* Quick View Overlay Trigger */}
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-[#FFFDF9]/92 px-3 py-1.5 text-[11px] font-semibold text-[#2B1E1A] opacity-0 shadow-xs backdrop-blur-xs transition-all duration-200 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#FFFDF9]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#C44369]" />
                      <span>Details</span>
                    </button>
                  </div>

                  {/* Card Body — Identical Field Order */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      {/* Quiet Unboxed Metadata Line */}
                      <div className="flex items-center gap-2 text-xs text-[#6B544C]">
                        <span className="font-medium text-[#C44369]">
                          {product.weightTag}
                        </span>
                        <span aria-hidden="true" className="text-[#C9A46B]">
                          |
                        </span>
                        <span className="truncate">{product.craftNote}</span>
                      </div>

                      <h3 className="font-editorial mt-2 text-lg font-semibold leading-snug text-[#2B1E1A]">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-left transition-colors hover:text-[#C44369] focus-visible:outline-none focus-visible:underline"
                        >
                          {product.title}
                        </button>
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#5B463F]">
                        {product.description}
                      </p>
                    </div>

                    {/* Price & Action Row */}
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F0E6DC] pt-4">
                      <div>
                        <span className="tabular-nums text-base font-bold text-[#2B1E1A]">
                          PKR {product.pricePkr.toLocaleString()}
                        </span>
                        <p className="text-[11px] text-[#7D665E]">{product.servings}</p>
                      </div>

                      {product.actionType === 'add' ? (
                        <button
                          type="button"
                          onClick={() => onAddToCart(product)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A80] ${
                            wasJustAdded
                              ? 'bg-[#2B1E1A] text-[#FFFDF9]'
                              : 'bg-[#FCE4EC] text-[#9E2B4E] hover:bg-[#E05A80] hover:text-white'
                          }`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{wasJustAdded ? 'Added to Bag' : 'Add to Order'}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onInquireProduct(product)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A46B] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#2B1E1A] transition-colors hover:bg-[#C9A46B]/15 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B]"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-[#C9A46B]" />
                          <span>Inquire / Customize</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
