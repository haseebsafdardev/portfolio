import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ServicesSection } from "@/components/portfolio/ServicesSection";
import { Hero } from "@/components/portfolio/Hero";
import { CountUp, Marquee } from "@/components/portfolio/Motion";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { usePortfolio } from "@/hooks/use-portfolio";
import portrait from "@/assets/haseeb-portrait.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: portrait, fetchpriority: "high" }],
    meta: [
      { title: "Muhammad Haseeb Safdar — Android & Full-Stack Software Engineer" },
      {
        name: "description",
        content:
          "Software Engineer building Android apps with Kotlin & Jetpack Compose, React.js frontends and ASP.NET / Django REST backends. View projects, demos and download the CV.",
      },
      { property: "og:title", content: "Muhammad Haseeb Safdar — Software Engineer" },
      {
        property: "og:description",
        content: "Android, React.js and backend engineer. Interactive project demos, case studies and resume.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { stats, projects, skills } = usePortfolio();
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const allSkills = skills.flatMap((g) => g.items);
  const half = Math.ceil(allSkills.length / 2);

  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="group bg-card p-6 transition-colors duration-500 hover:bg-secondary sm:p-8">
              <CountUp value={s.value} className="inline-block origin-left font-display text-4xl font-extrabold text-gradient transition-transform duration-500 group-hover:scale-110 sm:text-5xl" />
              <p className="mt-2 text-sm text-muted-foreground transition-colors group-hover:text-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <ServicesSection />

      {/* Skills marquee */}
      <section className="space-y-3 pb-24 sm:pb-32">
        <Marquee items={allSkills.slice(0, half)} />
        <Marquee items={allSkills.slice(half)} reverse />
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured work"
            title={
              <>
                Things I've <span className="text-gradient">shipped</span>.
              </>
            }
            description="Try the live demos, read the architecture breakdowns, and copy the code."
          />
          <Reveal className="mb-12">
            <Button asChild variant="glass" size="lg">
              <Link to="/projects">
                All projects <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-10 text-center sm:p-16">
            <div aria-hidden className="absolute inset-0 bg-hero opacity-80" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-5xl">
                Have a product in mind? <span className="text-gradient">Let's build it.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
                Open to full-time roles, internships and freelance work in Android, web and backend.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild variant="hero" size="xl">
                  <Link to="/contact">
                    Start a conversation <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="glass" size="xl">
                  <Link to="/about">More about me</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
