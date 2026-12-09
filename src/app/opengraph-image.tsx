import { ImageResponse } from "next/og";
import { MARK_PATHS, PRIMARY_WORDS, SECONDARY_WORDS } from "@/components/Logo";

export const alt = "Buss Sports Capital — Built on Legacy. Focused on the Future.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Inter Tight Bold as TTF (Satori can't read woff2) — same face as the site's display type. */
async function interTightBold() {
  const css = await (
    await fetch("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@700&text=BuiltonLegacy.FocusedtheFuture", {
      // an old UA makes Google Fonts serve TTF instead of woff2
      headers: { "User-Agent": "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1" },
    })
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("Inter Tight TTF not found");
  return (await fetch(url)).arrayBuffer();
}

export default async function Image() {
  const font = await interTightBold();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          // floodlight glow from the top right, fading into the site's ink
          background: "radial-gradient(circle at 82% 8%, #3a4250 0%, #1a212c 22%, #0d1117 48%, #0a0c10 70%)",
          color: "#fff",
          fontFamily: "Inter Tight",
        }}
      >

        {/* white logo */}
        <svg width={380} height={72} viewBox="0 0 487.66 92.25" fill="#fff">
          {MARK_PATHS.map((d, i) => (
            <path key={`m${i}`} d={d} />
          ))}
          <rect x="326.24" width="1.2" height="92.25" />
          {[...PRIMARY_WORDS, ...SECONDARY_WORDS].map((d, i) => (
            <path key={`w${i}`} d={d} />
          ))}
        </svg>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 0.98, letterSpacing: "-0.045em" }}>
          <span>Built on Legacy.</span>
          <span style={{ color: "#979797" }}>Focused on the Future.</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Inter Tight", data: font, weight: 700, style: "normal" }] },
  );
}
