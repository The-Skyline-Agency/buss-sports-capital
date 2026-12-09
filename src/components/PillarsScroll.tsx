"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Cinematic from "./Cinematic";
import { PILLARS } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

/** Simple line glyphs, one per pillar */
const GLYPHS = [
  // Legacy — stacked tiers
  <g key="l">
    <path pathLength={1} d="M6 25h20" />
    <path pathLength={1} d="M8 20h16" />
    <path pathLength={1} d="M10 15h12" />
    <path pathLength={1} d="M12 10h8" />
  </g>,
  // Growth — rising line + arrow head
  <g key="g">
    <path pathLength={1} d="M5 25l7-7 5 4 10-12" />
    <path pathLength={1} d="M20 10h7v7" />
  </g>,
  // Partnership — interlocking rings
  <g key="p">
    <circle pathLength={1} cx="12" cy="16" r="7" />
    <circle pathLength={1} cx="20" cy="16" r="7" />
  </g>,
  // Vision — eye / aperture
  <g key="v">
    <path pathLength={1} d="M3 16s5-8.5 13-8.5S29 16 29 16s-5 8.5-13 8.5S3 16 3 16z" />
    <circle pathLength={1} cx="16" cy="16" r="3.5" />
  </g>,
];

type Props = {
  /** Sports footage for the sticky media panel. Until supplied, a cinematic placeholder shows. */
  videoSrc?: string;
  poster?: string;
};

export default function PillarsScroll({ videoSrc, poster }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-pillar]");

      // Track which card is centred → highlights the active card
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });

      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Each card swings in as it rises and swings out as it leaves — "rotating" through the stack
        cards.forEach((card) => {
          gsap
            .timeline({
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 },
            })
            .fromTo(
              card,
              { rotateX: -28, rotateZ: -4, yPercent: 18, opacity: 0.25, transformOrigin: "50% 100%" },
              { rotateX: 0, rotateZ: 0, yPercent: 0, opacity: 1, ease: "none", duration: 1 },
            )
            .to(card, { rotateX: 22, rotateZ: 3, yPercent: -10, opacity: 0.3, transformOrigin: "50% 0%", ease: "none", duration: 1 }, 1.15);
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="container-x grid gap-10 md:grid-cols-12 md:gap-8">
      {/* Sticky media panel */}
      <div className="md:col-span-7">
        <div className="relative overflow-hidden rounded-sm md:sticky md:top-24 md:h-[calc(100svh-8rem)]">
          {videoSrc ? (
            <video
              className="absolute inset-0 size-full object-cover"
              src={videoSrc}
              poster={poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
            />
          ) : (
            <Cinematic variant="floodlights" className="absolute inset-0" clip={false} parallax={false} />
          )}
          {/* keeps the aspect on mobile where the panel isn't sticky */}
          <div className="aspect-[4/3] md:hidden" />
        </div>
      </div>

      {/* Rotating cards */}
      <div className="md:col-span-5 md:py-[12vh]" style={{ perspective: "1400px" }}>
        <div className="flex flex-col gap-6 md:gap-[22vh]">
          {PILLARS.map((p, i) => (
            <article
              key={p.title}
              data-pillar
              data-active={active === i}
              className={`rounded-sm border p-8 transition-colors duration-700 md:p-10 ${
                active === i ? "border-white/25 bg-white/[0.06]" : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <span className="grid size-16 place-items-center rounded-[10px] border border-white/15">
                <svg
                  viewBox="0 0 32 32"
                  className={`pillar-glyph pillar-glyph--${["legacy", "growth", "partnership", "vision"][i]} size-8`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {GLYPHS[i]}
                </svg>
              </span>
              <h3 className="display mt-16 text-4xl tracking-[-0.035em] md:mt-24 md:text-6xl">{p.title}</h3>
              <div className="mt-6 h-px bg-white/15" />
              <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-white/65">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
