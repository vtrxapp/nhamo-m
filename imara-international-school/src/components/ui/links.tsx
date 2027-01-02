import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

const styles = {
  forest: "bg-forest text-ivory hover:bg-forest-deep active:bg-forest-deep",
  ivory: "bg-ivory text-forest hover:bg-white active:bg-white",
  line: "text-current shadow-[inset_0_0_0_1px_currentColor] hover:bg-ivory hover:text-forest hover:shadow-none active:bg-ivory active:text-forest",
} as const;

export const buttonClass = (variant: keyof typeof styles) =>
  `inline-flex min-h-13 items-center justify-center px-7 py-3 text-center text-[1rem] font-semibold leading-tight transition-[color,background-color,box-shadow] duration-500 ${styles[variant]}`;

/**
 * Every link on the site. Jumps within a page are plain anchors, so they never
 * touch the network. Other pages go through next/link, fetched when tapped.
 */
export function SmartLink({
  href,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/")) {
    return <Link prefetch={false} href={href} {...props} />;
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  variant,
  className = "",
  children,
}: {
  href: string;
  variant: keyof typeof styles;
  className?: string;
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className={`${buttonClass(variant)} ${className}`}>
      {children}
    </SmartLink>
  );
}

export function TextLink({
  href,
  label,
  className = "",
  children,
}: {
  href: string;
  /** Accessible name when the visible text is generic, e.g. "Learn more". */
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <SmartLink
      href={href}
      aria-label={label}
      className={`group/arrow inline-flex min-h-11 items-center gap-3 font-semibold ${className}`}
    >
      <span className="rule-link">{children}</span>
      <Arrow />
    </SmartLink>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <ArrowRight
      aria-hidden="true"
      strokeWidth={1.5}
      className={`size-5 shrink-0 transition-transform duration-700 ease-settle group-hover/arrow:translate-x-1.5 group-hover/look:translate-x-1.5 ${className}`}
    />
  );
}
