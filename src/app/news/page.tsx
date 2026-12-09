import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import NewsList from "@/components/NewsList";
import { ClosingCta, PageHero } from "@/components/blocks";

export const metadata: Metadata = {
  title: "News & Insights | Buss Sports Capital",
  description: "Read investment announcements, firm developments and media coverage from Buss Sports Capital.",
};

export default function NewsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="News & Insights"
        index="05"
        title="Beyond the Game"
        intro="Explore the latest developments, investment announcements, media coverage and perspectives from Buss Sports Capital as we pursue opportunities across the global sports industry."
      />

      <section data-header="light" className="bg-paper pb-24 md:pb-36">
        <div className="container-x">
          <NewsList />
        </div>
      </section>

      <ClosingCta
        title="Let’s Shape the Future of Sports."
        text="For media inquiries or general correspondence, please connect with us."
        actions={[{ href: "/contact", label: "Connect With Us" }]}
      />
    </PageShell>
  );
}
