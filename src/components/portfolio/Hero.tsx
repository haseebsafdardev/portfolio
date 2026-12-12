import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortfolio, RESUME_FILENAME } from "@/hooks/use-portfolio";
import { Magnetic, Typewriter } from "./Motion";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const { profile } = usePortfolio();
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-hero" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 min-w-0 lg:order-1">
          <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success" />
              <span className="relative h-2 w-2 rounded-full bg-success" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.p variants={item} className="mt-6 font-mono text-sm text-muted-foreground">
            Hi, I'm
          </motion.p>
          <motion.h1 variants={item} className="mt-2 break-words text-[length:clamp(1.7rem,8.4vw,2.6rem)] font-extrabold leading-[0.95] sm:text-5xl md:text-6xl lg:text-[3.2rem]">
            <span className="text-gradient">{first}</span>
            <br />
            <span>{rest.join(" ")}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 font-display text-xl font-semibold sm:text-2xl">
            <Typewriter words={profile.roles} />
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild variant="hero" size="xl">
                <Link to="/projects">
                  View my work <ArrowRight />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="glass" size="xl">
                <a href={profile.resumeUrl} download={RESUME_FILENAME}>
                  <Download /> Download CV
                </a>
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" /> {profile.location}
            </span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span className="flex items-center gap-2">
              {[
                { href: profile.github, icon: Github, label: "GitHub" },
                { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-border transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 mx-auto w-full min-w-0 max-w-[300px] sm:max-w-[380px] lg:order-2"
        >
          <div className="group relative">
            <div aria-hidden className="absolute -inset-3 animate-spin-slow rounded-[2.5rem] opacity-60 blur-2xl ring-gradient transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative overflow-hidden rounded-[2.2rem] p-[2px]">
              <div aria-hidden className="absolute inset-[-50%] animate-spin-slow ring-gradient" />
              <div className="relative overflow-hidden rounded-[2.1rem] bg-background">
                <div aria-hidden className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-foreground/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />
                <img src={profile.photoUrl} alt={`Portrait of ${profile.name}`} width={1024} height={1280} fetchPriority="high" className="aspect-[4/5] w-full object-cover object-top" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent p-5 pt-16 transition-transform duration-500 group-hover:-translate-y-1">
                  <p className="truncate font-display text-base font-bold">{profile.name}</p>
                  <p className="text-sm text-primary">{profile.title}</p>
                  <span aria-hidden className="mt-2 block h-0.5 w-0 rounded-full bg-primary transition-all duration-500 group-hover:w-16" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 rounded-full border border-border lg:block"
      >
        <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-primary" />
      </motion.div>
    </section>
  );
}
