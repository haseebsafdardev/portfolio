import { motion } from "motion/react";
import { Moon, Sparkles, Sun } from "lucide-react";
import { THEMES, type ThemeId } from "@/lib/theme";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

const ICONS: Record<ThemeId, typeof Moon> = { midnight: Moon, vibrant: Sparkles, light: Sun };

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn("relative flex items-center gap-0.5 rounded-full border border-border bg-surface/70 p-1", className)}
    >
      {THEMES.map((t) => {
        const Icon = ICONS[t.id];
        const active = theme === t.id;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={t.label}
            title={t.label}
            onClick={() => setTheme(t.id)}
            className={cn(
              "relative grid h-7 w-7 place-items-center rounded-full transition-colors",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <Icon className="relative h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
