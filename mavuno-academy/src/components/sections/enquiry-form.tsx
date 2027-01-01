"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import { DemoNote } from "@/components/ui/demo-note";
import { buttonClass } from "@/components/ui/links";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { entryYears } from "@/content/home";
import { whatsappLink } from "@/content/site";
import { stages } from "@/content/stages";

type Intent = "enquiry" | "visit";
type FieldName =
  | "guardian"
  | "email"
  | "phone"
  | "student"
  | "school"
  | "year"
  | "stage"
  | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const required: [FieldName, string][] = [
  ["guardian", "Enter your name."],
  ["email", "Enter your email address."],
  ["phone", "Enter a phone number we can reach you on."],
  ["student", "Enter the student’s name."],
  ["year", "Choose a year of entry."],
  ["stage", "Choose an educational stage."],
];

function validate(values: Values): Errors {
  const errors: Errors = {};
  for (const [name, message] of required) {
    if (!values[name]) errors[name] = message;
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email =
      "Check the email address. It should look like name@example.com.";
  }
  if (values.phone) {
    const digits = values.phone.replace(/\D/g, "");
    if (
      /[^\d\s()+-]/.test(values.phone) ||
      digits.length < 9 ||
      digits.length > 15
    ) {
      errors.phone = "Check the phone number, for example 077 123 4567.";
    }
  }
  return errors;
}

function read(form: HTMLFormElement): Values {
  const data = new FormData(form);
  const get = (name: FieldName) => String(data.get(name) ?? "").trim();
  return {
    guardian: get("guardian"),
    email: get("email"),
    phone: get("phone"),
    student: get("student"),
    school: get("school"),
    year: get("year"),
    stage: get("stage"),
    message: get("message"),
  };
}

// next/link changes the hash with pushState, which does not fire "hashchange",
// so listen to the Navigation API as well.
const subscribeToHash = (onChange: () => void) => {
  const { navigation } = window as Window & { navigation?: EventTarget };
  window.addEventListener("hashchange", onChange);
  navigation?.addEventListener("currententrychange", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    navigation?.removeEventListener("currententrychange", onChange);
  };
};

// The success panel mounts only once the form has animated out, so focus moves
// when the heading appears rather than when the form is submitted.
const focusOnMount = (node: HTMLElement | null) => {
  node?.focus({ preventScroll: true });
};

