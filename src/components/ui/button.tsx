import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "white" | "outline" | "outlineLight" | "secondary" | "ghost" | "glass";
type Size = "sm" | "md" | "lg" | "xl";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-[-0.01em] transition-[transform,box-shadow,background-color,color,border-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand)] disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "text-white bg-[var(--color-panel)] hover:bg-[var(--color-brand-hover,#191A49)] hover:-translate-y-[1px]",
  // Buttons are white or the deep indigo, never blue (Blake, 23 Dec 2026: "The Buttons should be white or the deeper purple").
  // White as a literal hex, not Tailwind's white background class: on navy that class marks a paper card and flips the text colours back.
  white: "text-[#262A67] bg-[#FFFFFF] hover:bg-[#EDEEF7] hover:-translate-y-[1px]",
  outline:
    "text-[var(--color-brand)] border-2 border-[var(--color-brand)] bg-transparent hover:bg-[var(--color-brand)] hover:text-white",
  outlineLight: "text-white border-2 border-white/80 bg-transparent hover:bg-paper hover:text-[var(--color-navy,#0F0D33)]",
  secondary:
    "text-[var(--color-ink)] bg-paper border-2 border-[var(--color-border)] hover:border-[var(--color-ink)]/40 hover:-translate-y-[1px]",
  ghost: "text-[var(--color-ink)] hover:bg-[var(--color-ink)]/5",
  glass: "text-white bg-white/10 border-2 border-white/25 hover:bg-white/15 hover:border-white/40 hover:-translate-y-[1px]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-[1.0625rem]",
  /** A step up from lg, for the home hero's one button (Blake, 17 Dec 2026: "larger ... not too much larger just a bit"). */
  // Less padding on the smallest phones, so "I'm Ready to Automate" stays on one line at 320px.
  xl: "h-[3.75rem] px-10 text-[1.1875rem] max-[359px]:px-8",
};

type LinkButtonProps = CommonProps &
  Omit<ComponentProps<typeof Link>, "className" | "children"> & {
    href: string;
    /**
     * Render a plain <a> instead of next/link. For a mailto link, and for an
     * anchor that has to behave as the browser's own: it sets the URL's :target,
     * fires hashchange, and scrolls on every click, where next/link does none of
     * those and scrolls only the first time. The header's "Get in touch" uses it
     * to reach /#contact.
     */
    native?: boolean;
  };

type NativeButtonProps = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in rest && rest.href) {
    const { href, native, ...linkRest } = rest as LinkButtonProps;
    if (native) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as NativeButtonProps)}>
      {children}
    </button>
  );
}
