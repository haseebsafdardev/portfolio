import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Briefcase, Code2, Copy, Download, FileText, Home, Mail, Palette, User } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { usePortfolio, RESUME_FILENAME } from "@/hooks/use-portfolio";
import { useTheme } from "./ThemeProvider";
import { THEMES } from "@/lib/theme";

export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return { open, setOpen };
}

export function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const navigate = useNavigate();
  const { profile, projects } = usePortfolio();
  const { setTheme } = useTheme();

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Jump to a page, project or action…" />
      <CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => run(() => navigate({ to: "/" }))}>
            <Home /> Home
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate({ to: "/about" }))}>
            <User /> About & experience
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate({ to: "/projects" }))}>
            <Briefcase /> Projects
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate({ to: "/contact" }))}>
            <Mail /> Contact
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Case studies">
          {projects.map((p) => (
            <CommandItem
              key={p.slug}
              value={`${p.title} ${p.tags.join(" ")}`}
              onSelect={() => run(() => navigate({ to: "/projects/$slug", params: { slug: p.slug } }))}
            >
              <Code2 /> {p.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() =>
              run(() => {
                const a = document.createElement("a");
                a.href = profile.resumeUrl;
                a.download = RESUME_FILENAME;
                a.click();
              })
            }
          >
            <Download /> Download resume
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate({ to: "/resume" }))}>
            <FileText /> View resume
          </CommandItem>
          <CommandItem
            onSelect={() =>
              run(() => {
                navigator.clipboard.writeText(profile.email);
                toast.success("Email copied", { description: profile.email });
              })
            }
          >
            <Copy /> Copy email address
          </CommandItem>
          {THEMES.map((t) => (
            <CommandItem key={t.id} onSelect={() => run(() => setTheme(t.id))}>
              <Palette /> Theme: {t.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
