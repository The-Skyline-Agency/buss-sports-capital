"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Cinematic from "./Cinematic";
import { Eyebrow } from "./ui";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Home "Vision" band. On entry the stadium floodlights switch on hard (with a flicker),
 * then dim as the headline arrives; "Sports Starts Here." lands letter by letter.
 */
export default function VisionSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let split: SplitText | undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-v-dim]", { opacity: 0.55 });
        gsap.set("[data-v-flare]", { opacity: 0.3 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        split = SplitText.create("[data-v-l2]", { type: "chars" });

        // dark stadium, copy hidden
        gsap.set("[data-v-dim]", { opacity: 0.9 });
        gsap.set("[data-v-flare]", { opacity: 0 });
        gsap.set("[data-v-l1]", { yPercent: 115 });
        gsap.set(split.chars, { opacity: 0, yPercent: 70, rotateX: -80, scale: 1.35, filter: "blur(14px)", transformOrigin: "50% 100%" });
        gsap.set(["[data-v-eyebrow]", "[data-v-p]"], { opacity: 0, y: 24 });

        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 55%", once: true } });

        // 1 · lights switch on — a short flicker, then full blast
        tl.to("[data-v-flare]", {
          keyframes: [
            { opacity: 0.7, duration: 0.06 },
            { opacity: 0.1, duration: 0.08 },
            { opacity: 0.9, duration: 0.05 },
            { opacity: 0.3, duration: 0.1 },
            { opacity: 1, duration: 0.25 },
          ],
          ease: "none",
        })
          .to("[data-v-dim]", { opacity: 0.08, duration: 0.5, ease: "power2.out" }, 0.05)
          // 2 · hold at full brightness
          .addLabel("dim", "+=0.55")
          // 3 · lights come down as the headline enters
          .to("[data-v-flare]", { opacity: 0.28, duration: 1.4, ease: "power2.inOut" }, "dim")
          .to("[data-v-dim]", { opacity: 0.58, duration: 1.4, ease: "power2.inOut" }, "dim")
          .to("[data-v-eyebrow]", { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" }, "dim")
          .to("[data-v-l1]", { yPercent: 0, duration: 1.1, ease: "expo.out" }, "dim+=0.15")
          // 4 · "Sports Starts Here." — letters flip up out of a blur, from the centre outwards
          .to(
            split.chars,
            {
              opacity: 1,
              yPercent: 0,
              rotateX: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 1.2,
              ease: "expo.out",
              stagger: { each: 0.035, from: "center" },
            },
            "dim+=0.45",
          )
          // a floodlight glint sweeps across the line once it has landed
          .fromTo(
            split.chars,
            { textShadow: "0 0 0px rgba(255,255,255,0)" },
            {
              keyframes: [
                { textShadow: "0 0 28px rgba(255,255,255,0.9)", duration: 0.18 },
                { textShadow: "0 0 0px rgba(255,255,255,0)", duration: 0.5 },
              ],
              stagger: 0.03,
              ease: "power1.out",
            },
            ">-0.35",
          )
          .to("[data-v-p]", { opacity: 1, y: 0, duration: 1, ease: "expo.out" }, "dim+=1");
      });
    }, el);

    return () => {
      ctx.revert();
      split?.revert();
    };
  }, []);

  return (
    <section ref={root} data-header="dark" className="relative overflow-hidden bg-ink text-white">
      <Cinematic variant="floodlights" className="absolute inset-0" clip={false} parallax={false} />

      {/* Flare layer — the floodlights at full power (screen-blended over the scene) */}
      <div data-v-flare className="pointer-events-none absolute inset-0 mix-blend-screen" aria-hidden>
        <div className="absolute left-[14%] top-[13%] size-[46vw] max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.35)_18%,transparent_62%)]" />
        <div className="absolute right-[14%] top-[13%] size-[46vw] max-w-[760px] -translate-y-1/2 translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.35)_18%,transparent_62%)]" />
        <div className="absolute left-[14%] top-[13%] h-[140%] w-[40%] origin-top-left rotate-[-32deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.32)_45%,transparent)] blur-xl" />
        <div className="absolute right-[14%] top-[13%] h-[140%] w-[40%] origin-top-right rotate-[32deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3)_55%,transparent)] blur-xl" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_70%_at_50%_100%,rgba(255,255,255,0.3),transparent_70%)]" />
      </div>

      {/* Dimmer — raised and lowered to bring the house lights down */}
      <div data-v-dim className="pointer-events-none absolute inset-0 bg-ink opacity-55" aria-hidden />

      <div className="container-x relative z-[2] flex min-h-[90svh] flex-col items-center justify-center py-32 text-center">
        <div data-v-eyebrow>
          <Eyebrow className="text-white/70">Vision</Eyebrow>
        </div>
        <h2 className="display display-xl mt-10 max-w-[14ch]" style={{ perspective: "900px" }}>
          <span className="block overflow-hidden pb-[0.12em] mb-[-0.12em]">
            <span data-v-l1 className="block">
              The Next Era of
            </span>
          </span>
          <span data-v-l2 className="block">
            Sports Starts Here.
          </span>
        </h2>
        <p data-v-p className="lede mt-10 max-w-2xl text-white/70">
          Sports have the power to unite communities, transcend borders and create value across generations. We believe the future belongs to
          organizations that honor their heritage while embracing new opportunities.
        </p>
      </div>
    </section>
  );
}
