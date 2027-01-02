import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

const styles = {
  gold: "bg-gold text-green-deep hover:bg-white active:bg-white",
  green: "bg-green text-white hover:bg-green-deep active:bg-green-deep",
  outline:
    "text-current shadow-[inset_0_0_0_1px_currentColor] hover:bg-white hover:text-green-deep hover:shadow-none active:bg-white active:text-green-deep",
} as const;

export const buttonClass = (variant: keyof typeof styles) =>
  `inline-flex min-h-13 items-center justify-center gap-3 px-7 py-3 max-sm:px-3.5 text-center font-semibold leading-tight transition-[color,background-color,box-shadow,scale] duration-300 active:scale-[0.98] ${styles[variant]}`;

/**
 * Every link on the site. Sections of the home page ("/#news") are plain
 * anchors, so tapping one scrolls at once without touching the network. Other
 * pages go through next/link, fetched only when tapped.
 */
export function SmartLink({
  href,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/") && !href.startsWith("/#")) {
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

export function ArrowLink({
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
      className={`group/arrow inline-flex items-center gap-2.5 py-2 font-semibold ${className}`}
    >
      <span className="link-line">{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="size-4.5 transition-transform duration-500 ease-out-soft group-hover/arrow:translate-x-1.5"
      />
    </SmartLink>
  );
}
