import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

/** V3 section opener: tracked label ("02 — Product index") over a big headline. */
export function SectionHead({
  label,
  title,
  tone = "light",
  aside,
  className,
}: {
  label: string;
  title: ReactNode;
  tone?: "light" | "deep";
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <Reveal className="flex flex-col gap-3.5">
        <span className={cn("label", tone === "deep" ? "text-brand" : "text-brand-text")}>{label}</span>
        <h2 className="m-0 text-display-l font-medium">{title}</h2>
      </Reveal>
      {aside}
    </div>
  );
}
