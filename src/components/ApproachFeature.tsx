"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Cinematic from "./Cinematic";
import { Button } from "./ui";

gsap.registerPlugin(ScrollTrigger);

/**
 * Home "Our Approach" band: a dark inset panel with crosshair hairlines and a large media card
 * that opens up as the section scrolls in, headline set over its left edge.
 */
export default function ApproachFeature({ videoSrc, poster }: { videoSrc?: string; poster?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.matchMedia().add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // On desktop the media layer covers the whole panel; a clip-path reveals it as a card first.
        const CARD = "inset(16% 12% round 14px)";
        gsap.set("[data-af-media]", { clipPath: "inset(26% 26% round 36px)" });

        // One scrubbed pass: card grows in, then opens out to fill the whole panel —
        // finishing just before the panel reaches the centre of the screen, so it's complete when centred.
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top 90%", end: "center 58%", scrub: 0.35 },
            defaults: { ease: "none" },
          })
          // 1 · entry: card grows into place while the copy slides in
          .to("[data-af-media]", { clipPath: CARD, duration: 1 }, 0)
          .fromTo("[data-af-media-inner]", { scale: 1.35 }, { scale: 1.12, duration: 1 }, 0)
          .fromTo("[data-af-title]", { xPercent: -12 }, { xPercent: 0, duration: 1 }, 0)
          .fromTo("[data-af-side]", { xPercent: 18, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.8 }, 0.2)
          .fromTo("[data-af-vline]", { scaleY: 0 }, { scaleY: 1, duration: 0.8 }, 0)
          // 2 · expand: video opens out edge to edge
          .to("[data-af-media]", { clipPath: "inset(0% 0% round 0px)", duration: 1 }, 1)
          .to("[data-af-media-inner]", { scale: 1, duration: 1 }, 1)
          .to("[data-af-vline]", { opacity: 0, duration: 0.4 }, 1);
      });

      // Mobile: the video sits behind the whole block — it starts as an inset card and opens out to every edge
      gsap.matchMedia().add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top 90%", end: "top 15%", scrub: 0.35 },
            defaults: { ease: "none" },
          })
          .fromTo("[data-af-media]", { clipPath: "inset(10% 8% 45% round 14px)" }, { clipPath: "inset(0% 0% 0% round 0px)" }, 0)
          .fromTo("[data-af-media-inner]", { scale: 1.3 }, { scale: 1 }, 0)
          .fromTo("[data-af-title]", { y: 40 }, { y: 0 }, 0)
          .fromTo("[data-af-side]", { y: 60, opacity: 0 }, { y: 0, opacity: 1 }, 0.2);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} data-header="dark" className="relative overflow-hidden rounded-[15px] bg-charcoal text-white">
      {/* Vertical centre hairline */}
      <div data-af-vline className="pointer-events-none absolute inset-y-20 left-1/2 hidden w-px origin-top bg-white/15 md:block" aria-hidden />

      {/* These wrappers are static so the media layer anchors to the panel itself; the copy sits over it */}
      <div className="px-6 pb-12 pt-[38svh] md:p-0">
        <div className="md:h-[min(92svh,860px)]">
          {/* Media layer — fills the whole panel */}
          <div data-af-media className="absolute inset-0 overflow-hidden">
            <div data-af-media-inner className="absolute inset-0">
              {videoSrc ? (
                <video className="size-full object-cover" src={videoSrc} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-hidden />
              ) : (
                <Cinematic variant="pitch" className="absolute inset-0" clip={false} parallax={false} />
              )}
            </div>
            {/* scrims so the type reads on any footage */}
            <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink/60 via-ink/10 to-ink/55 md:block" />
            {/* phones: footage shows clean at the top, darkens under the copy */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/10 via-ink/60 via-40% to-ink/90 md:hidden" />
          </div>

          {/* Headline over the media's left edge */}
          <h2
            data-af-title
            className="display relative text-[clamp(2.4rem,5.2vw,5.6rem)] md:absolute md:left-12 md:top-1/2 md:mt-0 md:max-w-[62%] md:-translate-y-1/2 md:whitespace-nowrap"
          >
            More Than Capital.
            <br />
            A Perspective Earned
            <br />
            <span className="text-[#979797]">Through Experience.</span>
          </h2>

          {/* Supporting copy + CTA over the right edge */}
          <div data-af-side className="relative mt-8 flex flex-col gap-8 md:absolute md:right-12 md:top-1/2 md:mt-0 md:w-[min(30%,400px)] md:-translate-y-1/2">
            <p className="text-[15px] leading-relaxed text-white/80 md:text-[16px]">
              Successful sports organizations require more than financial investment. They require strong leadership, thoughtful decision-making,
              a competitive mindset and an understanding of the communities they represent. We combine firsthand operational expertise with a
              long-term investment philosophy and a commitment to shared success.
            </p>
            <div>
              <Button href="/approach" tone="dark">
                Our Approach
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
