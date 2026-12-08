import React, { useState } from 'react';
import { X, Plus, Sparkles, Clock, Users } from 'lucide-react';
import { Product } from '../types/bakery';
import { FloralBouquetVisual } from './FloralBouquetVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, flavor: string) => void;
  onCustomize: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onCustomize,
}) => {
  const [selectedFlavor, setSelectedFlavor] = useState<string>(
    product?.flavors[0] ?? ''
  );

  if (!product) return null;

  const activeFlavor = product.flavors.includes(selectedFlavor)
    ? selectedFlavor
    : product.flavors[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1E1A]/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.title}
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl border border-[#E8DDD3] bg-[#FFFDF9] shadow-2xl md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3.5 right-3.5 z-10 rounded-full bg-[#FFFDF9]/90 p-2 text-[#2B1E1A] shadow-xs hover:bg-[#FCE4EC]"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Left Image */}
        <div className="aspect-4/3 bg-[#FAF4ED] md:col-span-6 md:aspect-auto md:h-full">
          {product.visualType === 'floral-bouquet' ? (
            <FloralBouquetVisual />
          ) : (
            <img
              src={product.imageSrc}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 md:col-span-6 lg:p-7">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C44369]">
              {product.categoryLabel} · {product.weightTag}
            </p>
            <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#2B1E1A]">
              {product.title}
            </h3>
            <p className="tabular-nums mt-2 text-xl font-bold text-[#2B1E1A]">
              PKR {product.pricePkr.toLocaleString()}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5B463F]">
              {product.description}
            </p>

            {/* Flavor / Option Picker */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5B463F]">
                Select Sponge &amp; Pairing
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.flavors.map((flavor) => (
                  <button
                    key={flavor}
                    type="button"
                    onClick={() => setSelectedFlavor(flavor)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeFlavor === flavor
                        ? 'bg-[#2B1E1A] text-[#FFFDF9]'
                        : 'border border-[#E2D6CB] bg-[#FAF4ED] text-[#4A3530] hover:border-[#C9A46B]'
                    }`}
                  >
                    {flavor}
                  </button>
                ))}
              </div>
            </div>

            {/* Prep & Servings Info */}
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F0E6DC] pt-4 text-xs text-[#6B544C]">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-[#C44369]" />
                {product.servings}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#C44369]" />
                {product.prepTime}
              </span>
            </div>
          </div>

          <div className="mt-6">
            {product.actionType === 'add' ? (
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeFlavor);
                  onClose();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E05A80] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#C44369]"
              >
                <Plus className="h-4 w-4" />
                <span>Add to Order — PKR {product.pricePkr.toLocaleString()}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCustomize(product);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C9A46B] bg-[#2B1E1A] px-5 py-3 text-xs font-semibold text-[#FFFDF9] transition-colors hover:bg-[#3F2D27]"
              >
                <Sparkles className="h-4 w-4 text-[#F8D3DE]" />
                <span>Customize Tiers in Builder</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
