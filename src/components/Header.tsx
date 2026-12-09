"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import Logo from "./Logo";
import { TLink, Arrow } from "./ui";
import { NAV } from "@/content/site";

/**
 * Sections declare data-header="dark" when they sit on a dark ground; the header
 * reads what is underneath it and flips its colourway.
 */
export default function Header() {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Colourway + hide-on-scroll
  useEffect(() => {
    // Direction is decided on an accumulated distance, not per frame: iOS momentum scrolling and the
    // rubber-band bounce at the top/bottom produce tiny back-and-forth deltas that made the bar flicker.
    const THRESHOLD = 14;
    let anchorY = window.scrollY;
    let raf = 0;
    const sample = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(max, 0)); // ignore overscroll bounce
      const stack = document.elementsFromPoint(window.innerWidth / 2, 40);
      const section = stack.find((el) => !headerRef.current?.contains(el))?.closest<HTMLElement>("[data-header]");
      setDark(section?.dataset.header === "dark");
      setScrolled(y > 24);
      if (y < 240) {
        setHidden(false);
        anchorY = y;
      } else if (y - anchorY > THRESHOLD) {
        setHidden(true);
        anchorY = y;
      } else if (anchorY - y > THRESHOLD) {
        setHidden(false);
        anchorY = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sample);
    };
    sample();
    const t = setTimeout(sample, 1000); // after the page transition settles
    window.addEventListener("scroll", onScroll, { passive: true });
    // iOS fires resize as the URL bar collapses mid-scroll; only re-sample on real width changes
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      onScroll();
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  // Mobile overlay animation + scroll lock
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    document.documentElement.style.overflow = open ? "hidden" : "";
    const links = el.querySelectorAll("[data-menu-item]");
    if (open) {
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.inOut" });
      gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.05, delay: 0.3 });
    } else {
      gsap.to(el, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(el, { display: "none" });
        },
      });
    }
  }, [open]);

  // v2: once scrolled the bar is always dark grey (white logo/links), over light sections too
  const onDark = dark || open || scrolled;
  const fg = onDark ? "text-white" : "text-ink";
  // Phones get a near-solid bar: backdrop-blur on a fixed, translating element repaints and flickers on iOS
  const bg = scrolled && !open ? "bg-ink/95 lg:bg-ink/85 lg:backdrop-blur-xl" : "bg-transparent";

  return (
    <>
      <header
        ref={headerRef}
        style={{ viewTransitionName: "site-header" }}
        className={`fixed inset-x-0 top-0 z-50 transform-gpu transition-[transform,background-color,color] duration-500 ease-expo will-change-transform ${fg} ${bg} ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="container-x flex h-20 items-center justify-between gap-8">
          <TLink href="/" aria-label="Buss Sports Capital — Home" className="shrink-0" onClick={() => setOpen(false)}>
            {/* all-white logo on dark grounds, black & grey on light */}
            <Logo mono={onDark} className="h-[40px] w-auto md:h-[48px]" />
          </TLink>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV.slice(0, -1).map((item) => {
              const active = pathname === item.href;
              return (
                <TLink
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative px-3.5 py-2 text-[13px] font-medium"
                >
                  <span className={`transition-opacity duration-300 ${active ? "opacity-100" : "opacity-70 group-hover:opacity-100"}`}>
                    {item.label}
                  </span>
                  <span
                    className={`absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-metal transition-transform duration-500 ease-expo ${
                      active ? "scale-100" : "scale-0 group-hover:scale-100"
                    }`}
                  />
                </TLink>
              );
            })}
            <TLink
              href="/contact"
              className={`ml-4 inline-flex h-10 items-center gap-3 rounded-full border pl-5 pr-1.5 text-[13px] font-semibold transition-colors duration-300 ${
                onDark ? "border-white/30 hover:bg-white hover:text-ink" : "border-ink/20 hover:bg-ink hover:text-white"
              }`}
            >
              Contact Us
              <span className={`grid size-7 place-items-center rounded-full ${onDark ? "bg-white text-ink" : "bg-ink text-white"}`}>
                <Arrow className="size-3" />
              </span>
            </TLink>
          </nav>

          <button
            type="button"
            className="relative flex h-10 items-center gap-3 text-[13px] font-medium lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
            <span className="relative block h-2.5 w-6" aria-hidden>
              <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-expo ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-expo ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={overlayRef}
        className="grain fixed inset-0 z-40 hidden flex-col justify-between bg-ink px-5 pb-10 pt-28 text-white lg:hidden"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <nav aria-label="Mobile" className="flex flex-col" onClick={() => setOpen(false)}>
          {NAV.map((item) => (
            <div key={item.href} className="overflow-hidden border-b border-white/10">
              <TLink href={item.href} data-menu-item className="flex items-baseline justify-between py-3">
                <span className="display text-[2.6rem] sm:text-6xl">{item.label}</span>
              </TLink>
            </div>
          ))}
        </nav>
        <p className="max-w-xs text-sm text-white/50">
          A sports investment firm built on generations of experience, strategic vision and a commitment to the future of professional sports.
        </p>
      </div>
    </>
  );
}
