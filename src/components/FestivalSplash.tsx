"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Turn the entry flyer on/off. To run it for a new event: drop the new
// poster into /public/splash/, update FLYER below, and set this to true.
const SPLASH_ENABLED = true;

const FLYER = {
  src: "/splash/gita-jayanti-poster.webp",
  alt: "Geeta Jayanti \u2014 Celebrating the Divine Message of the Bhagavad Gita, at ISKCON Austin. Sunday, December 20, 2026, 9:00 AM, at 12012 N Interstate 35, Austin, TX. Scan to RSVP.",
  width: 1055,
  height: 1491,
};

const AUTO_DISMISS_MS = 6000;

/**
 * Full-screen entry splash announcing the Gita Jayanti festival. Shown on
 * every visit (not gated by sessionStorage/localStorage) \u2014 visitors can
 * click/tap anywhere to dismiss it immediately, and it also auto-dismisses
 * on its own after a few seconds as a fallback.
 */
export default function FestivalSplash() {
  return SPLASH_ENABLED ? <Splash /> : null;
}

function Splash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => setVisible(false);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/90 backdrop-blur-sm p-4 sm:p-8 cursor-pointer animate-[fadeIn_0.3s_ease-out]"
      onClick={dismiss}
      role="button"
      tabIndex={0}
      aria-label="Click anywhere to enter the ISKCON Austin website"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") dismiss();
      }}
    >
      {/* Widths are capped against the viewport height too \u2014 this poster is
          tall, so on short screens the height is what limits it, not the width. */}
      <div className="relative w-full max-w-[min(24rem,44vh)] sm:max-w-[min(32rem,44vh)] text-center">
        <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
          <Image
            src={FLYER.src}
            alt={FLYER.alt}
            width={FLYER.width}
            height={FLYER.height}
            className="w-full h-auto"
            priority
          />
        </div>
        <p className="mt-5 text-white/80 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em]">
          Tap anywhere to enter the site
        </p>
      </div>
    </div>
  );
}
