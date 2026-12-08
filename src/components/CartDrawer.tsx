import React, { useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
  ShoppingBag,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { CartItem } from '../types/bakery';
import { LAHORE_DELIVERY_AREAS, STUDIO_WHATSAPP_PRIMARY } from '../data/bakeryData';
import { FloralBouquetVisual } from './FloralBouquetVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, flavor: string, delta: number) => void;
  onRemoveItem: (productId: string, flavor: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
}) => {
  const [deliveryArea, setDeliveryArea] = useState(LAHORE_DELIVERY_AREAS[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.pricePkr * item.quantity,
    0
  );
  const deliveryFee = subtotal >= 6000 || subtotal === 0 ? 0 : 450;
  const grandTotal = subtotal + deliveryFee;

  const buildWhatsAppLines = () =>
    [
      'Assalam-o-Alaikum Buttercream Bake Studio!',
      'New Studio Bag Order:',
      ...items.map(
        (item) =>
          `• ${item.quantity}x ${item.product.title} (${item.selectedFlavor}) — PKR ${(
            item.product.pricePkr * item.quantity
          ).toLocaleString()}`
      ),
      `Delivery Zone: ${deliveryArea}`,
      customerName ? `Name: ${customerName}` : null,
      customerPhone ? `Contact: ${customerPhone}` : null,
      `Total (incl. delivery): PKR ${grandTotal.toLocaleString()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const whatsappCheckoutUrl = `https://wa.me/${STUDIO_WHATSAPP_PRIMARY}?text=${encodeURIComponent(
    buildWhatsAppLines()
  )}`;

  const handleCheckoutWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `BBS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(refId);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#2B1E1A]/45 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Your Buttercream Bake Studio order bag"
        className="flex h-full w-full max-w-md flex-col bg-[#FFFDF9] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8DDD3] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4.5 w-4.5 text-[#C44369]" />
            <h2 className="font-editorial text-xl font-semibold text-[#2B1E1A]">
              Your Studio Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="rounded-full p-2 text-[#5B463F] transition-colors hover:bg-[#FAF4ED] hover:text-[#2B1E1A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-[#C9A46B]" />
              <p className="font-editorial mt-3 text-lg font-semibold text-[#2B1E1A]">
                Your bag is currently empty
              </p>
              <p className="mt-1 text-xs text-[#6B544C]">
                Add a vintage bento cake, celebration centerpiece, or cookie box to begin.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedFlavor}`}
                  className="flex gap-3.5 rounded-xl border border-[#EAE0D6] bg-[#FAF4ED]/50 p-3"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#FAF4ED]">
                    {item.product.visualType === 'floral-bouquet' ? (
                      <FloralBouquetVisual />
                    ) : (
                      <img
                        src={item.product.imageSrc}
                        alt={item.product.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-editorial text-sm font-semibold leading-snug text-[#2B1E1A]">
                          {item.product.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#6B544C]">
                          {item.selectedFlavor}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(item.product.id, item.selectedFlavor)
                        }
                        aria-label={`Remove ${item.product.title}`}
                        className="text-[#8B6F65] transition-colors hover:text-[#C44369]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#DFD2C6] bg-[#FFFDF9]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.selectedFlavor, -1)
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#5B463F] hover:text-[#2B1E1A]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="tabular-nums px-2 text-xs font-semibold text-[#2B1E1A]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.selectedFlavor, 1)
                          }
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#5B463F] hover:text-[#2B1E1A]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-bold text-[#2B1E1A]">
                        PKR {(item.product.pricePkr * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Checkout Form */}
        {items.length > 0 && (
          <form
            onSubmit={handleCheckoutWhatsApp}
            className="border-t border-[#E8DDD3] bg-[#FAF4ED]/80 px-6 py-5"
          >
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name"
                  required
                  className="rounded-lg border border-[#E2D6CB] bg-[#FFFDF9] px-3 py-2 text-xs text-[#2B1E1A] placeholder:text-[#9A8178] focus:border-[#E05A80] focus:outline-none"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+92 3XX XXXXXXX"
                  required
                  className="rounded-lg border border-[#E2D6CB] bg-[#FFFDF9] px-3 py-2 text-xs text-[#2B1E1A] placeholder:text-[#9A8178] focus:border-[#E05A80] focus:outline-none"
                />
              </div>

              <select
                value={deliveryArea}
                onChange={(e) => setDeliveryArea(e.target.value)}
                aria-label="Lahore delivery zone"
                className="w-full rounded-lg border border-[#E2D6CB] bg-[#FFFDF9] px-3 py-2 text-xs font-medium text-[#2B1E1A] focus:border-[#E05A80] focus:outline-none"
              >
                {LAHORE_DELIVERY_AREAS.map((area) => (
                  <option key={area} value={area}>
                    Lahore Zone: {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 space-y-1.5 border-t border-[#E5D7CB] pt-3 text-xs">
              <div className="flex justify-between text-[#5B463F]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">
                  PKR {subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-[#5B463F]">
                <span>Lahore Courier (Free over PKR 6,000)</span>
                <span className="tabular-nums font-medium">
                  {deliveryFee === 0 ? 'Complimentary' : `PKR ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-bold text-[#2B1E1A]">
                <span>Total (COD / Bank Transfer)</span>
                <span className="tabular-nums">PKR {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#E05A80] px-5 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#C44369]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Confirm Order on WhatsApp</span>
            </button>

            {confirmedRef && (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#C9A46B]/50 bg-[#FFFDF9] px-3 py-2.5 text-[11px] text-[#2B1E1A]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C44369]" />
                  <span>
                    Order <strong className="tabular-nums">{confirmedRef}</strong> ready
                    for WhatsApp.
                  </span>
                </div>
                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#2B1E1A] px-2.5 py-1 font-semibold text-[#FFFDF9] hover:bg-[#3F2D27] whitespace-nowrap shrink-0"
                >
                  <span>Open Chat</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
