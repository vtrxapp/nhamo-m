import { Reveal } from "@/components/ui/motion";
import { Fill, Picture } from "@/components/ui/picture";
import { SampleNote } from "@/components/ui/brand";
import { photos } from "@/content/photos";
import { materials } from "@/content/school";

/** A table of samples, laid out the way an architect would: nothing lines up. */
const layout = [
  "col-span-1 lg:col-span-3 lg:col-start-1",
  "col-span-1 mt-14 lg:col-span-4 lg:col-start-5 lg:mt-40",
  "col-span-2 max-lg:mr-[14%] lg:col-span-3 lg:col-start-10 lg:mt-6",
  "col-span-2 max-lg:-mx-[var(--spacing-gutter)] lg:col-span-6 lg:col-start-1",
  "col-span-1 lg:col-span-3 lg:col-start-7 lg:mt-24",
  "col-span-1 mt-14 lg:col-span-3 lg:col-start-10 lg:-mt-16",
];
const ratios = [
  "aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-square lg:aspect-[3/4]",
  "aspect-[3/2]",
  "aspect-[4/5]",
  "aspect-[3/4]",
];

export function Materials() {
  return (
    <section id="environment" className="relative bg-forest text-ivory">
      <div className="relative h-[88svh] min-h-[36rem] lg:h-[115svh] overflow-hidden">
        <div className="drift absolute inset-0">
          <div className="absolute inset-x-0 -inset-y-[6%]">
            <Fill
              photo={photos.kopje}
              sizes="(orientation: portrait) 150vh, 100vw"
              className="portrait:object-[21%_50%]!"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-forest)_2%,rgb(38_63_53/0.78)_30%,rgb(38_63_53/0)_64%)]" />
        <div className="absolute inset-x-0 bottom-0 px-gutter pb-8">
          <Reveal>
            <h2 className="type-mega max-w-[11ch]">
              Connected to the world around us.
            </h2>
          </Reveal>
        </div>
      </div>

      <div className="px-gutter pt-14 pb-section lg:pt-20">
        <Reveal className="lg:ml-[50%]">
          <p className="max-w-[44ch] text-[1.1875rem]">
            A school is made of materials before it is made of ideas. These are
            ours, and each one has something to teach about looking after the
            ground we stand on.
          </p>
        </Reveal>

        <ul className="mt-20 grid grid-cols-2 gap-x-5 gap-y-14 lg:mt-28 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24">
          {materials.map((material, i) => (
            <li
              key={material.name}
              className={layout[i]}
              style={
                { "--paper": "var(--color-forest)" } as React.CSSProperties
              }
            >
              <figure>
                <Picture
                  photo={material.photo}
                  sizes={
                    i === 3
                      ? "(min-width: 1024px) 48vw, 100vw"
                      : "(min-width: 1024px) 32vw, 86vw"
                  }
                  className={ratios[i]}
                />
                <figcaption
                  className={i === 3 ? "max-lg:px-gutter" : undefined}
                >
                  <p className="type-lg mt-4">{material.name}</p>
                  <h3 className="mt-2 font-sans text-[1.0625rem] leading-snug font-semibold">
                    {material.programme}
                  </h3>
                  <p className="text-quiet mt-1 max-w-[34ch] text-sand-pale">
                    {material.text}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <SampleNote className="mt-16 max-w-[56ch] text-sand-pale">
          Concept programmes, shown as examples of what the school could offer.
        </SampleNote>
      </div>
    </section>
  );
}
