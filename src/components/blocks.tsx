import type { ReactNode } from "react";
import { Button, Eyebrow } from "./ui";
import Logo from "./Logo";

/** Interior page opener — light ground, oversized editorial title. */
export function PageHero({
  eyebrow,
  index,
  title,
  intro,
  size = "xl",
}: {
  eyebrow: string;
  index: string;
  title: ReactNode;
  intro: ReactNode;
  /** "xl" for short titles, "lg" for two-sentence titles */
  size?: "xl" | "lg";
}) {
  return (
    <section data-header="light" className="bg-paper pb-16 pt-36 md:pb-24 md:pt-48">
      <div className="container-x">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h1 className={`display mt-8 ${size === "xl" ? "display-xl max-w-[14ch]" : "display-lg"}`} data-split="load">
          {title}
        </h1>
        <div className="mt-12 grid gap-8 md:mt-20 md:grid-cols-12">
          <div className="hairline md:col-span-12" data-line />
          <p className="lede text-mute md:col-span-6 md:col-start-7" data-reveal>
            {intro}
          </p>
        </div>
      </div>
    </section>
  );
}

/** Dark closing band with a single call to action. */
export function ClosingCta({
  title,
  text,
  actions,
}: {
  title: ReactNode;
  text?: ReactNode;
  actions: { href: string; label: string }[];
}) {
  return (
    <section data-header="dark" className="grain relative overflow-hidden bg-ink pb-10 pt-20 text-white md:pb-20 md:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_0%,rgba(179,165,136,0.14),transparent_70%)]" />
      <div className="container-x relative">
        <h2 className="display display-lg max-w-[16ch]" data-split="scroll">
          {title}
        </h2>
        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-12 md:gap-10">
          {text && (
            <p className="lede text-white/60 md:col-span-5" data-reveal>
              {text}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 md:col-span-6 md:col-start-7 md:justify-end md:self-end" data-reveal>
            {actions.map((a, i) => (
              <Button key={a.href} href={a.href} tone="dark" variant={i === 0 ? "solid" : "outline"}>
                {a.label}
              </Button>
            ))}
            {/* phones: brand mark sits beside the CTA (the footer drops it there) */}
            <Logo mono className="ml-auto h-[26px] w-auto text-white md:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Muted continuation for two-tone headlines. */
export function Soft({ children, dark }: { children: ReactNode; dark?: boolean }) {
  // Solid brand grey (not transparency) so lights behind the type never show through
  return <span className={dark ? "text-[#979797]" : "text-ink/35"}>{children}</span>;
}
