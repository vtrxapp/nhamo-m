export type BookingIntent = { service?: string; stylist?: string };

const EVENT = "musa:book";

/** Lets any "Book" link on the page pre-fill the booking form. */
export const announceBooking = (detail: BookingIntent) =>
  window.dispatchEvent(new CustomEvent<BookingIntent>(EVENT, { detail }));

export function onBooking(handler: (intent: BookingIntent) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<BookingIntent>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
