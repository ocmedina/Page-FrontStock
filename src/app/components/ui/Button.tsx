import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn";

/**
 * Botón con las mismas variantes visuales que el sistema Frontstock
 * (.btn-primary con degradado azul → violeta, .btn-secondary, outline y ghost).
 */
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "white";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0 cursor-pointer";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-brand text-white shadow-[var(--shadow-brand)] hover:-translate-y-px hover:shadow-[var(--shadow-brand-hover)]",
  secondary:
    "bg-card text-foreground border border-border hover:bg-muted hover:border-foreground/20",
  outline:
    "border border-primary text-primary hover:bg-primary-soft",
  ghost: "text-foreground-secondary hover:text-foreground hover:bg-muted",
  white:
    "bg-white text-primary-hover shadow-lg hover:-translate-y-px hover:shadow-xl",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm rounded-lg [&_svg]:size-4",
  md: "h-10 px-5 text-sm rounded-lg [&_svg]:size-4",
  lg: "h-12 px-7 text-base rounded-xl [&_svg]:size-5",
};

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant,
  size,
  className,
  ...props
}: CommonProps & ComponentProps<"button">) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

/** Enlace con aspecto de botón. Usa <a> para URLs externas y next/link para rutas internas. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...props
}: CommonProps & { href: string } & Omit<ComponentProps<"a">, "href">) {
  const classes = buttonClass(variant, size, className);
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