function Field({
  name,
  label,
  error,
  optional,
  wide,
  children,
}: {
  name: FieldName;
  label: string;
  error?: string;
  optional?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label
        htmlFor={`enquiry-${name}`}
        className="block text-[0.95rem] font-semibold"
      >
        {label}
        {optional && (
          <span className="font-normal text-stone"> (optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`enquiry-${name}-error`}
          className="small mt-2 font-medium text-alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm() {
  // "Book a School Visit" links to #visit, which preselects that option.
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => "",
  );
  const [chosen, setChosen] = useState<{ intent: Intent; hash: string } | null>(
    null,
  );
  const intent: Intent =
    chosen && chosen.hash === hash
      ? chosen.intent
      : hash === "#visit"
        ? "visit"
        : "enquiry";

  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [sent, setSent] = useState<Values | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = read(event.currentTarget);
    const found = validate(values);
    setErrors(found);
    setAttempted(true);
    const first = required.find(([name]) => found[name])?.[0];
    if (first) {
      document.getElementById(`enquiry-${first}`)?.focus();
      return;
    }
    // Demonstration only: connect a form handler or API route here.
    setSent(values);
    document.getElementById("enquiry")?.scrollIntoView({ block: "start" });
  };

  // After a failed attempt, clear messages as soon as they are fixed.
  const onChange = () => {
    if (attempted && form.current) setErrors(validate(read(form.current)));
  };

  const fieldProps = (name: FieldName) => ({
    id: `enquiry-${name}`,
    name,
    className: "field mt-1",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
  });

  const reset = () => {
    setSent(null);
    setAttempted(false);
    setErrors({});
  };

  return (
    <div id="enquiry" className="mt-20 bg-ivory text-charcoal lg:mt-28">
      <div id="visit" className="grid lg:grid-cols-12">
        <div className="flex flex-col gap-10 p-6 pb-0 sm:p-10 sm:pb-0 lg:col-span-4 lg:justify-between lg:p-14 lg:pr-0">
          <div>
            <h3 className="display-lg text-green">
              {intent === "visit" ? "Book a school visit" : "Start an enquiry"}
            </h3>
            <p className="mt-4 max-w-[34ch]">
              It takes about two minutes. Prefer to chat? Message us on WhatsApp
              instead.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2.5 font-semibold text-green"
            >
              <WhatsAppIcon className="size-5" />
              <span className="link-line">Enquire on WhatsApp</span>
            </a>
          </div>
          <div className="border-t border-green/30 pt-5 max-lg:hidden">
            <p className="font-semibold text-green">Fees and payment</p>
            <p className="small mt-1 max-w-[36ch]">
              Placeholder. The school can publish its fee structure and payment
              options here.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10 lg:col-span-8 lg:p-14">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <m.div
                key="sent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 0.8, 0.24, 1] }}
                className="flex min-h-[26rem] flex-col justify-center"
              >
                <svg
                  viewBox="0 0 64 48"
                  className="h-12 w-auto self-start"
                  fill="none"
                  aria-hidden="true"
                >
                  <m.path
                    d="M4 22 24 42 60 5"
                    stroke="var(--color-green)"
                    strokeWidth="5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                  />
                </svg>
                <h4
                  ref={focusOnMount}
                  tabIndex={-1}
                  className="display-lg mt-6 text-green outline-none"
                >
                  Thank you, {sent.guardian}.
                </h4>
                <p className="lede mt-4 max-w-[46ch]">
                  Your {intent === "visit" ? "visit request" : "enquiry"} for{" "}
                  {sent.student} ({sent.stage}, {sent.year}) is complete.
                </p>
                <DemoNote className="mt-5 max-w-[52ch] border-l-2 border-gold py-1 pl-4">
                  This is a demonstration. Nothing has been sent or stored, and
                  no school has received your details.
                </DemoNote>
                <button
                  type="button"
                  onClick={reset}
                  className={`${buttonClass("green")} mt-8 self-start`}
                >
                  Start another enquiry
                </button>
              </m.div>
            ) : (
              <m.form
                key="form"
                ref={form}
                noValidate
                onSubmit={onSubmit}
                onChange={onChange}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                className="grid gap-x-10 gap-y-7 sm:grid-cols-2"
              >
                <fieldset className="sm:col-span-2">
                  <legend className="text-[0.95rem] font-semibold">
                    I would like to
                  </legend>
                  <div className="mt-3 grid gap-px bg-green shadow-[inset_0_0_0_1px_var(--color-green)] sm:grid-cols-2">
                    {(
                      [
                        ["enquiry", "Make an enquiry"],
                        ["visit", "Book a school visit"],
                      ] as const
                    ).map(([value, label]) => (
                      <label
                        key={value}
                        className="m-px flex min-h-12 cursor-pointer items-center justify-center bg-ivory px-4 font-semibold text-green transition-colors has-checked:bg-green has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-green"
                      >
                        <input
                          type="radio"
                          name="intent"
                          value={value}
                          checked={intent === value}
                          onChange={() => setChosen({ intent: value, hash })}
                          className="sr-only"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field
                  name="guardian"
                  label="Parent or guardian name"
                  error={errors.guardian}
                >
                  <input
                    {...fieldProps("guardian")}
                    autoComplete="name"
                    required
                  />
                </Field>
                <Field name="phone" label="Phone number" error={errors.phone}>
                  <input
                    {...fieldProps("phone")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                  />
                </Field>
                <Field
                  name="email"
                  label="Email address"
                  error={errors.email}
                  wide
                >
                  <input
                    {...fieldProps("email")}
                    type="email"
                    autoComplete="email"
                    required
                  />
                </Field>
                <Field
                  name="student"
                  label="Student name"
                  error={errors.student}
                >
                  <input
                    {...fieldProps("student")}
                    autoComplete="off"
                    required
                  />
                </Field>
                <Field name="school" label="Current school" optional>
                  <input {...fieldProps("school")} autoComplete="off" />
                </Field>
                <Field
                  name="year"
                  label="Desired year of entry"
                  error={errors.year}
                >
                  <select {...fieldProps("year")} defaultValue="" required>
                    <option value="" disabled>
                      Choose a year
                    </option>
                    {entryYears.map((year) => (
                      <option key={year}>{year}</option>
                    ))}
                  </select>
                </Field>
                <Field
                  name="stage"
                  label="Educational stage"
                  error={errors.stage}
                >
                  <select {...fieldProps("stage")} defaultValue="" required>
                    <option value="" disabled>
                      Choose a stage
                    </option>
                    {stages.map((stage) => (
                      <option key={stage.slug}>{stage.name}</option>
                    ))}
                  </select>
                </Field>
                <Field name="message" label="Additional message" optional wide>
                  <textarea {...fieldProps("message")} rows={3} />
                </Field>

                <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className={`${buttonClass("green")} shrink-0`}
                  >
                    {intent === "visit" ? "Request a visit" : "Send enquiry"}
                  </button>
                  <DemoNote className="text-stone">
                    Demonstration form. Your details stay in this browser and
                    are not sent to anyone.
                  </DemoNote>
                </div>
              </m.form>
            )}
          </AnimatePresence>

          <div className="mt-10 border-t border-green/30 pt-5 lg:hidden">
            <p className="font-semibold text-green">Fees and payment</p>
            <p className="small mt-1">
              Placeholder. The school can publish its fee structure and payment
              options here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
