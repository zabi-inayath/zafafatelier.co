import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  RiArrowLeftLine,
  RiRefreshLine,
  RiFileCopyLine,
  RiCheckLine,
  RiArrowRightLine,
  RiSmartphoneLine,
  RiSparklingLine,
  RiMouseLine,
} from 'react-icons/ri';
import toast from 'react-hot-toast';

const FRAME_WIDTH = 422;
const FRAME_HEIGHT = 876;

/**
 * Studio-grade iPhone 18 Pro vector hardware chassis with an interactive
 * 390x844 mobile viewport inside and automatic desktop viewport-height scaling.
 */
export function IPhone18Mockup({
  children,
  scrollContainerRef,
  effectsOverlayRef,
  lockScroll = false,
}) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const availableHeight = window.innerHeight - 48;
      const nextScale = Math.min(1, Math.max(0.62, availableHeight / FRAME_HEIGHT));
      setScale(Number(nextScale.toFixed(4)));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div
      className="relative shrink-0 select-none"
      style={{
        width: `${Math.round(FRAME_WIDTH * scale)}px`,
        height: `${Math.round(FRAME_HEIGHT * scale)}px`,
        filter:
          'drop-shadow(0 38px 85px rgba(0, 0, 0, 0.85)) drop-shadow(0 0 65px rgba(196, 154, 69, 0.10))',
      }}
    >
      <div
        className="relative origin-top-left"
        style={{
          width: `${FRAME_WIDTH}px`,
          height: `${FRAME_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        {/* Layer 1: Vector Titanium Chassis, Side Buttons & Inner OLED Bezel */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none block"
          viewBox="0 0 422 876"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ip18TitaniumBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3c4049" />
              <stop offset="22%" stopColor="#5a606c" />
              <stop offset="48%" stopColor="#262930" />
              <stop offset="76%" stopColor="#464b55" />
              <stop offset="100%" stopColor="#1c1e24" />
            </linearGradient>
            <linearGradient id="ip18TitaniumRim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
              <stop offset="35%" stopColor="rgba(255,255,255,0.10)" />
              <stop offset="70%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.22)" />
            </linearGradient>
            <linearGradient id="ip18ButtonFill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2a2d34" />
              <stop offset="50%" stopColor="#585e6a" />
              <stop offset="100%" stopColor="#23262c" />
            </linearGradient>
          </defs>

          {/* Left Side Hardware Buttons */}
          {/* Action Button */}
          <rect x="0.5" y="172" width="4" height="32" rx="2" fill="url(#ip18ButtonFill)" />
          <rect x="1" y="173" width="3" height="30" rx="1.5" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />
          {/* Volume Up */}
          <rect x="0.5" y="224" width="4" height="62" rx="2" fill="url(#ip18ButtonFill)" />
          <rect x="1" y="225" width="3" height="60" rx="1.5" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />
          {/* Volume Down */}
          <rect x="0.5" y="298" width="4" height="62" rx="2" fill="url(#ip18ButtonFill)" />
          <rect x="1" y="299" width="3" height="60" rx="1.5" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />

          {/* Right Side Hardware Buttons */}
          {/* Side / Power Button */}
          <rect x="417.5" y="248" width="4" height="92" rx="2" fill="url(#ip18ButtonFill)" />
          <rect x="418" y="249" width="3" height="90" rx="1.5" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />
          {/* Camera Control Button */}
          <rect x="418" y="538" width="3.5" height="64" rx="1.75" fill="#2c2f37" />
          <rect x="418.4" y="539" width="2.7" height="62" rx="1.35" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />

          {/* Outer Titanium Chassis */}
          <rect x="4" y="2" width="414" height="872" rx="64" fill="url(#ip18TitaniumBody)" />
          <rect x="4.75" y="2.75" width="412.5" height="870.5" rx="63.25" stroke="url(#ip18TitaniumRim)" strokeWidth="1.2" />

          {/* Subtle Antenna Band Accents */}
          <rect x="4" y="92" width="5" height="3" fill="rgba(255,255,255,0.09)" />
          <rect x="413" y="92" width="5" height="3" fill="rgba(255,255,255,0.09)" />
          <rect x="4" y="782" width="5" height="3" fill="rgba(255,255,255,0.09)" />
          <rect x="413" y="782" width="5" height="3" fill="rgba(255,255,255,0.09)" />

          {/* Inner Obsidian Glass Bezel */}
          <rect x="9" y="7" width="404" height="862" rx="59" fill="#08090c" />
          <rect x="9.5" y="7.5" width="403" height="861" rx="58.5" stroke="rgba(255,255,255,0.09)" strokeWidth="0.8" />

          {/* Screen Backing */}
          <rect x="16" y="16" width="390" height="844" rx="52" fill="#020b17" />
        </svg>

        {/* Layer 2: Interactive 390x844 Mobile Screen Viewport */}
        <div
          className="absolute z-10 overflow-hidden rounded-[52px] bg-[#020b17]"
          style={{
            left: '16px',
            top: '16px',
            width: '390px',
            height: '844px',
            WebkitMaskImage: '-webkit-radial-gradient(white, black)',
            transform: 'translateZ(0)',
            '--mizaan-vh': '844px',
          }}
        >
          {/* Scrollable Content Viewport (hidden scrollbar for authentic iOS look) */}
          <div
            ref={scrollContainerRef}
            className={`w-full h-full overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
              lockScroll ? 'overflow-hidden' : 'overflow-y-auto'
            }`}
          >
            {children}
          </div>

          {/* Non-scrolling Screen Effects Layer (Confetti / Celebration stay inside the screen) */}
          <div
            ref={effectsOverlayRef}
            className="absolute inset-0 pointer-events-none z-30 overflow-hidden"
          />
        </div>

        {/* Layer 3: Compact iPhone 18 Dynamic Island, Top Speaker, Sheen & Home Indicator */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-20 block"
          viewBox="0 0 422 876"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ip18GlassSheen" x1="0" y1="0" x2="0.45" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.045" />
              <stop offset="35%" stopColor="#ffffff" stopOpacity="0.01" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="ip18LensGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#264785" />
              <stop offset="55%" stopColor="#121e38" />
              <stop offset="100%" stopColor="#070a12" />
            </radialGradient>
          </defs>

          {/* Micro Earpiece Speaker Grille in Top Bezel */}
          <rect x="184" y="10" width="54" height="2.4" rx="1.2" fill="#17191e" />
          <rect x="184.4" y="10.3" width="53.2" height="1.8" rx="0.9" stroke="rgba(255,255,255,0.06)" strokeWidth="0.4" />

          {/* Compact iPhone 18 Dynamic Island */}
          <rect x="168" y="27" width="86" height="23" rx="11.5" fill="#050608" />
          <rect x="168.5" y="27.5" width="85" height="22" rx="11" stroke="rgba(255,255,255,0.09)" strokeWidth="0.75" />
          {/* Infrared / Face ID Sensor */}
          <circle cx="187" cy="38.5" r="3.8" fill="#0b0d12" />
          <circle cx="187" cy="38.5" r="2.1" fill="#12151f" />
          {/* Front Camera Sapphire Lens */}
          <circle cx="236" cy="38.5" r="5.5" fill="#0a0c10" />
          <circle cx="236" cy="38.5" r="3.3" fill="url(#ip18LensGradient)" />
          <circle cx="237.2" cy="37.2" r="0.9" fill="rgba(255,255,255,0.32)" />

          {/* Subtle Glass Sheen */}
          <rect x="16" y="16" width="390" height="844" rx="52" fill="url(#ip18GlassSheen)" />

          {/* Bottom Home Indicator Bar */}
          <rect
            x="146"
            y="846"
            width="130"
            height="4.5"
            rx="2.25"
            fill="rgba(255,255,255,0.48)"
            stroke="rgba(0,0,0,0.22)"
            strokeWidth="0.6"
          />

          {/* Outer Perimeter Shadow Bevel */}
          <rect x="4" y="2" width="414" height="872" rx="64" stroke="rgba(0,0,0,0.65)" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Luxury desktop presentation wrapper rendering the live Mizaan Royal demo
 * inside an iPhone 18 Pro vector frame with studio metadata and actions.
 */
export default function IPhone18DemoStage({
  children,
  scrollContainerRef,
  effectsOverlayRef,
  lockScroll = false,
  onReplay,
  templateName = 'Mizaan Royal',
  arabicTitle = 'الميزان الملكي',
  templateSlug = 'mizaan-royal',
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success('Demo link copied to clipboard!');
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#020b17] text-[#e4f4ea] relative overflow-x-clip flex items-center justify-center px-8 xl:px-12 py-6 selection:bg-[#d4af37]/30 selection:text-[#d4af37]">
      {/* Atmospheric Backdrop */}
      <div className="fixed inset-0 dot-field opacity-30 pointer-events-none" />
      <div className="fixed top-1/2 right-[18%] -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#123F36]/25 blur-[140px] pointer-events-none" />
      <div className="fixed top-[20%] left-[12%] w-[420px] h-[420px] rounded-full bg-[#C49A45]/10 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-12 xl:gap-16">
        {/* Left Studio Information & Controls */}
        <div className="space-y-7 max-w-md">
          <div>
            <Link
              to="/templates/webpage"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-[#b5e8c5]/20 hover:border-[#b5e8c5]/45 text-[#b5e8c5] text-xs font-semibold uppercase tracking-wider transition-all group"
            >
              <RiArrowLeftLine size={14} className="transition-transform group-hover:-translate-x-0.5" />
              <span>Web Invitations</span>
            </Link>
          </div>

          <div className="space-y-3">

            <div className="space-y-1">
              <h1
                className="text-5xl xl:text-6xl font-light text-white tracking-wide leading-none"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {templateName}
              </h1>
              <p
                className="text-2xl text-[#d4af37] font-normal pt-1"
                style={{ fontFamily: 'Amiri, serif' }}
              >
                {arabicTitle}
              </p>
            </div>

            <p className="text-sm text-[#8ab89c] font-light leading-relaxed pt-1">
              Designed exclusively for mobile guests. Preview and interact with the complete
              invitation suite directly inside the iPhone 18 display.
            </p>
          </div>

          {/* Interactive Guide */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <div className="w-8 h-8 rounded-xl bg-[#C49A45]/15 text-[#d4af37] flex items-center justify-center shrink-0">
                <RiSmartphoneLine size={16} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">1. Tap the Royal Seal</p>
                <p className="text-[11px] text-[#8ab89c]/85">Click &ldquo;Tap to Open&rdquo; to play the envelope reveal</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <div className="w-8 h-8 rounded-xl bg-[#C49A45]/15 text-[#d4af37] flex items-center justify-center shrink-0">
                <RiMouseLine size={16} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">2. Scroll Inside Phone</p>
                <p className="text-[11px] text-[#8ab89c]/85">Explore ceremonies, venue maps &amp; Sunnah dua</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <div className="w-8 h-8 rounded-xl bg-[#C49A45]/15 text-[#d4af37] flex items-center justify-center shrink-0">
                <RiSparklingLine size={16} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">3. Scratch Date &amp; RSVP</p>
                <p className="text-[11px] text-[#8ab89c]/85">Interactive gold scratch card &amp; RSVP celebration</p>
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
           
            {onReplay && (
              <button
                type="button"
                onClick={onReplay}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.10] border border-white/15 text-[#e4f4ea] text-xs font-semibold transition-all cursor-pointer active:scale-95"
                title="Replay opening animation"
              >
                <RiRefreshLine size={15} className="text-[#d4af37]" />
                <span>Replay</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.10] border border-white/15 text-[#e4f4ea] text-xs font-semibold transition-all cursor-pointer active:scale-95"
              title="Copy demo link"
            >
              {copied ? (
                <RiCheckLine size={15} className="text-[#b5e8c5]" />
              ) : (
                <RiFileCopyLine size={15} className="text-[#b5e8c5]" />
              )}
              <span>{copied ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Right: iPhone 18 Vector Frame with Live Demo Inside */}
        <div className="relative flex items-center justify-center">
          {/* Subtle decorative studio rings behind the phone */}
          <div className="absolute w-[520px] h-[520px] rounded-full border border-dashed border-[#b5e8c5]/[0.08] pointer-events-none" />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-[#C49A45]/[0.08] pointer-events-none" />

          <IPhone18Mockup
            scrollContainerRef={scrollContainerRef}
            effectsOverlayRef={effectsOverlayRef}
            lockScroll={lockScroll}
          >
            {children}
          </IPhone18Mockup>
        </div>
      </div>
    </div>
  );
}
