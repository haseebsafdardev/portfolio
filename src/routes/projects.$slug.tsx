import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Sparkles } from "lucide-react";
import { usePortfolio } from "@/hooks/use-portfolio";
import { defaultContent } from "@/data/portfolio";
import { MetricBadges } from "@/components/portfolio/MetricBadges";
import { lazy, Suspense } from "react";
import { hasDemo } from "@/components/portfolio/demo-utils";
import { CaseStudy } from "@/components/portfolio/CaseStudy";
import { CodeShowcase } from "@/components/portfolio/CodeShowcase";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";

const ProjectDemo = lazy(() => import("@/components/portfolio/ProjectDemo").then((m) => ({ default: m.ProjectDemo })));

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = defaultContent.projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { title: project.title, summary: project.summary };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Case Study · Muhammad Haseeb Safdar` },
          { name: "description", content: loaderData.summary },
          { property: "og:title", content: `${loaderData.title} — Case Study` },
          { property: "og:description", content: loaderData.summary },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Project unavailable" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 pb-24 pt-40 text-center">
      <h1 className="text-4xl font-bold">Project not found</h1>
      <Button asChild variant="hero" className="mt-6">
        <Link to="/projects">Back to projects</Link>
      </Button>
    </div>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const { projects } = usePortfolio();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = projects[idx];
  if (!project) return null;
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="pb-24 pt-28 sm:pb-32">
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-hero" />
        <div className="mx-auto max-w-6xl px-6 py-10">
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.categories.map((c) => (
                <span key={c} className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                  {c}
                </span>
              ))}
              {project.year && <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">{project.year}</span>}
            </div>
            <h1 className="mt-4 text-4xl font-extrabold sm:text-6xl">{project.title}</h1>
            <p className="mt-2 text-lg font-medium text-highlight">{project.tagline}</p>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button asChild variant="hero" size="lg">
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink /> Open live site
                  </a>
                </Button>
              )}
              {project.playUrl && (
                <Button asChild variant="hero" size="lg">
                  <a href={project.playUrl} target="_blank" rel="noreferrer">
                    <ExternalLink /> Get it on Google Play
                  </a>
                </Button>
              )}
              {project.repoUrl && (
                <Button asChild variant="glass" size="lg">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    <Github /> GitHub
                  </a>
                </Button>
              )}
            </div>
          </motion.div>
          <MetricBadges metrics={project.metrics} size="lg" className="mt-10" />
        </div>
      </section>

      {hasDemo(project) && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="Interactive demo" title="Try it right here" />
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <Reveal>
              <Suspense fallback={<div className="grid h-72 place-items-center text-sm text-muted-foreground">Loading preview…</div>}>
                <ProjectDemo project={project} />
              </Suspense>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="font-display text-2xl font-bold">Feature highlights</h3>
              <ul className="mt-5 space-y-3">
                {project.highlights.filter(Boolean).map((h, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-3 rounded-2xl border border-border bg-card/60 p-4 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {h}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span key={t} className="rounded-md bg-secondary px-2 py-1 font-mono text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-6 py-16">
        <SectionHeading eyebrow="Case study" title="Architecture & engineering decisions" />
        <CaseStudy data={project.caseStudy} />
      </section>

      {project.snippets.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading eyebrow="Code highlights" title="Key components, up close" description="Real patterns used in the build — copy any snippet with one click." />
          <CodeShowcase snippets={project.snippets} />
        </section>
      )}

      {next && next.slug !== project.slug && (
        <section className="mx-auto max-w-6xl px-6 pt-10">
          <Link to="/projects/$slug" params={{ slug: next.slug }} className="group block rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary sm:p-12">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Next project</p>
            <div className="mt-2 flex items-center justify-between gap-4">
              <h2 className="text-3xl font-bold transition-colors group-hover:text-primary sm:text-5xl">{next.title}</h2>
              <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-2" />
            </div>
          </Link>
        </section>
      )}
    </div>
  );
}
