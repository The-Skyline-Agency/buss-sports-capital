import Image from "next/image";
import PageShell from "@/components/PageShell";
import StadiumScene from "@/components/StadiumScene";
import Cinematic from "@/components/Cinematic";
import { Button, Eyebrow, TLink, Arrow } from "@/components/ui";
import { Soft } from "@/components/blocks";
import PillarsScroll from "@/components/PillarsScroll";
import ApproachFeature from "@/components/ApproachFeature";
import VisionSection from "@/components/VisionSection";
import Logo from "@/components/Logo";
import { FOCUS_AREAS, NEWS } from "@/content/site";

export default function Home() {
  const featured = NEWS[0];

  return (
    <PageShell>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section data-header="dark" className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_40%,#141b26_0%,#0a0c10_70%)]" />
        <StadiumScene className="absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent via-40% to-ink/35" />
        {/* phones: solid floor under the copy so the stadium never sits behind the text */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-b from-transparent via-ink/80 via-45% to-ink md:hidden" />

        <div className="container-x relative z-[2] flex flex-1 flex-col pb-10 pt-32 md:pt-36">
          <div className="mt-auto">
            <h1 className="display text-[16vw] md:text-[clamp(2.6rem,6.2vw,7rem)]" data-split="load">
              {/* phones break after "on"; desktop keeps each sentence on one line */}
              <span className="max-md:block">Built on</span> Legacy.
              <br />
              <Soft dark>
                <span className="max-md:block">Focused on</span> the Future.
              </Soft>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 md:mt-14 md:grid-cols-12">
              {/* 1vw from tablet up; below that 1vw is unreadably small, so the base lede size applies */}
              <p className="lede text-white/70 md:col-span-5 md:text-[1vw]" data-reveal>
                Investing in the next generation of sports ownership through strategic partnerships, operational expertise and a long-term
                vision for the global sports industry.
              </p>
              <div className="flex flex-wrap items-end gap-3 md:col-span-6 md:col-start-7 md:justify-end" data-reveal>
                <Button href="/approach" tone="dark">
                  Our Approach
                </Button>
                <Button href="/contact" tone="dark" variant="outline">
                  Get in Touch
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pillars ──────────────────────────────────────── */}
      <section data-header="dark" className="bg-ink py-20 text-white md:py-28">
        <PillarsScroll videoSrc="/videos/pillars.mp4" poster="/videos/pillars-poster.jpg" />
      </section>

      {/* ── About preview ────────────────────────────────── */}
      <section data-header="light" className="bg-paper py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <Eyebrow index="01">About Us</Eyebrow>
              <h2 className="display display-lg mt-8" data-split="scroll">
                A Legacy in Sports.
                <br />
                <Soft>A Vision Beyond the Game.</Soft>
              </h2>
            </div>
            <div className="flex flex-col justify-end gap-8 md:col-span-4 md:col-start-9">
              <p className="text-[17px] leading-relaxed text-mute" data-reveal>
                Founded by Joey and Jesse Buss, Buss Sports Capital is an investment firm focused on acquiring, investing in, and building
                high-performing sports organizations and assets around the world. With nearly two decades of professional sports management
                experience each, the founders bring an ownership perspective shaped by generations of experience and a firsthand understanding
                of what makes sports organizations successful.
              </p>
              <div data-reveal>
                <Button href="/about">About Buss Sports Capital</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Investment focus ─────────────────────────────── */}
      <section data-header="dark" className="grain relative overflow-hidden bg-ink py-24 text-white md:py-36">
        <div className="container-x relative">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <Eyebrow index="02" className="text-white/70">
                Investment Focus
              </Eyebrow>
              <h2 className="display display-lg mt-8 max-md:text-[12.5vw]" data-split="scroll">
                Investing in the
                <br />
                <Soft dark>Future of Sports</Soft>
              </h2>
            </div>
            <p className="lede self-end text-white/60 md:col-span-4 md:col-start-9" data-reveal>
              We pursue opportunities that combine the enduring influence of sports with the potential for sustainable business growth.
            </p>
          </div>

          <ul className="group/list mt-16 md:mt-24">
            {FOCUS_AREAS.map((f) => (
              <li
                key={f.title}
                className="group relative"
                data-reveal
              >
                <div className="hairline text-white" data-line />
                {/* Dimming lives on the link, not the li: GSAP's reveal writes an inline opacity on the li */}
                <TLink
                  href="/investments"
                  className="relative isolate grid transition-opacity duration-500 md:group-hover/list:opacity-35 md:group-hover:!opacity-100 grid-cols-12 items-baseline gap-4 overflow-hidden py-8 md:px-6 md:py-12">
                  {/* White panel wipes up from the base line on hover; the row inverts to black on white */}
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 hidden origin-bottom scale-y-0 bg-white transition-transform duration-700 ease-expo group-hover:scale-y-100 md:block"
                  />
                  <span className="display col-span-12 text-[2rem] tracking-[-0.035em] transition-[translate,color] duration-700 ease-expo md:col-span-6 md:text-5xl md:group-hover:translate-x-6 md:group-hover:text-ink">
                    {f.title}
                  </span>
                  <span className="col-span-12 text-[15px] leading-relaxed text-white/55 transition-[translate,color] delay-75 duration-700 ease-expo md:col-span-4 md:col-start-auto md:group-hover:translate-x-3 md:group-hover:text-ink/70">
                    {f.short}
                  </span>
                  {/* arrow: under the copy, left-aligned on phones; last column on desktop */}
                  <span className="col-span-12 mt-2 justify-self-start md:col-span-2 md:mt-0 md:justify-self-end">
                    <span className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-all duration-700 ease-expo group-hover:-rotate-45 group-hover:scale-110 group-hover:border-ink group-hover:bg-ink md:size-12">
                      <Arrow className="size-4 rotate-45" />
                    </span>
                  </span>
                </TLink>
              </li>
            ))}
            <li className="hairline text-white" data-line aria-hidden />
          </ul>

          <div className="mt-12 flex justify-start md:justify-end" data-reveal>
            <Button href="/investments" tone="dark">
              Explore Our Investments
            </Button>
          </div>
        </div>
      </section>

      {/* ── Approach ─────────────────────────────────────── */}
      <section data-header="light" className="bg-white p-3 md:p-5">
        <ApproachFeature videoSrc="/videos/pillars.mp4" poster="/videos/pillars-poster.jpg" />
      </section>

      {/* ── Portfolio ────────────────────────────────────── */}
      <section data-header="light" className="bg-paper py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <Eyebrow index="04">Portfolio</Eyebrow>
              <h2 className="display display-lg mt-8" data-split="scroll">
                Building a New Chapter <Soft>in Sports Ownership</Soft>
              </h2>
            </div>
            <p className="lede self-end text-mute md:col-span-4 md:col-start-9" data-reveal>
              Our investments reflect our commitment to organizations with meaningful histories, strong communities and compelling
              opportunities for the future.
            </p>
          </div>

          <article className="mt-16 grid overflow-hidden rounded-sm bg-ink text-white md:mt-24 md:grid-cols-2" data-header="dark">
            <div className="flex flex-col justify-between gap-16 p-8 md:p-12 lg:p-16">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-white/50">Major League Baseball</p>
                <p className="eyebrow text-white/50">Portfolio</p>
              </div>
              <div>
                <h3 className="display text-5xl md:text-7xl" data-split="scroll">
                  San Diego Padres
                </h3>
                <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/60" data-reveal>
                  Buss Sports Capital’s investment in the San Diego Padres represents an important step in the firm’s expansion beyond basketball
                  and into the broader professional sports landscape.
                </p>
                <div className="mt-10" data-reveal>
                  <Button href="/investments" tone="dark">
                    View Our Investments
                  </Button>
                </div>
              </div>
            </div>
            <Cinematic src="/images/san-diego-padres.jpg" alt="San Diego Padres jersey and cap" className="min-h-[340px] md:min-h-[560px]" />
          </article>
        </div>
      </section>

      {/* ── Leadership ───────────────────────────────────── */}
      <section data-header="light" className="bg-paper pb-24 md:pb-36">
        <div className="container-x">
          <div className="hairline" data-line />
          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow index="05">Leadership</Eyebrow>
              <h2 className="display display-md mt-8" data-split="scroll">
                Experience That Spans Generations
              </h2>
              <p className="mt-8 text-[17px] leading-relaxed text-mute" data-reveal>
                Joey and Jesse Buss developed their own executive careers within the Los Angeles Lakers organization, gaining firsthand experience
                in franchise operations, player development, talent evaluation and organizational strategy. Today, that experience forms the
                foundation of Buss Sports Capital.
              </p>
              <div className="mt-10" data-reveal>
                <Button href="/leadership">Meet Our Founders</Button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-10 md:col-span-6 md:col-start-7 md:grid-cols-2 md:gap-5" data-unfold-group>
              {[
                { name: "Joey Buss", photo: "/images/joey-buss.jpg" },
                { name: "Jesse Buss", photo: "/images/jesse-buss.avif" },
              ].map((f) => (
                <TLink key={f.name} href="/leadership" className="group block" data-unfold>
                  <Cinematic src={f.photo} alt={f.name} className="aspect-[4/5] rounded-sm md:aspect-[3/4]" parallax={false} clip={false}>
                    {/* phones: name + role set on the photo, over a black-to-clear read gradient */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent md:hidden" />
                    <div className="absolute bottom-5 left-5 z-[2] flex flex-col gap-2 text-white md:hidden">
                      <p className="display text-3xl tracking-[-0.02em]">{f.name}</p>
                      <p className="eyebrow text-white/70">Co-Founder</p>
                    </div>
                  </Cinematic>
                  <div className="mt-4 hidden items-baseline justify-between gap-3 md:flex">
                    <p className="display text-2xl tracking-[-0.02em]">{f.name}</p>
                    <p className="eyebrow text-mute">Co-Founder</p>
                  </div>
                </TLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Vision ───────────────────────────────────────── */}
      <VisionSection />

      {/* ── News ─────────────────────────────────────────── */}
      <section data-header="light" className="bg-white py-24 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow index="07">News &amp; Insights</Eyebrow>
            {/* phones: one larger line; desktop: "Beyond / the Game" */}
            <h2 className="display display-lg mt-8 max-md:whitespace-nowrap max-md:text-[11.6vw]" data-split="scroll">
              <span className="md:block">Beyond</span> the Game
            </h2>
            <p className="mt-8 max-w-md text-[17px] leading-relaxed text-mute" data-reveal>
              The latest developments, investment announcements and perspectives from Buss Sports Capital.
            </p>
            <div className="mt-10" data-reveal>
              <Button href="/news">View Latest News</Button>
            </div>
          </div>

          <a
            href={featured.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative isolate flex min-h-[520px] flex-col justify-between gap-16 overflow-hidden rounded-sm bg-ink p-8 text-white md:col-span-6 md:col-start-7 md:p-12"
            data-reveal
          >
            <Image
              src="/images/news-espn-buss.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-10 object-cover object-[40%_30%] transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.04]"
            />
            {/* Dark scrim so the copy stays readable over the photo */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30" />
            <div className="flex items-center justify-between">
              <p className="eyebrow text-white/80">
                {featured.source} · {featured.category}
              </p>
              <span className="grid size-11 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-expo group-hover:rotate-45">
                <Arrow className="size-4" />
              </span>
            </div>
            <div>
              <h3 className="display text-3xl tracking-[-0.03em] md:text-5xl">{featured.title}</h3>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/75">{featured.summary}</p>
              <p className="mt-8 text-[13px] font-semibold underline decoration-white/40 underline-offset-4 group-hover:decoration-white">{featured.cta}</p>
            </div>
          </a>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section data-header="dark" className="grain relative overflow-hidden bg-ink pb-10 pt-20 text-white md:pb-20 md:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_85%_0%,rgba(179,165,136,0.16),transparent_70%)]" />
        <div className="container-x relative">
          <Eyebrow index="08" className="text-white/70">
            Contact
          </Eyebrow>
          <h2 className="display display-xl mt-10 max-w-[12ch]" data-split="scroll">
            Let’s Shape the <Soft dark>Future of Sports.</Soft>
          </h2>
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-10">
            <p className="lede text-white/60 md:col-span-5" data-reveal>
              We welcome conversations with ownership groups, strategic partners and industry leaders who share our long-term vision.
            </p>
            <div className="flex items-center justify-between gap-4 md:col-span-6 md:col-start-7 md:justify-self-end" data-reveal>
              <Button href="/contact" tone="dark">
                Connect With Us
              </Button>
              {/* phones: brand mark sits beside the CTA (the footer drops it there) */}
              <Logo mono className="h-[26px] w-auto text-white md:hidden" />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
