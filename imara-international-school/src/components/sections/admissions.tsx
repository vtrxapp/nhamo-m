import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { ButtonLink, TextLink } from "@/components/ui/links";
import { photos } from "@/content/photos";
import { Faqs } from "./faqs";
import { Steps } from "./steps";

export function Admissions() {
  return (
    <section
      id="admissions"
      data-tone="ivory"
      className="pb-section lg:pt-section"
    >
      <div className="grid gap-x-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Picture
            photo={photos.timberDoor}
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="aspect-[4/5] lg:sticky lg:top-0 lg:aspect-auto lg:h-svh"
          />
        </div>
        <div className="px-gutter pt-14 lg:col-span-6 lg:col-start-7 lg:py-20 lg:pl-0">
          <Reveal>
            <p className="text-earth-deep">Admissions: begin the journey</p>
            <h2 className="type-xl mt-4 max-w-[10ch]">
              A thoughtful beginning starts here.
            </h2>
            <p className="mt-7 max-w-[46ch] text-[1.125rem]">
              Discover an educational environment where curiosity is encouraged,
              individuality is respected and every learner has room to grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/admissions#enquiry" variant="forest">
                Start an Enquiry
              </ButtonLink>
              <ButtonLink href="/admissions#visit" variant="line">
                Arrange a School Visit
              </ButtonLink>
            </div>
          </Reveal>

          <Steps className="mt-16 lg:mt-24" />

          <div className="mt-16 lg:mt-24">
            <h3 className="type-md mb-6">Questions families ask first</h3>
            <Faqs count={3} />
            <TextLink href="/admissions" className="mt-6">
              All admissions information
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
