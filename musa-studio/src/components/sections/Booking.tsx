"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { Axis } from "@/components/ui/Axis";
import { Lines } from "@/components/ui/Lines";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { stylists } from "@/data/people";
import { services } from "@/data/services";
import { whatsapp } from "@/data/site";
import { onBooking } from "@/lib/booking";

const STEPS = ["Service", "Stylist", "Date and time", "Your details", "Review"] as const;
const TIMES = ["08:00", "09:30", "11:00", "13:00", "14:30", "16:00"];
const ANY = "any";

type Draft = { service: string; stylist: string; date: string; time: string; name: string; phone: string; email: string; notes: string };
const blank: Draft = { service: "", stylist: ANY, date: "", time: "", name: "", phone: "", email: "", notes: "" };

const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const long = (k: string) => parse(k).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

/** The next twelve open days. The studio rests on Mondays and Sundays. */
function openDays() {
  const out: string[] = [];
  const d = new Date();
  while (out.length < 12) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() > 1) out.push(key(d));
  }
  return out;
}
/** Deterministic "taken" slots so the demonstration feels real. */
const taken = (date: string, i: number) => (Number(date.slice(-2)) * 7 + i * 5) % 4 === 0;

const noop = () => () => {};
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

function Choice({ name, value, checked, disabled, onPick, children, className = "" }: { name: string; value: string; checked: boolean; disabled?: boolean; onPick: (v: string) => void; children: ReactNode; className?: string }) {
  return (
    <label className={`choice relative flex min-h-12 cursor-pointer border border-espresso/25 hover:border-espresso ${className}`}>
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={() => onPick(value)} className="absolute inset-0 cursor-pointer appearance-none" />
      {children}
    </label>
  );
}

