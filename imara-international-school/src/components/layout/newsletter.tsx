"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "@/components/ui/links";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "invalid" | "done">("idle");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    // Demonstration only: connect a mailing list here.
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "done" : "invalid");
  };

  return (
    <div>
      <p className="type-sm">Letters from the veranda</p>
      <p className="text-quiet mt-1 text-sand-pale">
        School stories, once a term.
      </p>
      {state === "done" ? (
        <p role="status" className="mt-6 border-t border-sage/60 pt-4">
          Thank you. This is a demonstration, so your address was not saved.
        </p>
      ) : (
        <form noValidate onSubmit={onSubmit} className="mt-4">
          <div className="flex items-center border-b border-sage transition-colors focus-within:border-ivory">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              required
              aria-invalid={state === "invalid" || undefined}
              aria-describedby={
                state === "invalid" ? "newsletter-error" : undefined
              }
              onChange={() => state === "invalid" && setState("idle")}
              className="min-h-13 min-w-0 flex-1 bg-transparent placeholder:text-sand-pale focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Sign up"
              className="group/arrow grid size-12 shrink-0 place-items-center"
            >
              <Arrow />
            </button>
          </div>
          {state === "invalid" && (
            <p id="newsletter-error" role="alert" className="text-quiet mt-2">
              Enter an email address like name@example.com.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
