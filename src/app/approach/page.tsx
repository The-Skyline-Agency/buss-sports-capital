import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Cinematic from "@/components/Cinematic";
import { Eyebrow } from "@/components/ui";
import { ClosingCta, PageHero } from "@/components/blocks";
import { PRINCIPLES } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Approach | Buss Sports Capital",
  description: "Explore our approach to sports investment, operational expertise, strategic partnerships and long-term organizational value.",
};

export default function ApproachPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our Approach"
        index="02"
        title="More Than Capital."
        intro="We believe the strength of a sports organization is measured not only by its financial performance, but also by its leadership, culture, competitive foundations and relationship with its community. Our approach brings an operator’s perspective to investment, informed by years of experience inside professional sports."
      />

      <section data-header="light" className="bg-paper pb-24 md:pb-36">
        <div className="container-x">
          <Cinematic variant="pitch" caption="An operator’s perspective" className="aspect-[4/5] rounded-sm sm:aspect-[16/9] md:aspect-[21/9]" />
        </div>
      </section>

      <section data-header="light" className="bg-white py-24 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <Eyebrow>Principles</Eyebrow>
              <h2 className="display display-md mt-8" data-split="scroll">
                How we invest
              </h2>
            </div>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="py-10 first:pt-0 md:py-14" data-reveal>
                <div className="hairline mb-10 md:mb-14" data-line />
                <div>
                  <div>
                    <h3 className="display text-3xl tracking-[-0.03em] md:text-5xl">{p.title}</h3>
                    <p className="mt-6 text-[17px] leading-relaxed text-mute">{p.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta
        title="Investing in the Future of Sports"
        text="We welcome conversations with ownership groups, strategic partners and industry leaders who share our long-term vision."
        actions={[
          { href: "/investments", label: "Explore Investment Opportunities" },
          { href: "/contact", label: "Connect With Us" },
        ]}
      />
    </PageShell>
  );
}
