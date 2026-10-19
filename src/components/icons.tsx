import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 16, children, strokeWidth = 1.75, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** The design system's diagonal arrow. */
export const ArrowUpRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 12.5l9-9M6 3.5h6.5V10" />
  </Svg>
);

export const ArrowRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" />
  </Svg>
);

export const ArrowDown = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 2.5v11M3.5 9L8 13.5 12.5 9" />
  </Svg>
);

export const Check = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 8.5l3 3 6-7" />
  </Svg>
);

export const Menu = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2 4.5h12M2 8h12M2 11.5h12" />
  </Svg>
);

export const Close = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
  </Svg>
);

export const WhatsApp = ({ size = 18, ...p }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
    <path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1-1.2 1.8.8-.5 1.6c-3.5.3-7.4-3.6-7.1-7.1l1.6-.5.8 1.8z" strokeWidth={1.2} />
  </svg>
);

/** The arch-with-columns motif from the ABM logo mark. */
export const ArchMark = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 240" aria-hidden="true" {...p}>
    <path d="M20 240 V100 A80 80 0 0 1 180 100 V240" fill="none" stroke="currentColor" strokeWidth="12" />
    <path d="M60 240V110M84 240V86M108 240V80M132 240V86M156 240V110" stroke="currentColor" strokeWidth="8" />
  </svg>
);
