import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { usePortfolio } from "@/hooks/use-portfolio";
import { allTags, filterProjects, PROJECT_CATEGORIES } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects & Case Studies — Muhammad Haseeb Safdar" },
      {
        name: "description",
        content:
          "Filter Android, web, backend and data projects by category or technology. Interactive demos, architecture case studies and code highlights.",
      },
      { property: "og:title", content: "Projects by Muhammad Haseeb Safdar" },
      { property: "og:description", content: "Filterable showcase with live demos, case studies and metrics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

function Projects() {
  const { projects } = usePortfolio();
  const [category, setCategory] = useState("All");
  const [tag, setTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const tags = useMemo(() => allTags(projects), [projects]);
  const list = filterProjects(projects, { category, tag, query });
  const categories = ["All", ...PROJECT_CATEGORIES.filter((c) => projects.some((p) => p.categories.includes(c)))];

  const reset = () => {
    setCategory("All");
    setTag(null);
    setQuery("");
  };

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32 sm:pb-32">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Showcase</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">
          Projects & <span className="text-gradient">case studies</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Filter by platform or technology. Every project has a live interactive demo and an engineering breakdown.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="sticky top-20 z-30 mt-10">
        <div className="glass rounded-3xl border border-border p-3 sm:p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <LayoutGroup id="cats">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      category === c ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {category === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-primary" />}
                    <span className="relative">
                      {c}
                      <span className="ml-1.5 font-mono text-[10px] opacity-70">
                        {c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 sm:ml-auto sm:max-w-xs">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects…"
                aria-label="Search projects"
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>
          </div>
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(tag === t ? null : t)}
                className={cn(
                  "shrink-0 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                  tag === t ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing <span className="font-semibold text-foreground">{list.length}</span> of {projects.length}
        </span>
        {(category !== "All" || tag || query) && (
          <button type="button" onClick={reset} className="flex items-center gap-1 text-primary hover:underline">
            <X className="h-3.5 w-3.5" /> Clear filters
          </button>
        )}
      </div>

      <motion.div layout className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
      {!list.length && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center text-muted-foreground">
          No projects match those filters.
        </motion.p>
      )}
    </div>
  );
}
