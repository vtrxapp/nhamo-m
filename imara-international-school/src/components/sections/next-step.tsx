import { ButtonLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import type { Photo } from "@/content/photos";

/** The quiet invitation at the foot of each inner page. */
export function NextStep({
  photo,
  title = "Come and see it on an ordinary morning.",
}: {
  photo: Photo;
  title?: string;
}) {
  return (
    <section
      data-tone="sage"
      className="grid gap-x-10 gap-y-12 px-gutter pt-section pb-section lg:grid-cols-12 lg:items-end"
    >
      <Reveal className="lg:col-span-7 lg:pb-4">
        <h2 className="type-xl max-w-[12ch]">{title}</h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/admissions#visit" variant="forest">
            Arrange a School Visit
          </ButtonLink>
          <ButtonLink href="/admissions#enquiry" variant="line">
            Start an Enquiry
          </ButtonLink>
        </div>
      </Reveal>
      <Picture
        photo={photo}
        sizes="(min-width: 1024px) 32vw, 70vw"
        className="aspect-[4/5] max-lg:ml-auto max-lg:w-[72%] lg:col-span-4 lg:col-start-9"
      />
    </section>
  );
}
