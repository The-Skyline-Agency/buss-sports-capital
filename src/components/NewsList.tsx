"use client";

import { useState } from "react";
import { Arrow } from "./ui";
import { NEWS, NEWS_CATEGORIES } from "@/content/site";

type Filter = "All" | (typeof NEWS_CATEGORIES)[number];

export default function NewsList() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = filter === "All" ? NEWS : NEWS.filter((n) => n.category === filter);

  return (
    <div>
      <div role="tablist" aria-label="Filter news" className="flex flex-wrap gap-2" data-reveal>
        {(["All", ...NEWS_CATEGORIES] as Filter[]).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={`h-10 rounded-full border px-5 text-[13px] font-medium transition-colors duration-300 ${
              filter === c ? "border-ink bg-ink text-white" : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-12">
        {items.length === 0 ? (
          <p className="border-t border-ink/10 py-16 text-[17px] text-mute">No published items in this category yet.</p>
        ) : (
          items.map((n) => (
            <a
              key={n.href}
              href={n.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-6 border-t border-ink/10 py-10 md:grid-cols-12 md:py-14"
            >
              <div className="md:col-span-3">
                <p className="eyebrow text-mute">{n.category}</p>
                <p className="display mt-3 text-2xl tracking-[-0.02em]">{n.source}</p>
                <p className="mt-1 text-sm text-mute">External media coverage</p>
              </div>
              <div className="md:col-span-7">
                <h2 className="display text-3xl tracking-[-0.03em] transition-transform duration-700 ease-expo group-hover:translate-x-2 md:text-5xl">
                  {n.title}
                </h2>
                <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-mute">{n.summary}</p>
                <p className="mt-6 text-[13px] font-semibold underline decoration-ink/30 underline-offset-4 group-hover:decoration-ink">{n.cta}</p>
              </div>
              <div className="md:col-span-2 md:justify-self-end">
                <span className="grid size-12 place-items-center rounded-full border border-ink/15 transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:bg-ink group-hover:text-white">
                  <Arrow className="size-4" />
                </span>
              </div>
            </a>
          ))
        )}
      </div>
    </div>
  );
}
