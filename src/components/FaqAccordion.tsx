import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-md border transition-colors overflow-hidden",
              isOpen
                ? "border-primary/60 bg-[#221018] shadow-[0_12px_36px_-18px_rgba(225,29,72,0.4)]"
                : "border-rose-500/20 bg-[#1A1015] hover:border-rose-400/40",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
            >
              <span
                className={cn(
                  "font-display font-semibold transition-colors",
                  isOpen ? "text-rose-100" : "text-foreground",
                )}
              >
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-sm border transition-all",
                  isOpen
                    ? "border-primary bg-primary text-primary-foreground rotate-180"
                    : "border-rose-500/25 bg-[#120A0E] text-accent",
                )}
                aria-hidden="true"
              >
                <ChevronDown className="size-4" />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-rose-500/20 px-5 py-4 text-sm sm:text-base text-muted-foreground leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
