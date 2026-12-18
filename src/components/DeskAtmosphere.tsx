import React from 'react';
import './DeskAtmosphere.css';

export const DeskAtmosphere: React.FC = () => {
  return (
    <div className="desk-atmosphere" aria-hidden="true">
      {/* Subtle Sunlight Window Blinds & Warm Desk Mat */}
      <div className="desk-sunlight-beams" />
      <div className="desk-linen-mat" />

      {/* Top-Left: Pressed Rose & Eucalyptus Botanical Sprig */}
      <svg viewBox="0 0 220 240" className="desk-prop prop-botanical-tl">
        <g fill="none" stroke="#6E8667" strokeWidth="2.4" strokeLinecap="round">
          <path d="M20 18 Q74 88 156 188" />
          <path d="M56 64 Q36 96 42 122" />
          <path d="M98 116 Q132 104 152 118" />
        </g>
        <ellipse cx="40" cy="118" rx="14" ry="8" transform="rotate(-32 40 118)" fill="#89A482" opacity="0.72" />
        <ellipse cx="148" cy="116" rx="15" ry="8" transform="rotate(24 148 116)" fill="#9BB493" opacity="0.72" />
        <ellipse cx="74" cy="54" rx="13" ry="7" transform="rotate(14 74 54)" fill="#89A482" opacity="0.68" />
        {/* Blush Rose Blossom */}
        <circle cx="162" cy="192" r="24" fill="#E8A4AE" opacity="0.9" />
        <circle cx="158" cy="189" r="16" fill="#F2BDC5" />
        <circle cx="160" cy="190" r="8" fill="#CE7382" />
      </svg>

      {/* Bottom-Left: Brass Wax Seal Stamp & Spare Wax Seal + Fountain Pen */}
      <svg viewBox="0 0 220 210" className="desk-prop prop-wax-bl">
        {/* Fountain Pen */}
        <g transform="rotate(-28 90 120)">
          <rect x="28" y="132" width="134" height="12" rx="6" fill="#4E3538" />
          <rect x="134" y="132" width="10" height="12" fill="#D2AC65" />
          <path d="M162 133 L184 138 L162 143 Z" fill="#E4C47D" />
        </g>
        {/* Spare Crimson Wax Seal */}
        <circle cx="72" cy="86" r="22" fill="#A93A46" opacity="0.92" />
        <circle cx="72" cy="86" r="15" fill="none" stroke="#EAA1A8" strokeWidth="1.2" opacity="0.55" />
        <path
          d="M72 93 C72 93 64 87 64 82 C64 79.5 66 78 68.2 78 C70 78 71.2 79 72 80.2 C72.8 79 74 78 75.8 78 C78 78 80 79.5 80 82 C80 87 72 93 72 93 Z"
          fill="#6C1A24"
          opacity="0.65"
        />
        {/* Brass Stamp Handle */}
        <circle cx="132" cy="68" r="19" fill="#D7B36C" />
        <circle cx="132" cy="68" r="12" fill="#BE964C" />
        <circle cx="130" cy="65" r="5" fill="#F0D89E" opacity="0.65" />
      </svg>

      {/* Top-Right: Warm Blush Ceramic Teacup with Animated Steam */}
      <div className="desk-prop prop-teacup-tr">
        <div className="tea-steam s1" />
        <div className="tea-steam s2" />
        <svg viewBox="0 0 180 180" className="teacup-svg">
          {/* Saucer */}
          <circle cx="90" cy="90" r="70" fill="#FBF4EA" stroke="#E2D1BE" strokeWidth="2" />
          <circle cx="90" cy="90" r="52" fill="#F3E6D7" />
          {/* Cup Handle */}
          <path
            d="M132 76 C154 74 156 106 132 104"
            fill="none"
            stroke="#EAD1D5"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Cup Body */}
          <circle cx="90" cy="90" r="46" fill="#F3D6DB" stroke="#FFFFFF" strokeWidth="2" />
          {/* Warm Latte / Rose Tea */}
          <circle cx="90" cy="90" r="37" fill="#C9987A" />
          <path
            d="M90 103 C90 103 76 94 76 85 C76 80 80 77 84 77 C87 77 89 79 90 81 C91 79 93 77 96 77 C100 77 104 80 104 85 C104 94 90 103 90 103 Z"
            fill="#F6E9DC"
            opacity="0.72"
          />
        </svg>
      </div>

      {/* Bottom-Right: Folded Blush Note Corner, Gold Paperclips & Rose Petals */}
      <svg viewBox="0 0 210 190" className="desk-prop prop-notes-br">
        {/* Folded note slip */}
        <g transform="rotate(-11 115 115)">
          <rect
            x="55"
            y="62"
            width="115"
            height="92"
            rx="6"
            fill="#FBE8EC"
            stroke="rgba(204,142,154,0.45)"
            strokeWidth="1.4"
          />
          <line x1="72" y1="92" x2="150" y2="92" stroke="#D79CA7" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="72" y1="112" x2="138" y2="112" stroke="#D79CA7" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="72" y1="132" x2="120" y2="132" stroke="#D79CA7" strokeWidth="1.4" strokeLinecap="round" />
        </g>
        {/* Gold paperclip */}
        <path
          d="M42 126 L74 108 A8 8 0 0 1 82 122 L52 139 A5 5 0 0 1 46 131 L72 116"
          fill="none"
          stroke="#CFA659"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Scattered rose petals */}
        <ellipse cx="38" cy="64" rx="11" ry="7" transform="rotate(-24 38 64)" fill="#EAB0BA" opacity="0.82" />
        <ellipse cx="164" cy="48" rx="9" ry="6" transform="rotate(32 164 48)" fill="#E29AA7" opacity="0.76" />
      </svg>
    </div>
  );
};
