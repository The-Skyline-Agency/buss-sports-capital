import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { Eyebrow } from "@/components/ui";
import { ClosingCta, PageHero, Soft } from "@/components/blocks";

export const metadata: Metadata = {
  title: "About Buss Sports Capital | Our Legacy & Mission",
  description: "Learn about the independent sports investment firm founded by Joey and Jesse Buss and its vision for the global sports industry.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Us"
        index="01"
        size="lg"
        title={
          <>
            A Legacy in Sports.
            <br />
            <Soft>A Vision Beyond the Game.</Soft>
          </>
        }
        intro="Buss Sports Capital is a sports investment firm founded by brothers Joey and Jesse Buss to pursue strategic acquisitions, ownership opportunities and partnerships across the global sports ecosystem. We bring together long-term capital, operational expertise and an understanding of the business, competition and culture that define professional sports."
      />

      <section data-header="light" className="bg-white py-24 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow index="02">Foundation</Eyebrow>
            <h2 className="display display-md mt-8" data-split="scroll">
              A foundation built through experience
            </h2>
          </div>
          <div className="space-y-6 text-[17px] leading-relaxed text-mute md:col-span-6 md:col-start-7">
            <p data-reveal>
              Growing up immersed in the business of basketball, Joey and Jesse learned firsthand from their father, legendary Los Angeles Lakers
              owner Jerry Buss, about franchise building, organizational leadership and the role sports organizations play in their communities.
              Each went on to spend nearly two decades working within the Lakers organization, developing expertise across basketball operations,
              player development, scouting, roster construction and organizational management.
            </p>
            <p className="text-ink" data-reveal>
              Their experience informs a philosophy that extends beyond basketball: build strong organizations, identify and develop talent, invest
              in infrastructure and cultivate cultures capable of sustaining success over time.
            </p>
          </div>
        </div>
      </section>

      <section data-header="dark" className="grain relative overflow-hidden bg-ink py-28 text-white md:py-40">
        <div className="container-x relative">
          <Eyebrow index="03" className="text-white/70">
            Our Mission
          </Eyebrow>
          <p className="display display-md mt-10 max-w-[26ch]" data-scrub>
            Buss Sports Capital exists to build and invest in the future of sports.
            <br />
            We combine strategic capital, operational expertise and a deep
            understanding of the sports business to identify opportunities, strengthen organizations and create lasting value.
          </p>
          <p className="lede mt-12 max-w-2xl text-white/60 md:ml-[50%]" data-reveal>
            Through thoughtful investment and collaborative partnerships, we aim to help shape the next generation of leading sports franchises and
            businesses around the world.
          </p>
        </div>
      </section>

      <section data-header="light" className="bg-paper py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <Eyebrow index="04">Independence</Eyebrow>
              <h2 className="display display-md mt-8" data-split="scroll">
                An independent firm.
                <br />
                <Soft>A global perspective.</Soft>
              </h2>
            </div>
            <p className="text-[17px] leading-relaxed text-mute md:col-span-5 md:col-start-8 md:self-end" data-reveal>
              Operating independently of the Buss Family Trust, Buss Sports Capital is focused on opportunities across the broader sports landscape.
              To support its acquisition strategy, the firm has partnered with CAA Evolution, with EM Securities serving as banking partner, bringing
              financial advisory and capital markets expertise to its investment efforts.
            </p>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-ink/10 md:mt-24 md:grid-cols-2">
            {[
              { name: "CAA Evolution", role: "Acquisition strategy partner" },
              { name: "EM Securities", role: "Banking partner" },
            ].map((p) => (
              <div key={p.name} className="flex flex-col justify-between gap-16 bg-paper p-8 md:p-12" data-reveal>
                <p className="eyebrow text-mute">{p.role}</p>
                <p className="display text-4xl tracking-[-0.03em] md:text-6xl">{p.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title="More Than Capital." text="Our approach brings an operator’s perspective to investment, informed by years of experience inside professional sports." actions={[{ href: "/approach", label: "Explore Our Approach" }]} />
    </PageShell>
  );
}
