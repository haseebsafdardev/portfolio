import { ArrowUpRight, Code2, Database, Layers3, PlugZap, Server, Smartphone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { usePortfolio } from "@/hooks/use-portfolio";

const SERVICE_ICONS = [Smartphone, Code2, Server, Layers3, PlugZap, Database];

export function ServicesSection() {
  const { services } = usePortfolio();
  return (
      <section id="services" aria-labelledby="services-title" className="scroll-mt-24 border-y border-border bg-surface/50 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] sm:mb-14">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">
              <span aria-hidden className="h-px w-8 bg-primary" /> My services
            </p>
            <h2 id="services-title" className="text-4xl font-bold leading-tight tracking-normal sm:text-5xl">What I <span className="text-gradient">offer.</span></h2>
          </div>
          <div className="max-w-lg lg:justify-self-end">
            <p className="text-base leading-relaxed text-muted-foreground">From your first screen to the data behind it. Android, web and backend development built around your product.</p>
            <Button asChild variant="link" className="mt-3 h-auto px-0 text-primary">
              <Link to="/contact">Let's talk about your project <ArrowUpRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </Reveal>
        <div className="grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length] ?? Code2;
            const warm = i % 2 === 1;
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.06} className="h-full">
                <article className={`group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card p-6 transition-[transform,border-color,background-color] duration-300 motion-safe:hover:-translate-y-1 sm:p-7 ${warm ? "hover:border-highlight/60" : "hover:border-primary/60"}`}>
                  <div className="flex items-start justify-between gap-4">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-lg transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 ${warm ? "bg-highlight/10 text-highlight" : "bg-primary/10 text-primary"}`}>
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <span aria-hidden className="font-mono text-sm text-muted-foreground/60">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-7 break-words font-display text-xl font-bold tracking-normal">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <div aria-hidden className={`mt-7 h-0.5 w-10 origin-left transition-transform duration-300 motion-safe:group-hover:scale-x-[2] ${warm ? "bg-highlight" : "bg-primary"}`} />
                </article>
              </Reveal>
            );
          })}
        </div>
        </div>
      </section>

  );
}
