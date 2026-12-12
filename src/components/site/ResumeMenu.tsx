import { Link } from "@tanstack/react-router";
import { ChevronDown, Download, Eye, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePortfolio, RESUME_FILENAME } from "@/hooks/use-portfolio";
import { cn } from "@/lib/utils";

export function ResumeMenu({ className, align = "end", onAction }: { className?: string; align?: "start" | "end"; onAction?: () => void }) {
  const { profile } = usePortfolio();
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="hero" size="sm" className={cn("group", className)} aria-label="Resume options">
          <FileText /> Resume
          <ChevronDown className="transition-transform duration-300 group-data-[state=open]:rotate-180" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} sideOffset={8} className="w-52 rounded-xl p-1.5">
        <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2">
          <Link to="/resume" onClick={onAction}>
            <Eye /> View as PDF
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2">
          <a href={profile.resumeUrl} download={RESUME_FILENAME}>
            <Download /> Download PDF
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
