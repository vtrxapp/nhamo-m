import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { TextLink } from "@/components/ui/links";
import { photos } from "@/content/photos";

export function Philosophy() {
  return (
    <section
      id="our-school"
      data-tone="ivory"
      className="px-gutter pt-section pb-section"
    >
      <Reveal>
        <h2 className="type-mega">
          An environment <br className="max-sm:hidden" />
          <span className="sm:ml-[1.35em]">shaped around</span>{" "}
          <br className="max-sm:hidden" />
          possibility.
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-x-10 gap-y-14 lg:mt-28 lg:grid-cols-12">
        <div className="-ml-[var(--spacing-gutter)] max-sm:mr-6 lg:col-span-6">
          <Picture
            photo={photos.veranda}
            sizes="(min-width: 1024px) 50vw, 95vw"
            className="aspect-[4/5]"
          />
        </div>

        <div className="flex flex-col lg:col-span-5 lg:col-start-8">
          <div className="type-md grid gap-5 lg:pt-10">
            <Reveal>
              <p>We believe the spaces in which children learn matter.</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p>The people who guide them matter.</p>
            </Reveal>
            <Reveal delay={0.24}>
              <p>The experiences they encounter matter.</p>
            </Reveal>
          </div>
          <Reveal className="mt-10">
            <p className="max-w-[46ch]">
              At Imara, education is designed as a connected journey: one that
              brings together knowledge, creativity, character and a sense of
              belonging.
            </p>
            <TextLink href="/our-school" className="mt-5">
              About Imara
            </TextLink>
          </Reveal>
          <div className="mt-16 w-[62%] self-end lg:-mb-24 lg:mt-auto lg:w-[72%] lg:pt-16">
            <Picture
              photo={photos.learnerSmile}
              sizes="(min-width: 1024px) 28vw, 60vw"
              className="aspect-[7/8]"
              still
            />
          </div>
        </div>
      </div>
    </section>
  );
}
