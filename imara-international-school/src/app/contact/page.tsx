import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SampleNote } from "@/components/ui/brand";
import { ButtonLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { photos } from "@/content/photos";
import { site, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Imara International School.",
};

export default function ContactPage() {
  const rows = [
    ["Where", site.location, null],
    ["Telephone", site.phone.display, site.phone.href],
    ["Email", site.email, `mailto:${site.email}`],
    ["Office hours", site.hours, null],
  ] as const;

  return (
    <>
      <PageHero
        title="The gate is open."
        photo={photos.timberDoor}
        lede="Ask us anything. Small questions are welcome."
      />
      <section
        data-tone="ivory"
        className="grid gap-x-10 gap-y-14 px-gutter pt-section pb-section lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-7">
          <dl>
            {rows.map(([label, value, href]) => (
              <div
                key={label}
                className="grid gap-x-10 border-t border-earth/45 py-6 sm:grid-cols-[10rem_1fr] sm:items-baseline"
              >
                <dt className="text-earth-deep">{label}</dt>
                <dd className="type-lg text-[clamp(1.5rem,3vw,2.9rem)]! wrap-anywhere">
                  {href ? (
                    <a href={href}>
                      <span className="rule-link-quiet">{value}</span>
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          {site.contactIsPlaceholder && (
            <SampleNote className="mt-6 max-w-[52ch] text-earth-deep">
              These are placeholder details for a fictional school. Please do
              not call or write to them.
            </SampleNote>
          )}
          <Reveal className="mt-10 flex flex-wrap gap-3">
            <ButtonLink
              href={whatsappLink()}
              variant="forest"
              className="gap-3"
            >
              <WhatsAppIcon className="size-5" />
              Ask on WhatsApp
            </ButtonLink>
            <ButtonLink href="/admissions#enquiry" variant="line">
              Start an Enquiry
            </ButtonLink>
          </Reveal>
        </div>
        <Picture
          photo={photos.timberWalk}
          sizes="(min-width: 1024px) 32vw, 92vw"
          className="aspect-[4/5] lg:col-span-4 lg:col-start-9"
        />
      </section>
    </>
  );
}
