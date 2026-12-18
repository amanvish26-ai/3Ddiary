import React, { useEffect, useRef, useState } from 'react';
import { Music, Sparkles, VolumeX } from 'lucide-react';
import type { EnvelopeMeta, IntroPhase } from '../types/keepsake';
import { ButterfliesLayer } from './ButterfliesLayer';
import './EnvelopeIntro.css';

interface EnvelopeIntroProps {
  phase: IntroPhase;
  coverTitle: string;
  coverSubtitle?: string;
  envelopeMeta: EnvelopeMeta;
  soundOn: boolean;
  musicActive: boolean;
  onToggleSound: () => void;
  onTriggerOpen: () => void;
  onPhaseComplete: (nextPhase: IntroPhase) => void;
  onSkipIntro: () => void;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  phase,
  coverTitle,
  coverSubtitle,
  envelopeMeta,
  soundOn,
  musicActive,
  onToggleSound,
  onTriggerOpen,
  onPhaseComplete,
  onSkipIntro,
}) => {
  const [parallax, setParallax] = useState({ nx: 0, ny: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (phase === 'unsealing') {
      const delay = prefersReduced ? 60 : 540;
      const timer = window.setTimeout(() => onPhaseComplete('sliding'), delay);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'sliding') {
      const delay = prefersReduced ? 60 : 760;
      const timer = window.setTimeout(() => onPhaseComplete('fanned'), delay);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'fanned') {
      const delay = prefersReduced ? 80 : 1280;
      const timer = window.setTimeout(() => onPhaseComplete('settling'), delay);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'settling') {
      const delay = prefersReduced ? 120 : 620;
      const timer = window.setTimeout(() => onPhaseComplete('opened'), delay);
      return () => window.clearTimeout(timer);
    }
  }, [phase, onPhaseComplete]);

  if (phase === 'opened') {
    return null;
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      nx: Number(nx.toFixed(3)),
      ny: Number(ny.toFixed(3)),
    });
  };

  const handlePointerLeave = () => {
    setParallax({ nx: 0, ny: 0 });
  };

  const isInteractive = phase === 'sealed';

  return (
    <div
      ref={stageRef}
      className={`envelope-stage phase-${phase}`}
      style={
        {
          '--px': parallax.nx,
          '--py': parallax.ny,
        } as React.CSSProperties
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Keepsake envelope introduction"
    >
      {/* 4D Layer 1: Sunlight Caustics & Warm Ambient Glow */}
      <div className="envelope-ambient-glow" aria-hidden="true" />
      <div className="sunlight-rays-layer" aria-hidden="true" />

      {/* 4D Layer 2: Drifting Blush Rose Petals */}
      <div className="petals-4d-layer" aria-hidden="true">
        <span className="rose-petal p-1" />
        <span className="rose-petal p-2" />
        <span className="rose-petal p-3" />
        <span className="rose-petal p-4" />
        <span className="rose-petal p-5" />
      </div>

      {/* 4D Layer 3: Fluttering 8K SVG Butterflies & Dust Motes */}
      <ButterfliesLayer isOpening={!isInteractive} />

      {/* Top-right Music Control on the Opening Envelope Screen */}
      <button
        type="button"
        className={`intro-music-pill ${musicActive ? 'is-playing' : ''}`}
        onClick={onToggleSound}
        title={soundOn ? 'Mute Love Story' : 'Play Love Story — Taylor Swift'}
      >
        {soundOn ? <Music size={14} /> : <VolumeX size={14} />}
        <span>
          {!soundOn
            ? 'Music Off'
            : musicActive
              ? '♪ Love Story · Playing'
              : '♪ Tap for Love Story'}
        </span>
      </button>

      {/* Hero Greeting ("Hey Adya") */}
      <div className={`intro-header ${phase !== 'sealed' ? 'is-hidden' : ''}`}>
        <span className="intro-kicker">
          <Sparkles size={13} />
          <span>{envelopeMeta.fromLabel}</span>
        </span>
        <h1 className="intro-heading">Hey Adya</h1>
        <p className="intro-subline">{envelopeMeta.toLabel}</p>
      </div>

      {/* 4D Layer 4: Main 3D Envelope Rig */}
      <div
        className={`envelope-rig ${isInteractive ? 'is-clickable' : ''}`}
        style={
          phase === 'sealed'
            ? {
                transform: `perspective(1500px) rotateX(${(-parallax.ny * 9).toFixed(2)}deg) rotateY(${(parallax.nx * 11).toFixed(2)}deg) rotateZ(-2deg) translate3d(${(parallax.nx * 10).toFixed(1)}px, ${(parallax.ny * 8).toFixed(1)}px, 0)`,
              }
            : undefined
        }
        onClick={() => {
          if (isInteractive) onTriggerOpen();
        }}
        onKeyDown={(e) => {
          if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onTriggerOpen();
          }
        }}
        role={isInteractive ? 'button' : undefined}
        tabIndex={isInteractive ? 0 : -1}
        aria-label={isInteractive ? 'Open keepsake envelope' : undefined}
      >
        <div className="envelope-shadow" aria-hidden="true" />

        {/* 1. Back inner wall of frosted vellum envelope */}
        <div className="vellum-back-wall" aria-hidden="true">
          <div className="vellum-inner-sheen" />
        </div>

        {/* 2. Top Rounded Flap — folds behind contents once unsealed */}
        <div className="vellum-top-flap" aria-hidden="true">
          <svg
            viewBox="0 0 420 185"
            preserveAspectRatio="none"
            className="vellum-flap-svg"
          >
            <defs>
              <linearGradient id="flapFrostGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(220, 236, 242, 0.88)" />
                <stop offset="55%" stopColor="rgba(196, 220, 229, 0.82)" />
                <stop offset="100%" stopColor="rgba(218, 235, 240, 0.86)" />
              </linearGradient>
            </defs>
            <path
              d="M3 2 L417 2 L248 156 Q210 184 172 156 Z"
              fill="url(#flapFrostGrad)"
              stroke="rgba(255,255,255,0.82)"
              strokeWidth="1.6"
            />
          </svg>
        </div>

        {/* 3. Emerging Contents Wrapper:
            During 'sealed'/'unsealing'/'sliding', clipped cleanly at the pocket bottom/sides
            and tucked behind the translucent front pocket so it physically slides UP & OUT.
            During 'fanned'/'settling', z-index elevates to 25 and clip clears so the 3D diary
            floats completely IN FRONT OF the envelope! */}
        <div className="envelope-pocket-slot">
          {/* Left decorative card & botanical starburst cutout */}
          <div className="keepsake-left-slip" aria-hidden="true">
            <div className="slip-starburst" />
            <div className="slip-mini-card">
              <span className="slip-mini-script">First</span>
              <span className="slip-mini-sub">moment ♥</span>
            </div>
          </div>

          {/* Right tall keepsake bookmark strip */}
          <div className="keepsake-right-bookmark" aria-hidden="true">
            <div className="bookmark-ribbon-hole" />
            <div className="bookmark-body">
              <span className="bookmark-script">Always</span>
              <span className="bookmark-detail">KEEPSAKE NO. 01</span>
              <span className="bookmark-date">for Adya</span>
              <span className="bookmark-star">★</span>
            </div>
          </div>

          {/* TRUE 3D HARDCOVER DIARY */}
          <div className="emerging-diary-3d">
            {/* Layered stacked cream pages visible on right & bottom */}
            <div className="diary-3d-pages-right" aria-hidden="true" />
            <div className="diary-3d-pages-bottom" aria-hidden="true" />
            {/* Back hardcover board */}
            <div className="diary-3d-back-board" aria-hidden="true" />
            {/* 3D Thick Stitched Spine */}
            <div className="diary-3d-spine" aria-hidden="true">
              <span className="spine-band" />
              <span className="spine-band" />
            </div>
            {/* Front Hardcover Board */}
            <div className="diary-3d-front-cover">
              <div className="diary-cover-foil-frame">
                <span className="emerging-vol">KEEPSAKE DIARY</span>
                <h2 className="emerging-title">{coverTitle}</h2>
                {coverSubtitle && (
                  <p className="emerging-subtitle">{coverSubtitle}</p>
                )}
                <div className="emerging-embossed-emblem" aria-hidden="true">
                  <span className="emerging-emblem-heart">♥</span>
                  <span className="emerging-emblem-label">Open Page 1</span>
                </div>
                <span className="emerging-footer-mark">Adya · Vol. I</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Front Translucent Frosted Vellum Pocket (with realistic overlapping folds) */}
        <div className="vellum-front-pocket" aria-hidden="true">
          <svg
            viewBox="0 0 420 292"
            preserveAspectRatio="none"
            className="vellum-pocket-svg"
          >
            <defs>
              <linearGradient id="leftVellum" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(210, 229, 236, 0.72)" />
                <stop offset="100%" stopColor="rgba(184, 211, 222, 0.66)" />
              </linearGradient>
              <linearGradient id="rightVellum" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(206, 227, 235, 0.70)" />
                <stop offset="100%" stopColor="rgba(181, 209, 220, 0.66)" />
              </linearGradient>
              <linearGradient id="bottomVellum" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="rgba(224, 239, 244, 0.80)" />
                <stop offset="100%" stopColor="rgba(193, 219, 229, 0.76)" />
              </linearGradient>
            </defs>
            {/* Left translucent wing */}
            <path
              d="M0 0 L214 158 L0 292 Z"
              fill="url(#leftVellum)"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="1.2"
            />
            {/* Right translucent wing */}
            <path
              d="M420 0 L206 158 L420 292 Z"
              fill="url(#rightVellum)"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="1.2"
            />
            {/* Deep U-curved bottom pocket tongue */}
            <path
              d="M0 292 L170 144 Q210 112 250 144 L420 292 Z"
              fill="url(#bottomVellum)"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.5"
            />
          </svg>
          <div className="vellum-pocket-sheen" />
        </div>

        {/* 5. Pressed Blossom Flower Sprig + Wax Seal Medallion */}
        <svg
          viewBox="0 0 120 120"
          className="envelope-flower-sprig"
          aria-hidden="true"
        >
          <g fill="none" stroke="#6E8768" strokeWidth="2.4" strokeLinecap="round">
            <path d="M22 98 Q48 64 78 36" />
            <path d="M44 74 Q24 68 18 54" />
            <path d="M58 58 Q78 62 88 52" />
          </g>
          <ellipse cx="22" cy="54" rx="10" ry="5.5" transform="rotate(-32 22 54)" fill="#89A482" />
          <ellipse cx="88" cy="52" rx="10" ry="5.5" transform="rotate(20 88 52)" fill="#96B18F" />
          {/* 5-petal blush cherry blossom */}
          <g transform="translate(80 34)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-12"
                rx="7.5"
                ry="11"
                transform={`rotate(${deg})`}
                fill="#F7C7D0"
                stroke="#E496A5"
                strokeWidth="1"
              />
            ))}
            <circle cx="0" cy="0" r="6" fill="#E8B95B" />
            <circle cx="-2" cy="-1.5" r="2" fill="#FFF3C9" />
          </g>
          {/* Tiny floating sparkle */}
          <path
            d="M28 28 L31 35 L38 38 L31 41 L28 48 L25 41 L18 38 L25 35 Z"
            fill="#E7BE6A"
          />
        </svg>

        <div className="wax-seal-medallion" aria-hidden="true">
          <div className="wax-seal-outer">
            <div className="wax-seal-inner">
              <span>{envelopeMeta.sealInitial || '♥'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Open Prompt & Skip link */}
      <div className={`intro-footer ${phase !== 'sealed' ? 'is-hidden' : ''}`}>
        <button type="button" className="open-prompt-pill" onClick={onTriggerOpen}>
          <span className="pulse-dot" aria-hidden="true" />
          <span>Touch to open ♥</span>
        </button>
        <button type="button" className="skip-intro-link" onClick={onSkipIntro}>
          Open notebook directly
        </button>
      </div>
    </div>
  );
};
