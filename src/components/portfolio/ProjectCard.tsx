import { lazy, Suspense } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Github, MonitorPlay, Play, Smartphone } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { SpotlightCard } from "./Motion";
import { MetricBadges } from "./MetricBadges";
import { hasDemo } from "./demo-utils";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// Demos only load when a visitor opens one, keeping the home page light.
const ProjectDemo = lazy(() => import("./ProjectDemo").then((m) => ({ default: m.ProjectDemo })));

export function DemoDialog({ project, children }: { project: Project; children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto border-border bg-background">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{project.title}</DialogTitle>
          <DialogDescription>Interactive preview — try the controls.</DialogDescription>
        </DialogHeader>
        <div className="py-2">
          <Suspense fallback={<div className="grid h-72 place-items-center text-sm text-muted-foreground">Loading preview…</div>}>
            <ProjectDemo project={project} />
          </Suspense>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const mobile = project.categories.includes("Mobile");
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <SpotlightCard className="flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110">
            {mobile ? <Smartphone className="h-5 w-5" /> : <MonitorPlay className="h-5 w-5" />}
          </span>
          <div className="flex flex-wrap justify-end gap-1.5">
            {project.categories.map((c) => (
              <span key={c} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors duration-300 group-hover:border-primary/40 group-hover:text-foreground">
                {c}
              </span>
            ))}
          </div>
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold leading-tight transition-colors group-hover:text-primary">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-highlight">{project.tagline}</p>
        <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{project.summary}</p>
        <MetricBadges metrics={project.metrics.slice(0, 3)} className="mt-5" />
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 6).map((t) => (
            <span key={t} className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] text-secondary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/15 hover:text-primary">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <Button asChild size="sm" variant="hero">
            <Link to="/projects/$slug" params={{ slug: project.slug }}>
              Case study <ArrowUpRight />
            </Link>
          </Button>
          {hasDemo(project) && (
            <DemoDialog project={project}>
              <Button size="sm" variant="glass">
                <Play /> Live demo
              </Button>
            </DemoDialog>
          )}
          {project.repoUrl && (
            <Button asChild size="icon" variant="glass" className="h-8 w-8">
              <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label="GitHub repository">
                <Github />
              </a>
            </Button>
          )}
          {project.playUrl && (
            <Button asChild size="sm" variant="glass">
              <a href={project.playUrl} target="_blank" rel="noreferrer">
                Google Play
              </a>
            </Button>
          )}
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
