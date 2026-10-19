import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { cn } from "@/lib/cn";

type Variant = "brand" | "dark" | "outline-dark" | "outline-light";

const variants: Record<Variant, string> = {
  // Orange fill: label stays charcoal (white on orange fails contrast).
  brand: "bg-brand text-on-brand hover:bg-brand-strong",
  dark: "bg-action text-on-action hover:bg-brand hover:text-on-brand",
  "outline-dark": "border-2 border-ink text-ink hover:bg-ink hover:text-on-action",
  "outline-light": "border border-white/50 text-on-deep hover:border-white hover:bg-white hover:text-ink",
};

/** Design-system button: 16/24 medium, 8px radius, optional diagonal arrow. */
export function Button({
  href,
  children,
  variant = "dark",
  size = "md",
  arrow = false,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a
      href={href}
      className={cn(
        "group/btn inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-sm font-medium transition-colors duration-200",
        size === "md" ? "h-[50px] px-6 text-body" : "h-[52px] px-[26px] text-body",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          size={15}
          className="transition-transform duration-300 ease-(--ease-out-expo) group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </a>
  );
}
