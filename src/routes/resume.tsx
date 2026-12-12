import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortfolio, RESUME_FILENAME, RESUME_URL } from "@/hooks/use-portfolio";

/** Pre-rendered pages of the bundled CV: images show on every phone and browser, PDFs inside a page do not. */
const RESUME_PAGES = ["/downloads/resume-page-1.webp", "/downloads/resume-page-2.webp"];

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Muhammad Haseeb Safdar" },
      { name: "description", content: "View or download the resume of Muhammad Haseeb Safdar, Android, React.js and backend engineer." },
      { property: "og:title", content: "Resume — Muhammad Haseeb Safdar" },
      { property: "og:description", content: "View or download the resume of Muhammad Haseeb Safdar." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  const { profile } = usePortfolio();
  const src = profile.resumeUrl;
  const isBundled = src === RESUME_URL;

  return (
    <section className="mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Resume<span className="text-primary">.</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.name} · {profile.title}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="glass" size="sm">
            <a href={src} target="_blank" rel="noreferrer">
              <ExternalLink /> Open in new tab
            </a>
          </Button>
          <Button asChild variant="hero" size="sm">
            <a href={src} download={RESUME_FILENAME}>
              <Download /> Download PDF
            </a>
          </Button>
        </div>
      </motion.div>

      {isBundled ? (
        <div className="mt-8 space-y-6">
          {RESUME_PAGES.map((page, i) => (
            <motion.figure
              key={page}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <img
                src={page}
                alt={`Resume of ${profile.name}, page ${i + 1} of ${RESUME_PAGES.length}`}
                width={1445}
                height={1870}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className="block h-auto w-full"
              />
            </motion.figure>
          ))}
        </div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
          >
            <iframe src={`${src}#view=FitH`} title={`Resume of ${profile.name}`} className="h-[78vh] min-h-[520px] w-full bg-card" />
          </motion.div>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            If the resume doesn't show here, use "Open in new tab" or "Download PDF".
          </p>
        </>
      )}
    </section>
  );
}
