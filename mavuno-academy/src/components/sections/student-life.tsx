import { Reveal, Wipe } from "@/components/ui/motion";
import { Photo } from "@/components/ui/photo";
import { activities } from "@/content/home";

const layout = [
  "col-span-2 max-md:aspect-4/3 md:col-span-7 md:row-span-2",
  "max-md:aspect-3/4 md:col-span-5",
  "max-md:aspect-3/4 md:col-span-5",
  "max-md:aspect-3/4 md:col-span-4",
  "max-md:aspect-3/4 md:col-span-5",
  "col-span-2 max-md:aspect-4/3 md:col-span-3",
];

const sizes = [
  "(min-width: 768px) 82vw, 100vw",
  "(min-width: 768px) 42vw, 50vw",
  "(min-width: 768px) 42vw, 50vw",
  "(min-width: 768px) 41vw, 100vw",
  "(min-width: 768px) 42vw, 100vw",
  "(min-width: 768px) 34vw, 100vw",
];

export function StudentLife() {
  return (
    <section
      id="student-life"
      aria-labelledby="life-heading"
      className="bg-charcoal pt-section text-white"
    >
      <Reveal className="flex flex-col gap-6 px-gutter pb-12 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
        <h2
          id="life-heading"
          className="max-w-[10ch] text-[clamp(3rem,9vw,9.5rem)] leading-[0.92] font-medium tracking-[-0.05em]"
        >
          Learning happens everywhere.
        </h2>
        <p className="lede max-w-[32ch]">
          On the track, on stage, in the workshop and out in the community.
        </p>
      </Reveal>

      <ul className="grid grid-cols-2 gap-1 md:auto-rows-[clamp(240px,27vw,440px)] md:grid-cols-12 md:gap-1.5">
        {activities.map((activity, i) => (
          <li key={activity.name} className={layout[i]}>
            <Wipe className="h-full" delay={i % 2 ? 0.12 : 0}>
              <figure className="zoom group relative h-full overflow-hidden">
                <Photo photo={activity} sizes={sizes[i]} />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-charcoal/90 via-charcoal/45 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                  <span
                    className={`block font-display leading-[1.1] ${
                      i === 0
                        ? "text-[clamp(1.75rem,3.6vw,3.5rem)]"
                        : "text-[clamp(1.2rem,1.9vw,1.85rem)]"
                    }`}
                  >
                    {activity.name}
                  </span>
                  <span className="mt-2 block max-w-[34ch] text-[0.95rem] leading-snug max-md:hidden">
                    {activity.text}
                  </span>
                </figcaption>
              </figure>
            </Wipe>
          </li>
        ))}
      </ul>
    </section>
  );
}
