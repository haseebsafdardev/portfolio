import type { Project } from "@/data/portfolio";

/** Kept apart from the demo components so cards can check for a demo without loading them. */
export function hasDemo(p: Project) {
  return p.demo !== "none" || !!p.liveUrl;
}
