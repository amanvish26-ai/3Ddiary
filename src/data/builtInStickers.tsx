import React from 'react';

export interface BuiltInStickerDef {
  id: string;
  name: string;
  category: 'tape' | 'floral' | 'romantic' | 'paper';
  defaultWidth: number;
  aspectRatio: number;
  render: (className?: string) => React.ReactNode;
}

export const BUILT_IN_STICKERS: BuiltInStickerDef[] = [
  {
    id: 'builtin:washi-rose',
    name: 'Rose Gingham Tape',
    category: 'tape',
    defaultWidth: 32,
    aspectRatio: 3.1,
    render: (className) => (
      <svg viewBox="0 0 180 58" className={className} aria-hidden="true">
        <defs>
          <pattern id="gingham-rose" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#F8E4E0" fillOpacity="0.88" />
            <rect width="8" height="16" fill="#E39B95" fillOpacity="0.34" />
            <rect width="16" height="8" fill="#E39B95" fillOpacity="0.34" />
          </pattern>
        </defs>
        <path
          d="M6 6 L172 4 L176 14 L171 24 L177 35 L173 45 L176 53 L8 54 L3 44 L8 33 L3 21 L7 12 Z"
          fill="url(#gingham-rose)"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1"
        />
      </svg>
    ),
  },
  {
    id: 'builtin:washi-sage',
    name: 'Sage Botanical Tape',
    category: 'tape',
    defaultWidth: 30,
    aspectRatio: 3.1,
    render: (className) => (
      <svg viewBox="0 0 180 58" className={className} aria-hidden="true">
        <path
          d="M5 7 L174 5 L178 16 L172 28 L177 41 L172 52 L6 53 L2 41 L7 28 L3 17 Z"
          fill="#CFE0D1"
          fillOpacity="0.82"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1"
        />
        <g stroke="#5F7F67" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.72">
          <path d="M24 38 Q34 22 44 17" />
          <path d="M32 28 Q26 24 23 26" />
          <path d="M37 23 Q44 24 46 21" />
          <path d="M84 40 Q94 22 104 17" />
          <path d="M92 28 Q86 24 83 26" />
          <path d="M97 23 Q104 24 106 21" />
          <path d="M140 38 Q149 23 158 18" />
          <path d="M147 28 Q141 24 139 27" />
        </g>
      </svg>
    ),
  },
  {
    id: 'builtin:washi-gold',
    name: 'Cream Gold-Foil Tape',
    category: 'tape',
    defaultWidth: 28,
    aspectRatio: 3.2,
    render: (className) => (
      <svg viewBox="0 0 180 56" className={className} aria-hidden="true">
        <path
          d="M6 6 L175 7 L171 21 L176 34 L173 49 L5 50 L9 36 L4 22 Z"
          fill="#F7EBD7"
          fillOpacity="0.88"
        />
        <g fill="#C99B49" opacity="0.8">
          <circle cx="28" cy="28" r="2.2" />
          <circle cx="54" cy="19" r="1.7" />
          <circle cx="78" cy="36" r="2.4" />
          <circle cx="105" cy="22" r="2" />
          <circle cx="129" cy="34" r="1.8" />
          <circle cx="152" cy="24" r="2.3" />
          <path d="M40 33 L42 37 L46 39 L42 41 L40 45 L38 41 L34 39 L38 37 Z" />
          <path d="M118 14 L119.5 17.5 L123 19 L119.5 20.5 L118 24 L116.5 20.5 L113 19 L116.5 17.5 Z" />
        </g>
      </svg>
    ),
  },
  {
    id: 'builtin:wax-heart',
    name: 'Crimson Wax Heart',
    category: 'romantic',
    defaultWidth: 16,
    aspectRatio: 1,
    render: (className) => (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <defs>
          <radialGradient id="wax-grad" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#D65B63" />
            <stop offset="65%" stopColor="#A6343E" />
            <stop offset="100%" stopColor="#7C1E28" />
          </radialGradient>
        </defs>
        <path
          d="M52 10 C68 9 87 19 90 38 C93 58 84 82 65 89 C46 95 21 89 12 71 C4 54 9 28 24 17 C33 10 43 10 52 10 Z"
          fill="url(#wax-grad)"
        />
        <circle cx="50" cy="50" r="28" fill="none" stroke="#85222C" strokeWidth="2.5" opacity="0.65" />
        <circle cx="50" cy="50" r="26" fill="none" stroke="#E4888E" strokeWidth="1" opacity="0.35" />
        <path
          d="M50 66 C50 66 32 54 32 42 C32 36 37 32 42 32 C46 32 49 35 50 37 C51 35 54 32 58 32 C63 32 68 36 68 42 C68 54 50 66 50 66 Z"
          fill="#6C1821"
          opacity="0.55"
        />
        <path
          d="M49 65 C49 65 32 53 32 42 C32 36.5 36.5 32.5 41.5 32.5 C45.5 32.5 48.5 35 49.5 37 C50.5 35 53.5 32.5 57.5 32.5 C62.5 32.5 67 36.5 67 42 C67 53 49 65 49 65 Z"
          fill="#D4666E"
          opacity="0.4"
        />
      </svg>
    ),
  },
  {
    id: 'builtin:pressed-daisy',
    name: 'Pressed Daisy',
    category: 'floral',
    defaultWidth: 18,
    aspectRatio: 1,
    render: (className) => (
      <svg viewBox="0 0 110 110" className={className} aria-hidden="true">
        <g stroke="#FAF5EC" strokeWidth="5" strokeLinejoin="round">
          <circle cx="55" cy="48" r="24" fill="none" />
        </g>
        <path d="M55 68 Q53 84 48 98" stroke="#78946D" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M52 84 Q42 78 36 82 Q44 90 52 84 Z" fill="#8BA87F" />
        <g fill="#FFFDF8" stroke="#EADFD0" strokeWidth="0.9">
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="55"
              cy="25"
              rx="6.2"
              ry="15"
              transform={`rotate(${i * 30} 55 48)`}
            />
          ))}
        </g>
        <circle cx="55" cy="48" r="10.5" fill="#E8B84B" />
        <circle cx="53" cy="46" r="6" fill="#F2CA6B" opacity="0.65" />
      </svg>
    ),
  },
  {
    id: 'builtin:pressed-rose',
    name: 'Pressed Rosebud',
    category: 'floral',
    defaultWidth: 16,
    aspectRatio: 0.85,
    render: (className) => (
      <svg viewBox="0 0 90 106" className={className} aria-hidden="true">
        <path d="M46 56 Q44 78 40 97" stroke="#6E8A63" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M44 74 Q30 66 24 72 Q32 82 44 76 Z" fill="#819E75" />
        <path d="M45 82 Q59 74 64 81 Q56 89 45 84 Z" fill="#76946B" />
        <path d="M35 52 Q45 64 56 52 Q52 44 45 46 Q39 44 35 52 Z" fill="#7A976E" />
        <path d="M27 37 C26 20 38 12 46 14 C56 12 66 22 63 38 C60 51 52 55 45 55 C38 55 28 50 27 37 Z" fill="#D46B76" />
        <path d="M34 33 C35 22 44 18 52 22 C58 26 57 42 46 46 C38 45 33 40 34 33 Z" fill="#E68B93" />
        <path d="M40 31 C42 25 49 25 51 30 C52 35 46 39 42 37 C39 36 39 33 40 31 Z" fill="#B94B57" />
      </svg>
    ),
  },
  {
    id: 'builtin:gold-sparkles',
    name: 'Gold Sparkles',
    category: 'romantic',
    defaultWidth: 15,
    aspectRatio: 1,
    render: (className) => (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <path
          d="M44 14 L49 34 L69 39 L49 44 L44 64 L39 44 L19 39 L39 34 Z"
          fill="#DFB15B"
          stroke="#FFF9EE"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M73 56 L76 66 L86 69 L76 72 L73 82 L70 72 L60 69 L70 66 Z"
          fill="#E7C278"
          stroke="#FFF9EE"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="70" r="4" fill="#E7C278" stroke="#FFF9EE" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'builtin:blush-hearts',
    name: 'Doodle Hearts',
    category: 'romantic',
    defaultWidth: 17,
    aspectRatio: 1.1,
    render: (className) => (
      <svg viewBox="0 0 110 100" className={className} aria-hidden="true">
        <g stroke="#FFFDF9" strokeWidth="6" strokeLinejoin="round" fill="none">
          <path d="M44 74 C44 74 18 57 18 39 C18 30 25 24 33 24 C39 24 42 28 44 31 C46 28 49 24 55 24 C63 24 70 30 70 39 C70 57 44 74 44 74 Z" />
          <path d="M77 48 C77 48 64 39 64 30 C64 25 68 22 72 22 C75 22 76 24 77 25 C78 24 80 22 83 22 C87 22 90 25 90 30 C90 39 77 48 77 48 Z" />
        </g>
        <path
          d="M44 74 C44 74 18 57 18 39 C18 30 25 24 33 24 C39 24 42 28 44 31 C46 28 49 24 55 24 C63 24 70 30 70 39 C70 57 44 74 44 74 Z"
          fill="#E58B8F"
        />
        <path
          d="M77 48 C77 48 64 39 64 30 C64 25 68 22 72 22 C75 22 76 24 77 25 C78 24 80 22 83 22 C87 22 90 25 90 30 C90 39 77 48 77 48 Z"
          fill="#F0B5B3"
        />
      </svg>
    ),
  },
  {
    id: 'builtin:polaroid-corner',
    name: 'Gold Photo Corner',
    category: 'paper',
    defaultWidth: 13,
    aspectRatio: 1,
    render: (className) => (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        <path d="M8 8 L72 8 L8 72 Z" fill="#C9A25B" stroke="#9B7738" strokeWidth="1.5" />
        <path d="M12 12 L56 12 L12 56 Z" fill="#DFBD7C" opacity="0.55" />
        <path d="M14 14 L38 14 L14 38" fill="none" stroke="#FFF4D8" strokeWidth="1.2" opacity="0.65" />
      </svg>
    ),
  },
  {
    id: 'builtin:xoxo-stamp',
    name: 'Love Note Stamp',
    category: 'romantic',
    defaultWidth: 21,
    aspectRatio: 1.8,
    render: (className) => (
      <svg viewBox="0 0 150 84" className={className} aria-hidden="true">
        <rect
          x="6"
          y="6"
          width="138"
          height="72"
          rx="12"
          fill="#FFFBF4"
          stroke="#C2646B"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
        <text
          x="75"
          y="46"
          textAnchor="middle"
          fill="#B14A52"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontStyle="italic"
          fontWeight="600"
          fontSize="26"
        >
          forever yours
        </text>
        <text
          x="75"
          y="64"
          textAnchor="middle"
          fill="#C9878B"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="9.5"
          letterSpacing="2.4"
        >
          KEEPSAKE ★ NO. 01
        </text>
      </svg>
    ),
  },
  {
    id: 'builtin:first-photo-ribbon',
    name: 'First Photo Badge',
    category: 'paper',
    defaultWidth: 25,
    aspectRatio: 2.6,
    render: (className) => (
      <svg viewBox="0 0 210 80" className={className} aria-hidden="true">
        <path
          d="M14 16 L196 16 L184 40 L196 64 L14 64 L26 40 Z"
          fill="#F9EFE1"
          stroke="#C89E68"
          strokeWidth="2"
        />
        <path
          d="M26 22 L184 22 M26 58 L184 58"
          stroke="#DFC59F"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text
          x="105"
          y="46"
          textAnchor="middle"
          fill="#6C4A3A"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="23"
        >
          our first photo ♥
        </text>
      </svg>
    ),
  },
  {
    id: 'builtin:filmstrip',
    name: 'Vintage Filmstrip',
    category: 'paper',
    defaultWidth: 18,
    aspectRatio: 0.68,
    render: (className) => (
      <svg viewBox="0 0 84 124" className={className} aria-hidden="true">
        <rect x="6" y="6" width="72" height="112" rx="4" fill="#3B312C" stroke="#FFFDF9" strokeWidth="3" />
        {[14, 28, 42, 56, 70, 84, 98].map((y) => (
          <React.Fragment key={y}>
            <rect x="11" y={y} width="6" height="8" rx="1" fill="#F5EDE0" />
            <rect x="67" y={y} width="6" height="8" rx="1" fill="#F5EDE0" />
          </React.Fragment>
        ))}
        <rect x="22" y="14" width="40" height="28" rx="2" fill="#D4B29D" />
        <rect x="22" y="48" width="40" height="28" rx="2" fill="#E3C7B4" />
        <rect x="22" y="82" width="40" height="28" rx="2" fill="#C9A28C" />
        <path
          d="M42 68 C42 68 33 62 33 57 C33 54 35.5 52 38 52 C40 52 41.5 53.5 42 54.5 C42.5 53.5 44 52 46 52 C48.5 52 51 54 51 57 C51 62 42 68 42 68 Z"
          fill="#B6555D"
        />
      </svg>
    ),
  },
  {
    id: 'builtin:ticket-stub',
    name: 'Memory Ticket',
    category: 'paper',
    defaultWidth: 23,
    aspectRatio: 1.9,
    render: (className) => (
      <svg viewBox="0 0 170 90" className={className} aria-hidden="true">
        <path
          d="M14 10 L156 10 L156 32 A10 10 0 0 0 156 58 L156 80 L14 80 L14 58 A10 10 0 0 0 14 32 Z"
          fill="#F4DFC8"
          stroke="#C29C74"
          strokeWidth="2"
        />
        <line x1="42" y1="16" x2="42" y2="74" stroke="#C29C74" strokeWidth="1.5" strokeDasharray="4 4" />
        <text
          x="100"
          y="42"
          textAnchor="middle"
          fill="#6C4E37"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontSize="18"
        >
          ADMIT TWO
        </text>
        <text
          x="100"
          y="60"
          textAnchor="middle"
          fill="#8E6C51"
          fontFamily="Caveat, cursive"
          fontSize="16"
        >
          you &amp; me ♡
        </text>
      </svg>
    ),
  },
  {
    id: 'builtin:moon-stars',
    name: 'Crescent Moon',
    category: 'romantic',
    defaultWidth: 15,
    aspectRatio: 1,
    render: (className) => (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <path
          d="M58 18 C40 20 26 35 26 53 C26 72 41 86 60 86 C69 86 77 82 82 76 C70 78 55 70 51 54 C47 39 54 25 65 19 C63 18 60 18 58 18 Z"
          fill="#E5BA60"
          stroke="#FFF9EE"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="72" cy="34" r="4" fill="#E5BA60" stroke="#FFF9EE" strokeWidth="2" />
        <path d="M77 48 L79 53 L84 55 L79 57 L77 62 L75 57 L70 55 L75 53 Z" fill="#E5BA60" />
      </svg>
    ),
  },
];

export function getBuiltInSticker(stickerId: string): BuiltInStickerDef | undefined {
  return BUILT_IN_STICKERS.find((s) => s.id === stickerId);
}
