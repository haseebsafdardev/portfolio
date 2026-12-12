import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Command, Menu, X } from "lucide-react";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { ResumeMenu } from "./ResumeMenu";
import { usePortfolio } from "@/hooks/use-portfolio";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "My Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { profile } = usePortfolio();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 20);
    setHidden(y > 300 && y > prev && !open);
  });

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <motion.header
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"
    >
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 sm:px-4",
          scrolled ? "glass border-border shadow-[var(--shadow-card)]" : "border-transparent",
        )}
      >
        <Link to="/" className="group flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full font-display text-sm font-bold text-primary-foreground transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110">
            <span className="absolute inset-0 animate-spin-slow ring-gradient" />
            <span className="relative grid h-[30px] w-[30px] place-items-center rounded-full bg-background text-foreground">HS</span>
          </span>
          <span className="truncate font-display text-base font-bold tracking-tight">
            {profile.shortName}
            <span className="text-primary">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={cn(
                  "group relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive(l.to) ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive(l.to) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-secondary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative inline-block transition-transform duration-300 group-hover:-translate-y-0.5">{l.label}</span>
                {!isActive(l.to) && (
                  <span aria-hidden className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground lg:flex"
            aria-label="Open command menu"
          >
            <Command className="h-3.5 w-3.5" /> K
          </button>
          <ThemeSwitcher className="hidden sm:flex" />
          <ResumeMenu className="hidden sm:inline-flex" />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-3xl border border-border p-4 md:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l, i) => (
                <motion.li key={l.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-2xl px-4 py-3 font-display text-2xl font-semibold",
                      isActive(l.to) ? "bg-secondary text-primary" : "text-foreground",
                    )}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
              <ThemeSwitcher />
              <ResumeMenu onAction={() => setOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
