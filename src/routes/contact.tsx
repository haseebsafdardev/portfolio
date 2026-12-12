import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { CheckCircle2, Copy, Download, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/portfolio/Motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { usePortfolio, RESUME_FILENAME } from "@/hooks/use-portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Hire Muhammad Haseeb Safdar" },
      {
        name: "description",
        content: "Send a message, email or call Muhammad Haseeb Safdar. Download the resume or connect on GitHub and LinkedIn.",
      },
      { property: "og:title", content: "Contact Muhammad Haseeb Safdar" },
      { property: "og:description", content: "Quick connect: email, phone, LinkedIn, GitHub and resume download." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { profile } = usePortfolio();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [forwarded, setForwarded] = useState(false);
  const send = useServerFn(submitContact);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const input = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? "") || undefined,
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };
    const parsed = contactSchema.safeParse(input);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSending(true);
    let failed = false;
    try {
      const result = await send({ data: input });
      setForwarded(result.forwarded);
    } catch {
      failed = true;
    }
    setSending(false);
    if (failed) {
      toast.error("Couldn't send your message", { description: "Please try again or email me directly." });
      return;
    }
    form.reset();
    setSent(true);
    toast.success("Message saved", { description: "Thank you for reaching out." });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    toast.success("Email copied", { description: profile.email });
  };

  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
    { label: "LinkedIn", value: "devhaseebsafdar", href: profile.linkedin, icon: Linkedin },
    { label: "GitHub", value: profile.github.replace(/^https?:\/\/(www\.)?/, ""), href: profile.github, icon: Github },
  ];

  return (
    <div className="relative isolate pt-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-hero" />
      <div className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Contact</p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">
            Let's <span className="text-gradient">work together</span>.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Drop a message, or reach me instantly on any channel below.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <Reveal delay={0.1}>
            <SpotlightCard className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="sent" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-14 text-center">
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
                      <CheckCircle2 className="h-16 w-16 text-success" />
                    </motion.span>
                    <h2 className="mt-5 text-2xl font-bold">Message received</h2>
                    <p className="mt-2 text-muted-foreground">{forwarded ? "Your message was saved and accepted by the email forwarding service." : "Your message was saved, but email forwarding could not be confirmed."}</p>
                    {!forwarded && <Button asChild variant="link" className="mt-3 h-auto whitespace-normal"><a href={`mailto:${profile.email}`}><Mail /> Email {profile.email} directly</a></Button>}
                    <Button variant="glass" className="mt-6" onClick={() => setSent(false)}>
                      Send another
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Your name" name="name" error={errors["name"]}>
                        <Input id="name" name="name" placeholder="Jane Doe" maxLength={100} autoComplete="name" className="h-11 rounded-xl" />
                      </Field>
                      <Field label="Email" name="email" error={errors["email"]}>
                        <Input id="email" name="email" type="email" placeholder="jane@company.com" maxLength={255} autoComplete="email" className="h-11 rounded-xl" />
                      </Field>
                    </div>
                    <Field label="Subject (optional)" name="subject" error={errors["subject"]}>
                      <Input id="subject" name="subject" placeholder="Android role at …" maxLength={150} className="h-11 rounded-xl" />
                    </Field>
                    <Field label="Message" name="message" error={errors["message"]}>
                      <Textarea id="message" name="message" rows={6} placeholder="Tell me about your project or role…" maxLength={2000} className="rounded-xl" />
                    </Field>
                    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                      <label htmlFor="website">Leave this empty</label>
                      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>
                    <Button type="submit" variant="hero" size="xl" disabled={sending} className="w-full sm:w-auto">
                      {sending ? <Loader2 className="animate-spin" /> : <Send />}
                      {sending ? "Sending…" : "Send message"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </Reveal>

          <div className="space-y-3">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={0.15 + i * 0.05}>
                <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-border bg-card/70 p-4 transition-all hover:-translate-y-0.5 hover:border-primary">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary transition-transform group-hover:rotate-[-8deg] group-hover:scale-110">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-muted-foreground">{c.label}</span>
                    <span className="block truncate font-medium">{c.value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.45} className="grid grid-cols-2 gap-3 pt-2">
              <Button variant="glass" size="lg" onClick={copyEmail}>
                <Copy /> Copy email
              </Button>
              <Button asChild variant="hero" size="lg">
                <a href={profile.resumeUrl} download={RESUME_FILENAME}>
                  <Download /> Resume
                </a>
              </Button>
            </Reveal>
            <Reveal delay={0.5}>
              <p className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" /> {profile.location}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs text-destructive">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
