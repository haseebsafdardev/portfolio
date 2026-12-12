import { motion } from "motion/react";
import { Gauge } from "lucide-react";
import type { Metric } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function MetricBadges({ metrics, size = "sm", className }: { metrics: Metric[]; size?: "sm" | "lg"; className?: string }) {
  if (!metrics.length) return null;
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {metrics.map((m, i) => (
        <motion.div
          key={`${m.label}-${i}`}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, type: "spring", stiffness: 300, damping: 22 }}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/10",
            size === "lg" ? "px-4 py-3" : "px-2.5 py-1.5",
          )}
        >
          <Gauge className={cn("shrink-0 text-primary", size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5")} />
          <span className="flex flex-col leading-tight">
            <span className={cn("font-display font-bold text-foreground", size === "lg" ? "text-lg" : "text-xs")}>{m.value}</span>
            <span className={cn("text-muted-foreground", size === "lg" ? "text-xs" : "text-[10px] uppercase tracking-wider")}>
              {m.label}
            </span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}
