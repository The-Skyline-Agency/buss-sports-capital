import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Internal link that plays the page view transition. */
export function TLink(props: ComponentProps<typeof Link>) {
  return <Link transitionTypes={["page"]} {...props} />;
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M3 13 13 3M5.5 3H13v7.5" />
    </svg>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** Background the button sits on */
  tone?: "light" | "dark";
  variant?: "solid" | "outline";
  external?: boolean;
  className?: string;
};

export function Button({ href, children, tone = "light", variant = "solid", external, className = "" }: ButtonProps) {
  const solid =
    tone === "light"
      ? "bg-ink text-white hover:bg-charcoal"
      : "bg-white text-ink hover:bg-paper";
  const outline =
    tone === "light"
      ? "border border-ink/20 text-ink hover:border-ink"
      : "border border-white/25 text-white hover:border-white";
  const dot =
    variant === "solid"
      ? tone === "light"
        ? "bg-white text-ink"
        : "bg-ink text-white"
      : tone === "light"
        ? "bg-ink text-white"
        : "bg-white text-ink";

  const cls = `group inline-flex h-12 items-center gap-4 rounded-full pl-6 pr-1.5 text-[13px] font-semibold tracking-[0.01em] transition-colors duration-300 ${
    variant === "solid" ? solid : outline
  } ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <span className={`grid size-9 place-items-center rounded-full transition-transform duration-500 ease-expo group-hover:rotate-45 ${dot}`}>
        <Arrow className="size-3.5" />
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <TLink href={href} className={cls}>
      {inner}
    </TLink>
  );
}

/** Small uppercase label with a restrained metallic marker. */
/** Section label. `index` is still accepted by callers but no longer rendered (no numbers / dot by design). */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string; index?: string }) {
  return (
    <p className={`eyebrow ${className}`} data-reveal>
      {children}
    </p>
  );
}
