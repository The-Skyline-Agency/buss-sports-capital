import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Cinematic from "@/components/Cinematic";
import { Eyebrow } from "@/components/ui";
import { ClosingCta, PageHero, Soft } from "@/components/blocks";
import { FOCUS_AREAS } from "@/content/site";

export const metadata: Metadata = {
  title: "Sports Investments & Portfolio | Buss Sports Capital",
  description: "Explore our focus on sports acquisitions, minority ownership, strategic partnerships and global investment opportunities.",
};

// NOTE: stake, date and advisory-board details await client confirmation (see copy doc checklist).
const PADRES_FACTS = [
  { label: "League", value: "Major League Baseball" },
  { label: "Market", value: "United States" },
  { label: "Joined", value: "August 2026" },
  { label: "Stake", value: "5%" },
];

export default function InvestmentsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Investments"
        index="03"
        size="lg"
        title={
          <>
            Investing in the
            <br />
            <Soft>Future of Sports</Soft>
          </>
        }
        intro="Buss Sports Capital pursues acquisitions, ownership interests and strategic partnerships across the global sports landscape. Our focus extends beyond any single sport or market to organizations and assets where long-term capital, industry knowledge and operational experience can contribute to sustainable growth."
      />

      <section data-header="light" className="bg-paper pb-24 md:pb-36">
        <div className="container-x">
          <Eyebrow>Areas of investment focus</Eyebrow>
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-ink/10 md:grid-cols-2">
            {FOCUS_AREAS.map((f) => (
              <article key={f.title} className="group flex min-h-[320px] flex-col justify-end gap-12 bg-paper p-8 transition-colors duration-700 hover:bg-ink hover:text-white md:p-12" data-reveal>
                <div>
                  <h2 className="display text-4xl tracking-[-0.035em] md:text-5xl">{f.title}</h2>
                  <p className="mt-6 max-w-md text-[16px] leading-relaxed text-mute transition-colors group-hover:text-white/60">{f.long}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-header="dark" className="grain relative overflow-hidden bg-ink py-24 text-white md:py-36">
        <div className="container-x relative">
          <Eyebrow index="01" className="text-white/70">
            Our Portfolio
          </Eyebrow>
          <h2 className="display display-xl mt-10" data-split="scroll">
            San Diego Padres
          </h2>

          <div className="mt-14 grid gap-12 md:grid-cols-12">
            <Cinematic src="/images/san-diego-padres.jpg" alt="San Diego Padres jersey and cap" caption="Major League Baseball · United States" className="aspect-[4/3] rounded-sm md:col-span-7" />
            <div className="flex flex-col justify-between gap-10 md:col-span-4 md:col-start-9">
              <p className="lede text-white/70" data-reveal>
                In August 2026, Buss Sports Capital joined the San Diego Padres ownership group, marking a significant milestone in the firm’s
                expansion into professional sports ownership beyond basketball. The firm holds a 5% stake, and through their participation on the
                ownership advisory board, Joey and Jesse Buss bring their experience in professional sports operations to support the franchise’s
                next chapter.
              </p>
              <dl className="grid grid-cols-2 gap-x-6">
                {PADRES_FACTS.map((f) => (
                  <div key={f.label} className="border-t border-white/15 py-5" data-reveal>
                    <dt className="eyebrow text-white/40">{f.label}</dt>
                    <dd className="display mt-2 text-xl tracking-[-0.02em] md:text-2xl">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        title={
          <>
            Building a New Chapter <Soft dark>in Sports Ownership</Soft>
          </>
        }
        text="We welcome conversations with ownership groups, strategic partners, sports organizations and industry leaders."
        actions={[{ href: "/contact", label: "Discuss an Opportunity" }]}
      />
    </PageShell>
  );
}
