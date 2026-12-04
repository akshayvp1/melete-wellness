"use client";

import { useState } from "react";
import { Container } from "@/components/shared/container";
import { CATEGORIES, type CategoryId } from "@/content/internship";
import { cn } from "@/lib/utils";

interface CategoryTabsProps {
  /** Server-rendered content for each programme track. */
  panels: Record<CategoryId, React.ReactNode>;
}

/** Track selector (Clinical / Organizational / School / Child) and the active panel. */
export function CategoryTabs({ panels }: CategoryTabsProps) {
  const [active, setActive] = useState<CategoryId>("clinical");

  return (
    <>
      <Container className="max-w-4xl pb-10 sm:pb-12">
        <div
          role="tablist"
          aria-label="Internship tracks"
          className="flex flex-wrap items-center justify-center gap-1 rounded-3xl bg-white p-2 shadow-sm ring-1 ring-black/5"
        >
          {CATEGORIES.map(({ id, label, icon: Icon }) => {
            const selected = active === id;
            return (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${id}`}
                onClick={() => setActive(id)}
                className={cn(
                  "flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  selected ? "bg-brand text-white" : "text-ink/70 hover:bg-brand-mist hover:text-ink"
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>
      </Container>

      <div id={`panel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`}>
        {panels[active]}
      </div>
    </>
  );
}
