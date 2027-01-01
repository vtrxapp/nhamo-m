import classPhoto from "@/assets/photos/admissions-class.jpg";
import { ButtonLink } from "@/components/ui/links";
import { Parallax, Reveal } from "@/components/ui/motion";
import { FULL_BLEED, Photo } from "@/components/ui/photo";
import { admissionsSteps } from "@/content/home";
import { EnquiryForm } from "./enquiry-form";

export function Admissions() {
  return (
    <section
      id="admissions"
      aria-labelledby="admissions-heading"
      className="bg-green text-white"
    >
      <div className="relative flex min-h-[88svh] items-end overflow-hidden lg:min-h-svh">
        <Parallax className="absolute! inset-0">
          <Photo
            photo={{
              src: classPhoto,
              alt: "A teacher talking with his class as students in white and khaki uniforms write at their desks",
              position: "52% 20%",
            }}
            sizes={FULL_BLEED}
          />
        </Parallax>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-green from-4% via-green/70 via-38% to-green/5"
        />
        <Reveal className="relative w-full px-gutter pt-40 pb-12 lg:pb-16">
          <h2 id="admissions-heading" className="display-xl max-w-[13ch]">
            Your child&rsquo;s next chapter starts here.
          </h2>
          <div className="mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="lede max-w-[46ch]">
              Discover an environment where learners are encouraged to grow,
              explore their potential and build a strong foundation for the
              future.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink
                href="/#enquiry"
                variant="gold"
                className="max-sm:flex-1"
              >
                Start an Enquiry
              </ButtonLink>
              <ButtonLink
                href="/#visit"
                variant="outline"
                className="max-sm:flex-1"
              >
                Book a School Visit
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="px-gutter pt-10 pb-section">
        <h3 className="sr-only">How admissions works</h3>
        <ol className="grid lg:grid-cols-5">
          {admissionsSteps.map((step, i) => (
            <li
              key={step.title}
              className="relative flex gap-5 pb-9 last:pb-0 lg:block lg:pr-7 lg:pb-0"
            >
              {/* The line that joins one step to the next. */}
              {i < admissionsSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-12 bottom-0 left-6 w-px bg-white/30 lg:top-6 lg:right-0 lg:bottom-auto lg:left-12 lg:h-px lg:w-auto"
                />
              )}
              <span
                aria-hidden="true"
                className="relative grid size-12 shrink-0 place-items-center bg-gold font-display text-xl text-green-deep"
              >
                {i + 1}
              </span>
              <div className="lg:pt-6">
                <h4 className="font-display text-[1.35rem] leading-[1.2]">
                  {step.title}
                </h4>
                <p className="mt-2 max-w-[30ch] text-white/85">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <EnquiryForm />
      </div>
    </section>
  );
}
