"use client";

import type { ReactNode } from "react";
import { announceBooking, type BookingIntent } from "@/lib/booking";

type Props = BookingIntent & { className?: string; children: ReactNode; onClick?: () => void; label?: string };

export function BookLink({ service, stylist, className, children, onClick, label }: Props) {
  return (
    <a
      href="#booking"
      className={className}
      aria-label={label}
      onClick={() => {
        if (service || stylist) announceBooking({ service, stylist });
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
