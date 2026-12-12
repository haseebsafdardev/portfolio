import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Award, Briefcase, Download, Eye, GraduationCap, HeartHandshake } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/portfolio/Motion";
import { Button } from "@/components/ui/button";
import { usePortfolio, RESUME_FILENAME } from "@/hooks/use-portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & Experience — Muhammad Haseeb Safdar" },
      {
        name: "description",
        content:
          "Experience at GameZay Tech and Developers Hub, Software Engineering studies, and Meta and DigiSkills certifications with certificate previews.",
      },
      { property: "og:title", content: "About Muhammad Haseeb Safdar" },
      { property: "og:description", content: "Experience timeline, education, skills and certifications." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const { profile, experience, education, skills, certifications, leadership } = usePortfolio();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 80%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <div className="pt-32">
      {/* Intro */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[320px_1fr]">
        <Reveal>
          <div className="relative mx-auto w-60 lg:w-full">
            <div aria-hidden className="absolute -inset-2 rounded-[2rem] opacity-60 blur-xl ring-gradient" />
            <img src={profile.photoUrl} alt={profile.name} className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">About me</p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">
              Engineer who cares about <span className="text-gradient">how it feels</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <a href={profile.resumeUrl} download={RESUME_FILENAME}>
                <Download /> Download resume
              </a>
            </Button>
            <Button asChild variant="glass" size="lg">
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                View PDF
              </a>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />
        <div ref={timelineRef} className="relative pl-10 sm:pl-14">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-border sm:left-[23px]" />
          <motion.div style={{ scaleY: line }} className="absolute bottom-0 left-[15px] top-0 w-px origin-top bg-gradient-to-b from-primary to-highlight sm:left-[23px]" />
          <div className="space-y-10">
            {experience.map((e, i) => (
              <Reveal key={`${e.company}-${i}`} delay={0.05}>
                <div className="relative">
                  <span className="absolute -left-10 top-6 grid h-8 w-8 place-items-center rounded-full border border-primary bg-background sm:-left-14 sm:h-12 sm:w-12">
                    <Briefcase className="h-3.5 w-3.5 text-primary sm:h-5 sm:w-5" />
                    {e.current && <span className="absolute inset-0 animate-pulse-ring rounded-full border border-primary" />}
                  </span>
                  <SpotlightCard className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-bold sm:text-2xl">{e.role}</h3>
                        <p className="text-primary">
                          {e.company} · <span className="text-muted-foreground">{e.location}</span>
                        </p>
                      </div>
                      <span className={`rounded-full px-3 py-1 font-mono text-xs ${e.current ? "bg-success/15 text-success" : "bg-secondary text-muted-foreground"}`}>
                        {e.period}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {e.bullets.filter(Boolean).map((b, j) => (
                        <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <SectionHeading eyebrow="Toolkit" title="Skills & technologies" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.06}>
              <SpotlightCard className="h-full p-6">
                <h3 className="font-display text-lg font-bold">{g.name}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.filter(Boolean).map((s, j) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.03 }}
                      whileHover={{ y: -3 }}
                      className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-primary hover:bg-primary/10 hover:text-primary"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education + certs */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-24 sm:pb-32 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Education" title="Studies" />
          <div className="space-y-4">
            {education.map((ed, i) => (
              <Reveal key={ed.school} delay={i * 0.08}>
                <SpotlightCard className="flex gap-4 p-6">
                  <GraduationCap className="h-6 w-6 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold">{ed.degree}</h3>
                    <p className="text-sm text-foreground">{ed.school}</p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {ed.period} · {ed.location}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Certifications" title="Credentials" />
          <div className="space-y-4">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08}>
                <SpotlightCard className="flex items-start gap-4 p-5">
                  <Award className="h-6 w-6 shrink-0 text-highlight" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{c.name}</h3>
                    <p className="font-mono text-xs text-muted-foreground">
                      {c.issuer} · {c.year}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm"><Eye /> View certificate</Button>
                        </DialogTrigger>
                        <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-lg p-4 sm:p-6">
                          <DialogHeader className="pr-6">
                            <DialogTitle>{c.certificateName}</DialogTitle>
                            <DialogDescription>{c.issuer} · {c.year}</DialogDescription>
                          </DialogHeader>
                          <img src={c.imageUrl} alt={`${c.certificateName} certificate awarded to Muhammad Haseeb Safdar`} className="max-h-[60dvh] w-full rounded-md object-contain" />
                        </DialogContent>
                      </Dialog>
                      {c.url && <Button asChild variant="link" size="sm" className="px-0"><a href={c.url} target="_blank" rel="noreferrer">Verify</a></Button>}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <SectionHeading eyebrow="Beyond code" title="Leadership & community" />
        <div className="grid gap-4 md:grid-cols-2">
          {leadership.filter(Boolean).map((l, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <SpotlightCard className="flex gap-4 p-6">
                <HeartHandshake className="h-6 w-6 shrink-0 text-primary" />
                <p className="text-muted-foreground">{l}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
