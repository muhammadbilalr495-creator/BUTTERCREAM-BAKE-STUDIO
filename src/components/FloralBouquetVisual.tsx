import React from 'react';

export const FloralBouquetVisual: React.FC = () => {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FBF4EE] via-[#FCEBF0] to-[#F4DFE6]">
      {/* Soft warm sunlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-48 w-48 rounded-full bg-[#FFFDF9]/80 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#E8D8CA]/65 to-transparent"
      />

      {/* Bespoke Botanical Rose & Baby's Breath Bouquet Illustration */}
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(43,30,26,0.12)]"
        role="img"
        aria-label="Hand-tied Luxury Rose and Baby's Breath Bouquet in ivory parchment with satin blush ribbon"
      >
        <defs>
          <linearGradient id="wrapFront" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#EFE3D5" />
          </linearGradient>
          <linearGradient id="wrapBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E6D5C3" />
            <stop offset="100%" stopColor="#D6C0AA" />
          </linearGradient>
          <radialGradient id="roseMain" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FCD8E2" />
            <stop offset="55%" stopColor="#EC8DA7" />
            <stop offset="100%" stopColor="#C95879" />
          </radialGradient>
          <radialGradient id="roseSoft" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF2F5" />
            <stop offset="60%" stopColor="#F5B3C6" />
            <stop offset="100%" stopColor="#DC7A97" />
          </radialGradient>
          <linearGradient id="ribbonSilk" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D96B8C" />
            <stop offset="50%" stopColor="#F3A6BD" />
            <stop offset="100%" stopColor="#C95477" />
          </linearGradient>
        </defs>

        {/* Parchment Cone Back */}
        <polygon points="122,126 278,126 210,278 190,278" fill="url(#wrapBack)" />
        <path
          d="M112 118 L200 100 L288 118 L255 158 L145 158 Z"
          fill="#F7EFE7"
          stroke="#DFCBB9"
          strokeWidth="1.2"
        />

        {/* Eucalyptus & Garden Foliage */}
        <g fill="#7C967B" opacity="0.88">
          <ellipse cx="136" cy="112" rx="18" ry="8" transform="rotate(-38 136 112)" />
          <ellipse cx="118" cy="96" rx="14" ry="7" transform="rotate(-52 118 96)" />
          <ellipse cx="264" cy="110" rx="18" ry="8" transform="rotate(34 264 110)" />
          <ellipse cx="282" cy="94" rx="13" ry="7" transform="rotate(48 282 94)" />
          <ellipse cx="195" cy="64" rx="14" ry="7" transform="rotate(-12 195 64)" />
          <ellipse cx="222" cy="70" rx="15" ry="7" transform="rotate(24 222 70)" />
        </g>

        {/* Baby's Breath (Gypsophila) Airy Clouds */}
        <g stroke="#92A88E" strokeWidth="1" fill="none">
          <path d="M160 120 Q145 85 130 72" />
          <path d="M145 96 Q155 78 164 68" />
          <path d="M238 122 Q252 84 268 72" />
          <path d="M250 96 Q240 76 232 64" />
          <path d="M200 112 Q200 72 204 52" />
        </g>
        <g fill="#FFFDF9" stroke="#EAE0D8" strokeWidth="0.6">
          {[
            [130, 72, 4.2],
            [142, 66, 3.5],
            [164, 68, 4],
            [152, 82, 3.2],
            [122, 84, 3.4],
            [196, 54, 4.2],
            [209, 50, 3.6],
            [218, 60, 3.2],
            [184, 60, 3.5],
            [268, 72, 4.2],
            [256, 63, 3.6],
            [234, 66, 3.8],
            [274, 86, 3.4],
            [248, 84, 3.2],
            [168, 128, 3.2],
            [235, 128, 3.4],
          ].map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} />
          ))}
        </g>

        {/* Garden Roses Cluster */}
        {/* Back Left Rose */}
        <g transform="translate(154, 102)">
          <circle r="24" fill="url(#roseSoft)" />
          <path
            d="M-14 -4 C-10 -16, 12 -16, 15 -2 C16 10, -8 16, -15 4 C-10 -6, 6 -8, 8 2"
            fill="none"
            stroke="#FFFDF9"
            strokeOpacity="0.65"
            strokeWidth="1.8"
          />
          <circle r="6" fill="#D46485" opacity="0.65" />
        </g>

        {/* Back Right Rose */}
        <g transform="translate(244, 102)">
          <circle r="24" fill="url(#roseSoft)" />
          <path
            d="M-13 -3 C-9 -15, 11 -15, 14 -2 C15 9, -7 15, -14 3 C-9 -6, 6 -7, 8 2"
            fill="none"
            stroke="#FFFDF9"
            strokeOpacity="0.65"
            strokeWidth="1.8"
          />
          <circle r="6" fill="#D46485" opacity="0.65" />
        </g>

        {/* Center Hero Garden Rose */}
        <g transform="translate(200, 96)">
          <circle r="30" fill="url(#roseMain)" />
          <path
            d="M-19 -6 C-13 -22, 16 -22, 20 -4 C22 14, -12 22, -20 5 C-14 -10, 9 -12, 12 2 C10 10, -6 11, -9 3"
            fill="none"
            stroke="#FFFDF9"
            strokeOpacity="0.72"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="-1" cy="-1" r="6.5" fill="#B94366" opacity="0.7" />
        </g>

        {/* Lower Left Rose */}
        <g transform="translate(172, 130)">
          <circle r="21" fill="url(#roseMain)" />
          <path
            d="M-12 -3 C-8 -13, 10 -13, 13 -1 C14 8, -7 13, -13 3"
            fill="none"
            stroke="#FFFDF9"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />
        </g>

        {/* Lower Right Rose */}
        <g transform="translate(228, 128)">
          <circle r="21" fill="url(#roseSoft)" />
          <path
            d="M-12 -3 C-8 -13, 10 -13, 13 -1 C14 8, -7 13, -13 3"
            fill="none"
            stroke="#FFFDF9"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />
        </g>

        {/* Front Parchment Fold */}
        <polygon
          points="132,140 200,154 268,140 214,278 186,278"
          fill="url(#wrapFront)"
          stroke="#E5D5C4"
          strokeWidth="1.2"
        />
        <polygon
          points="146,144 200,164 254,144 212,276 188,276"
          fill="#FFFDF9"
          opacity="0.75"
        />

        {/* Satin Ribbon & Bow */}
        <rect x="180" y="206" width="40" height="9" rx="3" fill="url(#ribbonSilk)" />
        <path
          d="M198 210 C174 196, 165 218, 194 214 Z"
          fill="#EC8CA8"
          stroke="#C95477"
          strokeWidth="0.9"
        />
        <path
          d="M202 210 C226 196, 235 218, 206 214 Z"
          fill="#EC8CA8"
          stroke="#C95477"
          strokeWidth="0.9"
        />
        <path d="M196 213 L182 248 L190 245 L199 216 Z" fill="#D96B8C" />
        <path d="M204 213 L218 248 L210 245 L201 216 Z" fill="#C95477" />
        <circle cx="200" cy="211" r="5" fill="#F4A8BF" stroke="#C95477" strokeWidth="1" />

        {/* Subtle Studio Foil Seal */}
        <text
          x="200"
          y="186"
          textAnchor="middle"
          fontSize="7.5"
          letterSpacing="2.2"
          fill="#9E7E54"
          fontFamily="Georgia, serif"
        >
          FLORAL BOUTIQUE
        </text>
      </svg>
    </div>
  );
};
