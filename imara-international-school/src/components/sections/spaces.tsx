import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { ButtonLink } from "@/components/ui/links";
import { SampleNote } from "@/components/ui/brand";
import { spaces, type Space } from "@/content/school";

function Plate({
  space,
  ratio,
  sizes,
  className = "",
}: {
  space: Space;
  ratio: string;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Picture photo={space.photo} sizes={sizes} className={ratio} />
      <figcaption
        className={`mt-4 ${className.includes("lg:-ml") ? "lg:pl-gutter" : ""}`}
      >
        <h3 className="type-sm">{space.name}</h3>
        <p className="text-quiet mt-0.5 max-w-[40ch] text-earth-deep">
          {space.text}
        </p>
      </figcaption>
    </figure>
  );
}

export function Spaces() {
  return (
    <section id="spaces" data-tone="ivory" className="pt-section pb-section">
      <div className="px-gutter">
        <Reveal className="lg:ml-[33.333%]">
          <p className="text-earth-deep">The spaces that shape us</p>
          <h2 className="type-xl mt-4 max-w-[12ch]">
            Spaces designed to inspire discovery.
          </h2>
        </Reveal>
      </div>

      <figure className="relative mt-16 lg:mt-24">
        <Picture
          photo={spaces.courtyards.photo}
          sizes="100vw"
          className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/10]"
        />
        <figcaption className="px-gutter pt-4">
          <h3 className="type-sm">{spaces.courtyards.name}</h3>
          <p className="text-quiet mt-0.5 text-earth-deep">
            {spaces.courtyards.text}
          </p>
        </figcaption>
      </figure>

      <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-14 px-gutter lg:mt-28 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-28">
        <Plate
          space={spaces.library}
          ratio="aspect-[4/5]"
          sizes="(min-width: 1024px) 40vw, 92vw"
          className="col-span-2 lg:col-span-5"
        />
        <Plate
          space={spaces.classrooms}
          ratio="aspect-[3/4]"
          sizes="(min-width: 1024px) 24vw, 46vw"
          className="lg:col-span-3 lg:col-start-7 lg:mt-48"
        />
        <Plate
          space={spaces.studios}
          ratio="aspect-[3/4]"
          sizes="(min-width: 1024px) 24vw, 46vw"
          className="max-lg:mt-10 lg:col-span-3 lg:col-start-10 lg:mt-20"
        />
        <Plate
          space={spaces.outdoor}
          ratio="aspect-[4/3] lg:aspect-[3/2]"
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="col-span-2 max-lg:-mr-[var(--spacing-gutter)] lg:col-span-8 lg:-ml-[var(--spacing-gutter)]"
        />
        <Plate
          space={spaces.sport}
          ratio="aspect-[4/5]"
          sizes="(min-width: 1024px) 32vw, 46vw"
          className="lg:col-span-4 lg:mt-40"
        />
        <Plate
          space={spaces.labs}
          ratio="aspect-[4/5] lg:aspect-square"
          sizes="(min-width: 1024px) 32vw, 46vw"
          className="max-lg:mt-16 lg:col-span-4 lg:col-start-2"
        />
        <Plate
          space={spaces.assembly}
          ratio="aspect-[5/6]"
          sizes="(min-width: 1024px) 48vw, 92vw"
          className="col-span-2 lg:col-span-6 lg:col-start-7 lg:-mt-10"
        />
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-x-12 gap-y-6 px-gutter lg:mt-24">
        <ButtonLink href="/campus" variant="forest">
          Discover Our Campus
        </ButtonLink>
        <SampleNote className="max-w-[46ch] text-earth-deep">
          The campus shown here is fictional. Names, photographs and
          descriptions can all be edited.
        </SampleNote>
      </div>
    </section>
  );
}
