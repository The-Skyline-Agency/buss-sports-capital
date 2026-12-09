"use client";

import { ViewTransition, useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Wraps every page:
 *  - React <ViewTransition> maps the "page" navigation type to the curtain animation in globals.css
 *  - a single GSAP context drives the declarative data-attribute animations below
 *
 *  data-split="load" | "scroll"  → masked line reveal
 *  data-reveal                    → fade up on scroll
 *  data-parallax                  → vertical drift inside its (overflow-hidden) parent
 *  data-clip                      → frame wipes open on scroll
 *  data-scrub                     → words fill from grey to full as you scroll
 *  data-line                      → hairline draws from the left
 */
export default function PageShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const splits: SplitText[] = [];
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => (el.style.visibility = "visible"));
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Masked line reveals
        root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          const onLoad = el.dataset.split === "load";
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit(self) {
              el.style.visibility = "visible";
              self.masks?.forEach((m) => m.classList.add("split-mask"));
              return gsap.from(self.lines, {
                yPercent: 115,
                duration: 1.3,
                ease: "expo.out",
                stagger: 0.09,
                delay: onLoad ? 0.35 : 0,
                scrollTrigger: onLoad ? undefined : { trigger: el, start: "top 88%" },
              });
            },
          });
          splits.push(split);
        });

        // Word scrub (editorial statements)
        root.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
          const split = SplitText.create(el, { type: "words", autoSplit: true });
          splits.push(split);
          gsap.fromTo(
            split.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        });

        // Word fill — text "appears" word by word when the pointer enters its section
        // (on touch screens, where there is no pointer, it plays as the section scrolls into view)
        root.querySelectorAll<HTMLElement>("[data-fill]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          splits.push(split);
          gsap.set(split.words, { opacity: 0.14 });
          let played = false;
          const play = () => {
            if (played) return;
            played = true;
            gsap.to(split.words, { opacity: 1, duration: 0.7, ease: "power2.out", stagger: 0.07 });
          };
          const zone = el.closest("section") ?? el;
          if (window.matchMedia("(hover: hover)").matches) {
            zone.addEventListener("pointerenter", play);
            // pointer already resting inside the section when it scrolls under it
            ScrollTrigger.create({ trigger: zone, start: "top 50%", onEnter: () => zone.matches(":hover") && play() });
          } else {
            ScrollTrigger.create({ trigger: el, start: "top 70%", once: true, onEnter: play });
          }
          cleanups.push(() => zone.removeEventListener("pointerenter", play));
        });

        // Fade-up reveals, batched so groups cascade
        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
        gsap.set(reveals, { autoAlpha: 0, y: 28 });
        ScrollTrigger.batch(reveals, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, overwrite: true }),
        });

        // Parallax layers
        gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // Frame wipes
        // Unfold — cards in a [data-unfold-group] swing open on a right-edge hinge,
        // right-most first, like a folded strip opening from right to left
        gsap.utils.toArray<HTMLElement>("[data-unfold-group]", root).forEach((group) => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-unfold]", group);
          // side by side → right-most first; stacked (phones) → top first, so the visible card opens first
          const sideBySide = cards.length > 1 && Math.abs(cards[0].offsetTop - cards[1].offsetTop) < 4;
          if (sideBySide) cards.reverse();
          gsap.set(group, { perspective: 1600 });
          gsap
            .timeline({ scrollTrigger: { trigger: group, start: "top 75%", once: true } })
            .fromTo(
              cards,
              { rotateY: -92, opacity: 0, transformOrigin: "100% 50%" },
              { rotateY: 0, opacity: 1, duration: 1.3, ease: "expo.out", stagger: 0.28 },
            )
            .fromTo(
              cards.map((c) => c.querySelector("img")),
              { scale: 1.25 },
              { scale: 1, duration: 1.6, ease: "expo.out", stagger: 0.28 },
              0,
            );
        });

        gsap.utils.toArray<HTMLElement>("[data-clip]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(18% 8% 18% 8%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 },
            },
          );
        });

        // Hairlines
        gsap.utils.toArray<HTMLElement>("[data-line]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 92%" } },
          );
        });
      });
    }, root);

    // Layout can shift once web fonts land
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      cleanups.forEach((fn) => fn());
      splits.forEach((s) => s.revert());
      ctx.revert();
    };
  }, []);

  return (
    <ViewTransition enter={{ page: "page-in", default: "none" }} exit={{ page: "page-out", default: "none" }} default="none">
      <main ref={ref} className="relative">
        {children}
      </main>
    </ViewTransition>
  );
}
