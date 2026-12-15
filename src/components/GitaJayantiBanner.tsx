"use client";

import Link from "next/link";

// Wide "separate banner placement" strip (1920x320) for the Gita Jayanti &
// Mokshada Ekadashi announcement — sits directly below the homepage hero.
// Hidden below the 768px breakpoint since the mobile hero slide already
// carries the same announcement. Venue confirmed by the client (Dec 2026),
// so a live "Get directions" link is shown beneath it.
const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=12012+N+Interstate+35+Austin+TX+78753";

export default function GitaJayantiBanner() {
  return (
    <div className="hidden md:block w-full bg-navy">
      <Link href="/get-involved#events" className="block w-full">
        <div className="relative w-full" style={{ aspectRatio: "1920 / 320" }}>
          <picture>
            <source srcSet="/banners/gita-jayanti-banner.webp" type="image/webp" />
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/banners/gita-jayanti-banner.mp4"
              poster="/banners/gita-jayanti-banner.png"
              muted
              autoPlay
              loop
              playsInline
            />
          </picture>
        </div>
      </Link>
      <div className="bg-cream text-center py-2.5">
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-navy underline underline-offset-2 hover:text-gold"
        >
          Get directions →
        </a>
      </div>
    </div>
  );
}
