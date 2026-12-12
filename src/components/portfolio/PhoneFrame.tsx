import type { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-[260px] rounded-[2.6rem] border border-border bg-foreground/90 p-2.5 shadow-glow transition-transform duration-500 hover:-translate-y-1 hover:rotate-[-1deg]">
      <div className="absolute left-1/2 top-4 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-foreground" />
      <div className="relative h-[500px] overflow-hidden rounded-[2.1rem] bg-background">{children}</div>
    </div>
  );
}
