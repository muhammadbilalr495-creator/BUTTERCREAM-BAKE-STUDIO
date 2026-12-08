import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { LAHORE_DELIVERY_AREAS, STUDIO_WHATSAPP_PRIMARY } from '../data/bakeryData';
import { CustomCakeOrder } from '../types/bakery';

interface CustomCakeBuilderProps {
  preselectedEvent?: string;
}

const EVENT_OPTIONS = [
  'Birthday Milestone',
  'Nikkah / Wedding',
  'Bridal Shower / Mehndi',
  'Anniversary',
  'Corporate Gifting',
];

const SIZE_OPTIONS = [
  { label: 'Bento (350g · 2–3 guests)', estimate: 2600 },
  { label: '1.5 lbs Heart / Round (6–8 guests)', estimate: 4900 },
  { label: '2.5 lbs Celebration (12–15 guests)', estimate: 7500 },
  { label: 'Two-Tier Bespoke (25–35 guests)', estimate: 16500 },
  { label: 'Three-Tier Wedding (45–60 guests)', estimate: 28000 },
];

const FLAVOR_OPTIONS = [
  'Belgian Dark Chocolate Fudge',
  'Rosewater & Iranian Pistachio',
  'Caramelized Lotus Biscoff Velvet',
  'Madagascar Vanilla & Berry Compote',
  'Red Velvet Mascarpone',
];

