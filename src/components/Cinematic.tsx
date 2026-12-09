/**
 * Art-directed, photography-ready frames.
 *
 * Each variant is a monochrome "stadium at night" composition built in CSS/SVG so the
 * site reads as finished before licensed photography arrives. To swap in a photo,
 * pass `src` — the frame keeps the same grading, grain and parallax.
 */
import Image from "next/image";
import type { ReactNode } from "react";

type Variant = "floodlights" | "pitch" | "bowl" | "portrait";

type Props = {
  variant?: Variant;
  src?: string;
  alt?: string;
  className?: string;
  caption?: string;
  initials?: string;
  children?: ReactNode;
  parallax?: boolean;
  /** wipe the frame open on scroll */
  clip?: boolean;
};

export default function Cinematic({
  variant = "floodlights",
  src,
  alt = "",
  className = "",
  caption,
  initials,
  children,
  parallax = true,
  clip = true,
}: Props) {
  const positioned = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  return (
    <figure className={`grain ${positioned} overflow-hidden bg-ink ${className}`} data-clip={clip ? "" : undefined}>
      <div className="absolute inset-[-8%_0]" data-parallax={parallax ? "" : undefined}>
        {src ? (
          <Image src={src} alt={alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
        ) : (
          <Art variant={variant} initials={initials} />
        )}
      </div>
      {/* cinematic grade */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
      {caption && (
        <figcaption className="eyebrow absolute bottom-5 left-5 z-[2] flex items-center gap-3 text-white/70">
          <span className="inline-block h-px w-6 bg-metal" aria-hidden />
          {caption}
        </figcaption>
      )}
      {children}
    </figure>
  );
}

function Art({ variant, initials }: { variant: Variant; initials?: string }) {
  if (variant === "pitch") return <Pitch />;
  if (variant === "bowl") return <Bowl />;
  if (variant === "portrait") return <Portrait initials={initials} />;
  return <Floodlights />;
}

function LightBank({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute grid grid-cols-6 gap-[3px] ${className}`} aria-hidden>
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className="size-[5px] rounded-[1px] bg-white shadow-[0_0_10px_3px_rgba(255,255,255,0.75)]" />
      ))}
    </div>
  );
}

function Floodlights() {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(180deg,#07090c_0%,#121821_45%,#1a2230_62%,#0b0f14_100%)]">
      {/* light haze around the towers */}
      <div className="absolute inset-0 bg-[radial-gradient(28%_38%_at_16%_20%,rgba(255,255,255,0.5),transparent_70%),radial-gradient(28%_38%_at_84%_20%,rgba(255,255,255,0.45),transparent_70%),radial-gradient(70%_40%_at_50%_70%,rgba(214,224,236,0.22),transparent_75%)]" />
      {/* beams onto the pitch */}
      <div className="absolute left-[16%] top-[20%] h-[120%] w-[46%] origin-top-left rotate-[-34deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16)_45%,transparent)] blur-2xl" />
      <div className="absolute right-[16%] top-[20%] h-[120%] w-[46%] origin-top-right rotate-[34deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14)_55%,transparent)] blur-2xl" />
      <LightBank className="left-[14%] top-[18%]" />
      <LightBank className="right-[14%] top-[18%]" />
      {/* towers */}
      <span className="absolute left-[calc(14%+30px)] top-[24%] h-[30%] w-px bg-gradient-to-b from-white/40 to-transparent" />
      <span className="absolute right-[calc(14%+30px)] top-[24%] h-[30%] w-px bg-gradient-to-b from-white/40 to-transparent" />
      {/* crowd tiers */}
      <div className="absolute inset-x-0 top-[40%] h-[26%] opacity-80 [background-image:radial-gradient(circle,rgba(255,255,255,0.7)_0.8px,transparent_1.3px)] [background-size:6px_5px] [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_75%,transparent)]" />
      {/* pitch */}
      <div className="absolute inset-x-[-25%] bottom-[-2%] h-[36%] origin-bottom [transform:perspective(520px)_rotateX(60deg)] bg-[repeating-linear-gradient(90deg,#26303c_0_70px,#1f2833_70px_140px)]">
        <div className="absolute inset-[10%_12%_0] border border-b-0 border-white/40" />
        <div className="absolute inset-y-[10%] left-1/2 w-px bg-white/40" />
        <div className="absolute left-1/2 top-[55%] size-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(255,255,255,0.12),transparent_70%)]" />
    </div>
  );
}

function Pitch() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_0%,#3a4350_0%,#0a0c10_75%)]">
      <div className="absolute inset-x-[-30%] bottom-[-10%] h-[90%] origin-bottom [transform:perspective(700px)_rotateX(64deg)] bg-[repeating-linear-gradient(0deg,#27313d_0_46px,#1f2832_46px_92px)]">
        <div className="absolute inset-[6%_14%] border-2 border-white/50" />
        <div className="absolute inset-x-[14%] top-1/2 h-0.5 bg-white/50" />
        <div className="absolute left-1/2 top-1/2 size-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/50" />
        <div className="absolute left-1/2 top-[6%] h-[16%] w-[36%] -translate-x-1/2 border-2 border-t-0 border-white/50" />
        <div className="absolute bottom-[6%] left-1/2 h-[16%] w-[36%] -translate-x-1/2 border-2 border-b-0 border-white/50" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink to-transparent" />
    </div>
  );
}

function Bowl() {
  const rings = Array.from({ length: 16 });
  return (
    <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_55%,#1d2530_0%,#0a0c10_75%)]">
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <radialGradient id="bowl-glow" cx="50%" cy="56%" r="40%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {rings.map((_, i) => (
          <ellipse
            key={i}
            cx="400"
            cy={290 - i * 6}
            rx={190 + i * 17}
            ry={70 + i * 9}
            fill="none"
            stroke="#fff"
            strokeOpacity={0.12 + (i % 3) * 0.06}
            strokeWidth="1.6"
            strokeDasharray="1.5 5"
          />
        ))}
        <ellipse cx="400" cy="292" rx="170" ry="60" fill="#2a2b2f" stroke="#fff" strokeOpacity="0.3" />
        <rect x="300" y="262" width="200" height="60" fill="none" stroke="#fff" strokeOpacity="0.25" />
        <ellipse cx="400" cy="292" rx="260" ry="140" fill="url(#bowl-glow)" />
      </svg>
    </div>
  );
}

function Portrait({ initials = "" }: { initials?: string }) {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_75%_10%,#2b323d_0%,#0a0c10_65%)]">
      <div className="absolute inset-0 grid place-items-center">
        <span className="display select-none text-[13vw] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.28)] md:text-[6vw]">
          {initials}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(50%_80%_at_50%_100%,rgba(255,255,255,0.08),transparent)]" />
    </div>
  );
}
