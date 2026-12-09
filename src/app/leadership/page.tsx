import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Cinematic from "@/components/Cinematic";
import { Eyebrow } from "@/components/ui";
import { ClosingCta, PageHero } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Joey & Jesse Buss | Buss Sports Capital Leadership",
  description:
    "Meet the co-founders of Buss Sports Capital and learn about their experience in professional sports operations and executive leadership.",
};

const FOUNDERS = [
  {
    name: "Joey Buss",
    photo: "/images/joey-buss.jpg",
    role: "Co-Founder",
    bio: [
      "Joey Buss is the co-founder of Buss Sports Capital and a former Los Angeles Lakers executive who spent nearly two decades with the organization in leadership and basketball operations roles. His experience includes serving as an alternate governor and Vice President of Research and Development for the Lakers.",
      "During his tenure, Joey played a key role in overseeing the organization’s developmental-league affiliate, the South Bay Lakers, formerly the Los Angeles D-Fenders. Through this work, he gained extensive experience in player development, talent evaluation, organizational management and franchise operations.",
      "His background provides a firsthand understanding of the strategic and operational elements required to build competitive teams, develop talent and foster sustainable organizational success. At Buss Sports Capital, Joey brings this perspective to the firm’s broader sports investment and partnership strategy.",
    ],
  },
  {
    name: "Jesse Buss",
    photo: "/images/jesse-buss.avif",
    role: "Co-Founder",
    bio: [
      "Jesse Buss is the co-founder of Buss Sports Capital and a former Los Angeles Lakers executive who spent nearly two decades in the organization’s front office, most recently serving as Assistant General Manager and Director of Scouting.",
      "During his tenure, Jesse played an integral role in talent evaluation, player scouting, roster construction and basketball operations. His experience spans the identification and cultivation of talent at both the professional and developmental levels.",
      "His work within the Lakers organization informs a deep understanding of the strategic, operational and organizational foundations required to build competitive teams and sustain long-term success. At Buss Sports Capital, Jesse applies that expertise to investment opportunities across the broader sports landscape.",
    ],
  },
];

export default function LeadershipPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Leadership"
        index="04"
        size="lg"
        title="Experience That Spans Generations"
        intro="The leadership of Buss Sports Capital combines a multigenerational sports ownership legacy with firsthand experience in the day-to-day operations of a professional sports franchise. Joey and Jesse Buss bring complementary perspectives on organizational development, talent, competition and long-term value creation."
      />

      {FOUNDERS.map((f, i) => (
        <section key={f.name} data-header="light" className={`${i % 2 ? "bg-white" : "bg-paper"} py-24 md:py-32`}>
          <div className="container-x grid gap-12 md:grid-cols-12">
            <div className={`md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
              <div className="md:sticky md:top-28">
                <Cinematic src={f.photo} alt={f.name} className="aspect-[4/5] rounded-sm" />
              </div>
            </div>
            <div className={`md:col-span-6 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
              <Eyebrow index={`0${i + 1}`}>{f.role}</Eyebrow>
              <h2 className="display display-lg mt-8" data-split="scroll">
                {f.name}
              </h2>
              <div className="mt-10 space-y-6 text-[17px] leading-relaxed text-mute">
                {f.bio.map((p, j) => (
                  <p key={j} className={j === 0 ? "text-ink" : ""} data-reveal>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <ClosingCta
        title="More Than Capital."
        text="Our approach brings an operator’s perspective to investment, informed by years of experience inside professional sports."
        actions={[{ href: "/approach", label: "Learn About Our Approach" }]}
      />
    </PageShell>
  );
}
