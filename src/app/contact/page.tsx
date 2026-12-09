import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ContactForm from "@/components/ContactForm";
import { Eyebrow } from "@/components/ui";
import { PageHero, Soft } from "@/components/blocks";
import { INQUIRY_TYPES } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Buss Sports Capital",
  description: "Connect with Buss Sports Capital regarding sports investment opportunities, strategic partnerships and media inquiries.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact Us"
        index="06"
        size="lg"
        title={
          <>
            Let’s Shape the
            <br />
            <Soft>Future of Sports.</Soft>
          </>
        }
        intro="We welcome conversations with ownership groups, strategic partners, sports organizations and industry leaders who share our long-term vision for the global sports landscape."
      />

      <section data-header="light" className="bg-paper pb-24 md:pb-36">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <aside className="md:col-span-4">
            <Eyebrow>How we can help</Eyebrow>
            <p className="mt-6 text-[17px] leading-relaxed text-mute" data-reveal>
              For investment opportunities, strategic partnerships, media inquiries or general correspondence, please connect with us using the
              form.
            </p>
            <ul className="mt-10">
              {INQUIRY_TYPES.map((t) => (
                <li key={t} className="border-t border-ink/10 py-4" data-reveal>
                  <span className="display text-xl tracking-[-0.02em]">{t}</span>
                </li>
              ))}
            </ul>
          </aside>
          <div className="md:col-span-7 md:col-start-6" data-reveal>
            <ContactForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