export const CustomCakeBuilder: React.FC<CustomCakeBuilderProps> = ({
  preselectedEvent,
}) => {
  const [order, setOrder] = useState<CustomCakeOrder>({
    eventType: preselectedEvent || EVENT_OPTIONS[0],
    sizeTier: SIZE_OPTIONS[1].label,
    flavor: FLAVOR_OPTIONS[0],
    deliveryArea: LAHORE_DELIVERY_AREAS[0],
    deliveryDate: '2026-12-18',
    inscription: '',
    floralPairing: true,
  });

  const [sentPreview, setSentPreview] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const selectedSizeObj =
    SIZE_OPTIONS.find((s) => s.label === order.sizeTier) || SIZE_OPTIONS[1];
  const estimatedTotal = selectedSizeObj.estimate + (order.floralPairing ? 3500 : 0);

  const buildWhatsAppMessage = () => {
    return [
      'Assalam-o-Alaikum Buttercream Bake Studio!',
      'I would like to book a Custom Cake Order:',
      `• Event: ${order.eventType}`,
      `• Size / Tier: ${order.sizeTier}`,
      `• Signature Flavor: ${order.flavor}`,
      `• Lahore Delivery Area: ${order.deliveryArea}`,
      `• Preferred Date: ${order.deliveryDate}`,
      `• Fresh Floral Pairing: ${order.floralPairing ? 'Yes (+PKR 3,500 Bouquet)' : 'No'}`,
      order.inscription ? `• Cake Inscription / Theme: ${order.inscription}` : null,
      `• Estimated Studio Quote: PKR ${estimatedTotal.toLocaleString()}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const whatsappUrl = `https://wa.me/${STUDIO_WHATSAPP_PRIMARY}?text=${encodeURIComponent(
    buildWhatsAppMessage()
  )}`;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setSentPreview(true);
  };

  const handleCopySummary = () => {
    navigator.clipboard?.writeText(buildWhatsAppMessage()).catch(() => {});
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 1800);
  };

  return (
    <section
      id="custom-builder"
      className="border-y border-[#E8D8CA] bg-gradient-to-b from-[#FAF4ED] to-[#FCE4EC]/40 py-14"
    >
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        {/* Highlight Banner Bar */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C9A46B]/45 bg-[#2B1E1A] px-6 py-5 text-[#FFFDF9] md:flex-row md:items-center">
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A46B]/50 bg-[#3B2A25] text-[#F8D3DE]">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="font-editorial text-xl font-semibold tracking-tight sm:text-2xl">
                Design Your Custom Dream Cake
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-[#EADDD4]">
                Select Event, Size, Flavor &amp; Date for Lahore Delivery — Send Directly to
                WhatsApp
              </p>
            </div>
          </div>

          <div className="text-left md:text-right shrink-0">
            <p className="text-[11px] uppercase tracking-widest text-[#C9A46B]">
              Estimated Studio Quote
            </p>
            <p className="tabular-nums font-editorial text-2xl font-semibold text-[#FCE4EC]">
              PKR {estimatedTotal.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Interactive Configurator Form */}
        <form
          onSubmit={handleSendWhatsApp}
          className="mt-6 rounded-2xl border border-[#E8DDD3] bg-[#FFFDF9] p-6 shadow-xs lg:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Event */}
            <div>
              <label
                htmlFor="custom-event"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5B463F]"
              >
                Occasion / Event
              </label>
              <select
                id="custom-event"
                value={order.eventType}
                onChange={(e) => setOrder({ ...order, eventType: e.target.value })}
                className="mt-2 w-full rounded-xl border border-[#E2D6CB] bg-[#FAF4ED]/60 px-3.5 py-2.5 text-sm font-medium text-[#2B1E1A] focus:border-[#E05A80] focus:outline-none"
              >
                {EVENT_OPTIONS.map((ev) => (
                  <option key={ev} value={ev}>
                    {ev}
                  </option>
                ))}
              </select>
            </div>

            {/* Size / Tier */}
            <div>
              <label
                htmlFor="custom-size"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5B463F]"
              >
                Cake Size &amp; Tiers
              </label>
              <select
                id="custom-size"
                value={order.sizeTier}
                onChange={(e) => setOrder({ ...order, sizeTier: e.target.value })}
                className="mt-2 w-full rounded-xl border border-[#E2D6CB] bg-[#FAF4ED]/60 px-3.5 py-2.5 text-sm font-medium text-[#2B1E1A] focus:border-[#E05A80] focus:outline-none"
              >
                {SIZE_OPTIONS.map((sz) => (
                  <option key={sz.label} value={sz.label}>
                    {sz.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Flavor */}
            <div>
              <label
                htmlFor="custom-flavor"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5B463F]"
              >
                Artisan Flavor
              </label>
              <select
                id="custom-flavor"
                value={order.flavor}
                onChange={(e) => setOrder({ ...order, flavor: e.target.value })}
                className="mt-2 w-full rounded-xl border border-[#E2D6CB] bg-[#FAF4ED]/60 px-3.5 py-2.5 text-sm font-medium text-[#2B1E1A] focus:border-[#E05A80] focus:outline-none"
              >
                {FLAVOR_OPTIONS.map((fl) => (
                  <option key={fl} value={fl}>
                    {fl}
                  </option>
                ))}
              </select>
            </div>

            {/* Delivery Area */}
            <div>
              <label
                htmlFor="custom-area"
                className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#5B463F]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C44369]" />
                <span>Lahore Delivery Zone</span>
              </label>
              <select
                id="custom-area"
                value={order.deliveryArea}
                onChange={(e) => setOrder({ ...order, deliveryArea: e.target.value })}
                className="mt-2 w-full rounded-xl border border-[#E2D6CB] bg-[#FAF4ED]/60 px-3.5 py-2.5 text-sm font-medium text-[#2B1E1A] focus:border-[#E05A80] focus:outline-none"
              >
                {LAHORE_DELIVERY_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
            {/* Delivery Date */}
            <div className="lg:col-span-3">
              <label
                htmlFor="custom-date"
                className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#5B463F]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#C44369]" />
                <span>Event Date</span>
              </label>
              <input
                id="custom-date"
                type="date"
                value={order.deliveryDate}
                onChange={(e) => setOrder({ ...order, deliveryDate: e.target.value })}
                className="tabular-nums mt-2 w-full rounded-xl border border-[#E2D6CB] bg-[#FAF4ED]/60 px-3.5 py-2.5 text-sm font-medium text-[#2B1E1A] focus:border-[#E05A80] focus:outline-none"
              />
            </div>

            {/* Inscription */}
            <div className="lg:col-span-5">
              <label
                htmlFor="custom-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5B463F]"
              >
                Piping Colors, Ribbon Palette or Inscription
              </label>
              <input
                id="custom-notes"
                type="text"
                value={order.inscription}
                onChange={(e) => setOrder({ ...order, inscription: e.target.value })}
                placeholder="e.g. Pastel blush Lambeth piping, 'Happy 25th!', satin ivory bows"
                className="mt-2 w-full rounded-xl border border-[#E2D6CB] bg-[#FAF4ED]/60 px-3.5 py-2.5 text-sm text-[#2B1E1A] placeholder:text-[#9A8178] focus:border-[#E05A80] focus:outline-none"
              />
            </div>

            {/* Floral Pairing Toggle + Submit */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:col-span-4">
              <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#2B1E1A]">
                <input
                  type="checkbox"
                  checked={order.floralPairing}
                  onChange={(e) =>
                    setOrder({ ...order, floralPairing: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-[#C9A46B] accent-[#E05A80]"
                />
                <span>Add Rose Bouquet (+PKR 3,500)</span>
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E05A80] px-6 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#C44369] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1E1A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send to WhatsApp</span>
              </button>
            </div>
          </div>

          {sentPreview && (
            <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-[#C9A46B]/40 bg-[#FAF4ED] px-4 py-3.5 text-xs text-[#2B1E1A] sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C44369]" />
                <div>
                  <p className="font-semibold">
                    Custom Cake Quote Ready for +92 320 4130264
                  </p>
                  <p className="mt-0.5 text-[#5B463F]">
                    {order.eventType} · {order.sizeTier} · {order.flavor} ·{' '}
                    {order.deliveryArea} ({order.deliveryDate})
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2C6] bg-[#FFFDF9] px-3 py-1.5 font-semibold text-[#2B1E1A] hover:border-[#C9A46B]"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C44369]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Details</span>
                    </>
                  )}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2B1E1A] px-3.5 py-1.5 font-semibold text-[#FFFDF9] hover:bg-[#3F2D27]"
                >
                  <span>Open WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