export function Booking() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(blank);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const mounted = useMounted();
  const days = useMemo(() => (mounted ? openDays() : []), [mounted]);

  const put = (patch: Partial<Draft>) => {
    setError("");
    setDraft((d) => ({ ...d, ...patch }));
  };

  useEffect(
    () =>
      onBooking(({ service, stylist }) => {
        setSent(false);
        setError("");
        setDraft((d) => ({ ...d, service: service ?? d.service, stylist: stylist ?? d.stylist }));
        setStep(service ? 1 : 0);
      }),
    [],
  );

  /* Move focus with the step, but never on first load. */
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
    moved.current = false;
  }, [step, sent]);

  const go = (n: number) => {
    moved.current = true;
    setError("");
    setStep(n);
  };

  const service = services.find((s) => s.id === draft.service);
  const stylist = stylists.find((s) => s.id === draft.stylist);

  const problem = (at: number) => {
    if (at === 0 && !draft.service) return "Choose a service to continue.";
    if (at === 2 && (!draft.date || !draft.time)) return "Choose a date and a time to continue.";
    if (at === 3) {
      if (!draft.name.trim()) return "Enter your name so the studio knows who to expect.";
      if (draft.phone.replace(/\D/g, "").length < 9) return "Enter a phone or WhatsApp number with at least 9 digits.";
      if (draft.email && !/^\S+@\S+\.\S+$/.test(draft.email)) return "Check the email address, or leave it empty.";
    }
    return "";
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const p = problem(step);
    if (p) return setError(p);
    if (step < 4) return go(step + 1);
    moved.current = true;
    setSent(true);
  };

  const rows: Array<[string, string, number]> = [
    ["Service", service ? service.name : "Not chosen yet", 0],
    ["Stylist", stylist ? stylist.name : "Whoever is free", 1],
    ["When", draft.date ? `${long(draft.date)}${draft.time ? `, ${draft.time}` : ""}` : "Not chosen yet", 2],
    ["Time needed", service ? service.time : "–", 0],
  ];

  const message = `Hello MUSA STUDIO, I would like to ask about ${service?.name ?? "an appointment"}${draft.date ? ` on ${long(draft.date)} at ${draft.time}` : ""}${stylist ? ` with ${stylist.name}` : ""}.${draft.name ? ` My name is ${draft.name}.` : ""}${draft.notes ? ` Notes: ${draft.notes}` : ""}`;

  return (
    <section id="booking" data-tone-zone="light" className="bg-champagne pb-[var(--band)]" aria-labelledby="booking-title">
      <div className="shell">
        <SectionLabel n="07" aside="Demonstration only">Booking</SectionLabel>
        <Axis className="h-[clamp(4rem,8vw,8rem)]" />
        <Lines id="booking-title" className="display display-xl pt-5" lines={["Your next look", "starts here."]} />

        <div className="mt-[clamp(2.5rem,5vw,5rem)] grid gap-4 lg:grid-cols-12 lg:gap-8">
          <form onSubmit={submit} noValidate className="order-2 bg-ivory p-5 sm:p-8 lg:order-1 lg:col-span-8 lg:min-h-[40rem] lg:p-12">
            {sent ? (
              <div className="step-in flex h-full flex-col justify-center py-8" role="status">
                <h3 ref={heading} tabIndex={-1} className="display display-lg outline-none">That&rsquo;s the demo.</h3>
                <p className="lede mt-6 max-w-[32rem]">
                  Your details were not sent or stored, and no appointment has been made. On a live site this request would reach the studio, and a person would reply to confirm.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a className="btn btn-dark" href={whatsapp(message)} target="_blank" rel="noreferrer">See it as a WhatsApp message</a>
                  <button type="button" className="rule-link min-h-11 font-semibold" onClick={() => { setSent(false); setDraft(blank); go(0); }}>Start again</button>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col">
                <ol className="mb-9 grid grid-cols-5 gap-1.5" aria-label="Booking progress">
                  {STEPS.map((s, i) => (
                    <li key={s} aria-current={i === step ? "step" : undefined}>
                      <button type="button" disabled={i >= step} onClick={() => go(i)} className="block w-full pt-3 text-left disabled:cursor-default" aria-label={`Step ${i + 1}, ${s}`}>
                        <span className={`block h-[3px] transition-colors duration-500 ${i <= step ? "bg-msasa" : "bg-espresso/15"}`} />
                        <span className={`note mt-2 hidden sm:block ${i === step ? "font-semibold" : "opacity-70"}`}>{s}</span>
                      </button>
                    </li>
                  ))}
                </ol>

                <div key={step} className="step-in grow">
                  <h3 ref={heading} tabIndex={-1} className="display display-md mb-7 outline-none">
                    {["What are we doing?", "Who would you like?", "When suits you?", "Who should we expect?", "Does this look right?"][step]}
                  </h3>

                  {step === 0 ? (
                    <fieldset className="grid gap-2 sm:grid-cols-2">
                      <legend className="sr-only">Service</legend>
                      {services.map((s) => (
                        <Choice key={s.id} name="service" value={s.id} checked={draft.service === s.id} onPick={(v) => put({ service: v })} className="items-baseline justify-between gap-4 px-4 py-3.5">
                          <span className="font-serif text-[1.4rem] leading-tight">{s.name}</span>
                          <span className="note shrink-0">from ${s.from}</span>
                        </Choice>
                      ))}
                    </fieldset>
                  ) : null}

                  {step === 1 ? (
                    <fieldset className="grid gap-2 sm:grid-cols-2">
                      <legend className="sr-only">Preferred stylist</legend>
                      <Choice name="stylist" value={ANY} checked={draft.stylist === ANY} onPick={(v) => put({ stylist: v })} className="flex-col px-5 py-4 sm:col-span-2">
                        <span className="font-serif text-[1.6rem] leading-tight">Whoever is free</span>
                        <span className="note opacity-85">The widest choice of times</span>
                      </Choice>
                      {stylists.map((s) => (
                        <Choice key={s.id} name="stylist" value={s.id} checked={draft.stylist === s.id} onPick={(v) => put({ stylist: v })} className="flex-col px-5 py-4">
                          <span className="font-serif text-[1.6rem] leading-tight">{s.name}</span>
                          <span className="note opacity-85">{s.speciality}</span>
                        </Choice>
                      ))}
                    </fieldset>
                  ) : null}

                  {step === 2 ? (
                    <>
                      <fieldset>
                        <legend className="mb-3 font-semibold">Date</legend>
                        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                          {days.map((d) => {
                            const dt = parse(d);
                            return (
                              <Choice key={d} name="date" value={d} checked={draft.date === d} onPick={(v) => put({ date: v, time: "" })} className="flex-col items-center py-3">
                                <span className="note">{dt.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                                <span className="font-serif text-[1.9rem] leading-none">{dt.getDate()}</span>
                                <span className="note">{dt.toLocaleDateString("en-GB", { month: "short" })}</span>
                              </Choice>
                            );
                          })}
                        </div>
                      </fieldset>
                      <fieldset className="mt-7" disabled={!draft.date}>
                        <legend className="mb-3 font-semibold">{draft.date ? "Time" : "Time (choose a date first)"}</legend>
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                          {TIMES.map((t, i) => (
                            <Choice key={t} name="time" value={t} checked={draft.time === t} disabled={!draft.date || taken(draft.date, i)} onPick={(v) => put({ time: v })} className="items-center justify-center tabular-nums">
                              {t}
                            </Choice>
                          ))}
                        </div>
                      </fieldset>
                    </>
                  ) : null}

                  {step === 3 ? (
                    <div className="grid gap-7 sm:grid-cols-2">
                      <label className="sm:col-span-2"><span className="font-semibold">Name</span>
                        <input id="booking-name" className="field" autoComplete="name" value={draft.name} onChange={(e) => put({ name: e.target.value })} required /></label>
                      <label><span className="font-semibold">Phone or WhatsApp</span>
                        <input id="booking-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+263" value={draft.phone} onChange={(e) => put({ phone: e.target.value })} required /></label>
                      <label><span className="font-semibold">Email (optional)</span>
                        <input id="booking-email" className="field" type="email" autoComplete="email" value={draft.email} onChange={(e) => put({ email: e.target.value })} /></label>
                      <label className="sm:col-span-2"><span className="font-semibold">Styling notes (optional)</span>
                        <textarea id="booking-notes" className="field resize-y" rows={3} placeholder="Length, colour, a sensitive scalp, a date you are getting ready for" value={draft.notes} onChange={(e) => put({ notes: e.target.value })} /></label>
                    </div>
                  ) : null}

                  {step === 4 ? (
                    <dl>
                      {[...rows, ["Name", draft.name, 3] as const, ["Contact", [draft.phone, draft.email].filter(Boolean).join(", "), 3] as const, ["Notes", draft.notes || "None", 3] as const].map(([k, v, s]) => (
                        <div key={k} className="grid grid-cols-[6.5rem_1fr_auto] items-baseline gap-4 border-b border-espresso/15 py-3">
                          <dt className="note opacity-80">{k}</dt>
                          <dd className="break-words font-serif text-[1.35rem] leading-tight">{v}</dd>
                          <dd>{k === "Time needed" ? null : <button type="button" onClick={() => go(s)} className="rule-link note font-semibold" aria-label={`Change ${k.toLowerCase()}`}>Change</button>}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>

                <div className="mt-9">
                  <p role="alert" className="min-h-6 font-semibold text-msasa">{error}</p>
                  <div className="mt-3 flex items-center justify-between gap-4">
                    {step > 0 ? <button type="button" onClick={() => go(step - 1)} className="rule-link min-h-11 font-semibold">Back</button> : <span />}
                    <button type="submit" className="btn btn-dark">{step === 4 ? "Submit demo booking" : "Continue"}</button>
                  </div>
                </div>
              </div>
            )}
          </form>

          <aside className="order-1 flex flex-col justify-between gap-8 bg-espresso p-5 text-ivory sm:p-8 lg:order-2 lg:col-span-4" aria-label="Your appointment so far">
            <div>
              <p className="note opacity-80">Your appointment</p>
              <p className="display display-md mt-3" aria-live="polite">{service ? service.name : "Let’s begin"}</p>
            </div>
            <dl className="hidden lg:block">
              {rows.slice(1).map(([k, v]) => (
                <div key={k} className="border-t border-ivory/20 py-3">
                  <dt className="note opacity-75">{k}</dt>
                  <dd className="mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="flex items-baseline justify-between gap-4 border-t border-ivory/20 pt-4">
              <span className="note opacity-80">Illustrative price</span>
              <span className="font-serif text-[2.4rem] leading-none">{service ? <>from ${service.from}</> : "–"}</span>
            </p>
          </aside>
        </div>

        <p className="mt-7 max-w-[36rem]">
          Rather talk it through?{" "}
          <a className="rule-link !py-0 font-semibold" href={whatsapp(message)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
        </p>
      </div>
    </section>
  );
}
