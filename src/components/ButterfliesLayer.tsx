import React from 'react';
import './ButterfliesLayer.css';

interface ButterflySpec {
  id: string;
  className: string;
  palette: 'rose' | 'gold' | 'pearl';
  size: number;
}

const BUTTERFLIES: ButterflySpec[] = [
  { id: 'bf-1', className: 'bf-pos-1', palette: 'rose', size: 62 },
  { id: 'bf-2', className: 'bf-pos-2', palette: 'gold', size: 46 },
  { id: 'bf-3', className: 'bf-pos-3', palette: 'pearl', size: 54 },
  { id: 'bf-4', className: 'bf-pos-4', palette: 'rose', size: 38 },
  { id: 'bf-5', className: 'bf-pos-5', palette: 'gold', size: 42 },
];

const PALETTES = {
  rose: {
    upperOuter: '#E7969B',
    upperInner: '#F9D6D5',
    lowerOuter: '#D67C83',
    lowerInner: '#F4C1C0',
    vein: '#8E3E47',
    accent: '#FFF7F0',
    body: '#5E383C',
  },
  gold: {
    upperOuter: '#DFB66C',
    upperInner: '#FAF0D6',
    lowerOuter: '#C8984C',
    lowerInner: '#F4E0B5',
    vein: '#7D5B2B',
    accent: '#FFFDF7',
    body: '#523C24',
  },
  pearl: {
    upperOuter: '#B8D4DE',
    upperInner: '#F4FAFC',
    lowerOuter: '#9BC1CF',
    lowerInner: '#E5F2F6',
    vein: '#527482',
    accent: '#FFFFFF',
    body: '#3B4F58',
  },
};

const ButterflySvg: React.FC<{ palette: 'rose' | 'gold' | 'pearl'; id: string }> = ({
  palette,
  id,
}) => {
  const c = PALETTES[palette];
  return (
    <div className="butterfly-rig" aria-hidden="true">
      {/* Left Wing */}
      <svg viewBox="0 0 60 100" className="butterfly-wing is-left">
        <defs>
          <radialGradient id={`${id}-lu`} cx="75%" cy="45%" r="75%">
            <stop offset="0%" stopColor={c.upperInner} />
            <stop offset="72%" stopColor={c.upperOuter} />
            <stop offset="100%" stopColor={c.vein} stopOpacity="0.65" />
          </radialGradient>
          <radialGradient id={`${id}-ll`} cx="75%" cy="35%" r="75%">
            <stop offset="0%" stopColor={c.lowerInner} />
            <stop offset="80%" stopColor={c.lowerOuter} />
            <stop offset="100%" stopColor={c.vein} stopOpacity="0.55" />
          </radialGradient>
        </defs>
        {/* Upper left wing */}
        <path
          d="M58 46 C46 16, 12 8, 6 24 C2 35, 16 50, 56 51 Z"
          fill={`url(#${id}-lu)`}
          stroke={c.vein}
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        {/* Lower left wing */}
        <path
          d="M56 52 C32 52, 10 62, 16 79 C22 93, 46 86, 57 58 Z"
          fill={`url(#${id}-ll)`}
          stroke={c.vein}
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        {/* Delicate veins & luminous spots */}
        <g stroke={c.vein} strokeWidth="0.85" strokeOpacity="0.35" fill="none">
          <path d="M55 47 Q34 32 14 25" />
          <path d="M54 49 Q33 41 14 39" />
          <path d="M55 55 Q37 64 23 76" />
        </g>
        <circle cx="19" cy="26" r="2.2" fill={c.accent} fillOpacity="0.8" />
        <circle cx="24" cy="73" r="1.8" fill={c.accent} fillOpacity="0.72" />
      </svg>

      {/* Body & Antennae */}
      <svg viewBox="0 0 24 100" className="butterfly-body">
        <path
          d="M11 32 Q6 18 2 14 M13 32 Q18 18 22 14"
          stroke={c.body}
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="2" cy="14" r="1.4" fill={c.body} />
        <circle cx="22" cy="14" r="1.4" fill={c.body} />
        <ellipse cx="12" cy="49" rx="2.4" ry="18" fill={c.body} />
        <circle cx="12" cy="34" r="2.8" fill={c.body} />
      </svg>

      {/* Right Wing */}
      <svg viewBox="0 0 60 100" className="butterfly-wing is-right">
        <defs>
          <radialGradient id={`${id}-ru`} cx="25%" cy="45%" r="75%">
            <stop offset="0%" stopColor={c.upperInner} />
            <stop offset="72%" stopColor={c.upperOuter} />
            <stop offset="100%" stopColor={c.vein} stopOpacity="0.65" />
          </radialGradient>
          <radialGradient id={`${id}-rl`} cx="25%" cy="35%" r="75%">
            <stop offset="0%" stopColor={c.lowerInner} />
            <stop offset="80%" stopColor={c.lowerOuter} />
            <stop offset="100%" stopColor={c.vein} stopOpacity="0.55" />
          </radialGradient>
        </defs>
        <path
          d="M2 46 C14 16, 48 8, 54 24 C58 35, 44 50, 4 51 Z"
          fill={`url(#${id}-ru)`}
          stroke={c.vein}
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        <path
          d="M4 52 C28 52, 50 62, 44 79 C38 93, 14 86, 3 58 Z"
          fill={`url(#${id}-rl)`}
          stroke={c.vein}
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        <g stroke={c.vein} strokeWidth="0.85" strokeOpacity="0.35" fill="none">
          <path d="M5 47 Q26 32 46 25" />
          <path d="M6 49 Q27 41 46 39" />
          <path d="M5 55 Q23 64 37 76" />
        </g>
        <circle cx="41" cy="26" r="2.2" fill={c.accent} fillOpacity="0.8" />
        <circle cx="36" cy="73" r="1.8" fill={c.accent} fillOpacity="0.72" />
      </svg>
    </div>
  );
};

export const ButterfliesLayer: React.FC<{ isOpening: boolean }> = ({ isOpening }) => {
  return (
    <div
      className={`butterflies-stage ${isOpening ? 'is-fluttering-away' : ''}`}
      aria-hidden="true"
    >
      {/* Subtle floating luminous dust motes */}
      <span className="mote mote-1" />
      <span className="mote mote-2" />
      <span className="mote mote-3" />
      <span className="mote mote-4" />
      <span className="mote mote-5" />
      <span className="mote mote-6" />

      {BUTTERFLIES.map((bf) => (
        <div
          key={bf.id}
          className={`butterfly-carrier ${bf.className}`}
          style={{ width: `${bf.size}px`, height: `${bf.size}px` }}
        >
          <ButterflySvg palette={bf.palette} id={bf.id} />
        </div>
      ))}
    </div>
  );
};
