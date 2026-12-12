import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Boxes, ChevronDown, Gauge, Network, Scale, Workflow } from "lucide-react";
import type { CaseStudy as CaseStudyT } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const SECTIONS: { key: keyof CaseStudyT; title: string; icon: typeof Boxes }[] = [
  { key: "architecture", title: "System architecture", icon: Boxes },
  { key: "state", title: "State management", icon: Workflow },
  { key: "api", title: "API integration", icon: Network },
  { key: "tradeoffs", title: "Key trade-offs", icon: Scale },
  { key: "performance", title: "Performance optimizations", icon: Gauge },
];

export function CaseStudy({ data }: { data: CaseStudyT }) {
  const [open, setOpen] = useState<keyof CaseStudyT | null>("architecture");
  return (
    <div className="space-y-3">
      {SECTIONS.filter((s) => data[s.key]).map((s, i) => {
        const isOpen = open === s.key;
        return (
          <motion.div
            key={s.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className={cn("overflow-hidden rounded-2xl border transition-colors", isOpen ? "border-primary/50 bg-card" : "border-border bg-card/60")}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : s.key)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 px-5 py-4 text-left"
            >
              <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors", isOpen ? "bg-primary text-primary-foreground" : "bg-secondary text-primary")}>
                <s.icon className="h-5 w-5" />
              </span>
              <span className="flex-1 font-display text-base font-bold sm:text-lg">{s.title}</span>
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="px-5 pb-5 pl-[4.75rem] text-sm leading-relaxed text-muted-foreground sm:text-base">{data[s.key]}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
