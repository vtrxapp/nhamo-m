"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import { SampleNote } from "@/components/ui/brand";
import { buttonClass } from "@/components/ui/links";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { entryYears } from "@/content/admissions";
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

// Moves focus to the success message when it replaces the form.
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
          <span className="font-normal text-earth-deep"> (optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`enquiry-${name}-error`}
          className="text-quiet mt-2 font-medium text-alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm() {
  // "Arrange a School Visit" links to #visit, which preselects that option.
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
    <div
      id="enquiry"
      className="grid gap-x-10 gap-y-12 px-gutter lg:grid-cols-12"
    >
      <div id="visit" className="lg:col-span-4">
        <h2 className="type-xl max-w-[8ch]">
          {intent === "visit" ? "Arrange a school visit" : "Start an enquiry"}
        </h2>
        <p className="mt-6 max-w-[36ch]">
          It takes about two minutes. If you would rather talk, message us on
          WhatsApp.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex min-h-11 items-center gap-3 font-semibold"
        >
          <WhatsAppIcon className="size-5" />
          <span className="rule-link">Enquire on WhatsApp</span>
        </a>
      </div>

      <div className="lg:col-span-7 lg:col-start-6">
        {sent ? (
          <div
            key="sent"
            className="hero-fade flex min-h-[28rem] flex-col justify-center border-t border-earth/50 py-12"
          >
            <h3
              ref={focusOnMount}
              tabIndex={-1}
              className="type-xl outline-none"
            >
              Thank you, {sent.guardian}.
            </h3>
            <p className="mt-6 max-w-[46ch] text-[1.1875rem]">
              {intent === "visit"
                ? "This is where we would suggest a morning for your visit."
                : "This is where we would write back with answers and next steps."}{" "}
              You asked about {sent.stage} for {sent.student},{" "}
              {/^\d/.test(sent.year)
                ? `starting in ${sent.year}`
                : "with no starting year chosen yet"}
              .
            </p>
            <SampleNote className="mt-6 max-w-[56ch] text-earth-deep">
              This is a demonstration. Nothing has been sent or stored, no
              school has received your details and no place has been reserved.
            </SampleNote>
            <button
              type="button"
              onClick={reset}
              className={`${buttonClass("line")} mt-9 self-start`}
            >
              Start another enquiry
            </button>
          </div>
        ) : (
          <form
            key="form"
            ref={form}
            noValidate
            onSubmit={onSubmit}
            onChange={onChange}
            className="grid gap-x-10 gap-y-9 sm:grid-cols-2"
          >
            <fieldset className="sm:col-span-2">
              <legend className="text-[0.95rem] font-semibold">
                I would like to
              </legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {(
                  [
                    ["enquiry", "Make an enquiry"],
                    ["visit", "Arrange a visit"],
                  ] as const
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className="flex min-h-12 cursor-pointer items-center px-5 font-semibold shadow-[inset_0_0_0_1px_var(--color-earth)] transition-colors duration-500 has-checked:bg-forest has-checked:text-ivory has-checked:shadow-none has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-forest"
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
              wide
            >
              <input {...fieldProps("guardian")} autoComplete="name" required />
            </Field>
            <Field name="email" label="Email address" error={errors.email}>
              <input
                {...fieldProps("email")}
                type="email"
                autoComplete="email"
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
            <Field name="student" label="Student name" error={errors.student}>
              <input {...fieldProps("student")} autoComplete="off" required />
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
            <Field name="stage" label="Educational stage" error={errors.stage}>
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
                className={`${buttonClass("forest")} shrink-0`}
              >
                {intent === "visit" ? "Request a visit" : "Send enquiry"}
              </button>
              <SampleNote className="max-w-[46ch] text-earth-deep">
                Demonstration form. Your details stay in this browser and are
                not sent to anyone.
              </SampleNote>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
