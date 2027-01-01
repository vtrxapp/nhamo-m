import { Reveal, Wipe } from "@/components/ui/motion";
import { Photo } from "@/components/ui/photo";
import { community, partnership } from "@/content/home";

function Person({
  person,
  aspect,
}: {
  person: (typeof community)[number];
  aspect: string;
}) {
  return (
    <figure>
      <Wipe>
        <div className={`relative ${aspect}`}>
          <Photo
            photo={person}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      </Wipe>
      <figcaption className="pt-4">
        <span className="display-md block text-green">{person.name}</span>
        <span className="mt-1.5 block max-w-[36ch]">{person.text}</span>
      </figcaption>
    </figure>
  );
}

export function Community() {
  const [learners, teachers, parents, alumni, wider] = community;

  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="px-gutter pt-section pb-section"
    >
      <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <h2 id="community-heading" className="display-xl text-green">
              Stronger together.
            </h2>
            <p className="lede mt-6 max-w-[32ch]">
              A school is the people who show up for each other. These are ours.
            </p>
          </Reveal>
        </div>

        <div className="grid items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-8 lg:gap-x-10 lg:gap-y-20">
          <Person person={learners} aspect="aspect-3/4" />
          <div className="sm:mt-32">
            <Person person={parents} aspect="aspect-4/5" />
          </div>
          <div className="sm:col-span-2">
            <Person person={teachers} aspect="aspect-4/3 sm:aspect-16/10" />
          </div>
          <div className="sm:mt-24">
            <Person person={wider} aspect="aspect-4/3" />
          </div>
          <Person person={alumni} aspect="aspect-3/4" />
        </div>
      </div>

      <dl className="mt-20 grid gap-x-10 border-t border-green/30 lg:mt-28 lg:grid-cols-3">
        {partnership.map((item) => (
          <div
            key={item.title}
            className="max-lg:border-b max-lg:border-green/30 max-lg:py-7 lg:pt-7"
          >
            <dt className="display-md text-green">{item.title}</dt>
            <dd className="mt-3 max-w-[42ch]">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
