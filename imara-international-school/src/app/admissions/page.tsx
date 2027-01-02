import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { Faqs } from "@/components/sections/faqs";
import { Steps } from "@/components/sections/steps";
import { ButtonLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { checklist, documents } from "@/content/admissions";
import { photos } from "@/content/photos";
import { stages } from "@/content/stages";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "How to join Imara: five steps, what to bring, questions families ask, and an enquiry form.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="A thoughtful beginning starts here."
        photo={photos.pathEvening}
        lede={
          <>
            <p>
              Discover an educational environment where curiosity is encouraged,
              individuality is respected and every learner has room to grow.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#enquiry" variant="ivory">
                Start an Enquiry
              </ButtonLink>
              <ButtonLink href="#visit" variant="line">
                Arrange a Visit
              </ButtonLink>
            </div>
          </>
        }
      />

      <section
        data-tone="ivory"
        className="grid gap-x-10 gap-y-10 px-gutter pt-section pb-section lg:grid-cols-12"
      >
        <Reveal className="lg:col-span-4">
          <h2 className="type-xl max-w-[8ch] lg:sticky lg:top-28">
            Five steps, no hurry.
          </h2>
        </Reveal>
        <Steps className="lg:col-span-7 lg:col-start-6" />
      </section>

      <section data-tone="sand" className="pt-section pb-section">
        <EnquiryForm />
      </section>

      <section
        data-tone="ivory"
        className="grid gap-x-10 gap-y-16 px-gutter pt-section pb-section lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <Picture
            photo={photos.learnerSmile}
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="aspect-[4/5]"
          />
        </div>
        <div className="grid content-start gap-14 lg:col-span-6 lg:col-start-7">
          <div>
            <h2 className="type-lg">When to join</h2>
            <dl className="mt-6">
              {stages.map((stage) => (
                <div
                  key={stage.slug}
                  className="flex flex-wrap justify-between gap-x-8 border-t border-earth/45 py-4"
                >
                  <dt className="font-semibold">{stage.name}</dt>
                  <dd className="text-earth-deep">{stage.range}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="type-lg">What to have ready</h2>
            <ul className="mt-6">
              {checklist.map((item) => (
                <li key={item} className="border-t border-earth/45 py-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-lg">Fees and documents</h2>
            <p className="mt-4 max-w-[48ch]">
              Space is kept here for the school’s fee structure and downloads.
              Nothing is published on this concept site.
            </p>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {documents.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-3 border-t border-earth/45 py-4 text-earth-deep"
                >
                  <FileText
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="size-5"
                  />
                  {name}, to follow
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        data-tone="white"
        className="grid gap-x-10 gap-y-10 px-gutter pt-section pb-section lg:grid-cols-12"
      >
        <Reveal className="lg:col-span-4">
          <h2 className="type-xl max-w-[8ch]">Questions families ask.</h2>
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          <Faqs />
        </div>
      </section>
    </>
  );
}
