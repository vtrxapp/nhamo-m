import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { SampleNote } from "@/components/ui/brand";
import { photos } from "@/content/photos";
import { community, educators } from "@/content/school";

export function People() {
  return (
    <section id="people" data-tone="sand" className="pt-section pb-section">
      <div className="grid gap-x-10 gap-y-12 px-gutter lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <h2 className="type-xl">
            Every great environment is shaped by its people.
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
          <ul>
            {community.map((group) => (
              <li
                key={group.name}
                className="border-t border-earth/45 py-3 leading-snug"
              >
                <span className="font-semibold">{group.name}</span>{" "}
                <span className="text-earth-deep">{group.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="relative mt-16 lg:mt-28">
        <Picture
          photo={photos.teacherDesk}
          sizes="(min-width: 1024px) 84vw, 100vw"
          className="aspect-[5/4] sm:aspect-[16/9] lg:mr-[16vw] lg:aspect-[2/1]"
        />
        <div className="bg-forest px-gutter py-12 text-ivory lg:absolute lg:right-gutter lg:-bottom-24 lg:w-[32rem] lg:px-12 lg:py-14">
          <h3 className="type-lg">Close enough to notice.</h3>
          <p className="mt-5">
            The most important space at Imara is the one between an educator and
            a learner. It is small on purpose. Teachers pull up a chair, lean in
            and take the time to see how each one thinks.
          </p>
        </div>
      </div>

      <div className="mt-20 px-gutter lg:mt-52">
        <ul className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {educators.map((person, i) => (
            <li
              key={person.name}
              className={i % 2 ? "max-lg:mt-12 lg:mt-20" : undefined}
            >
              <Picture
                photo={person.photo}
                sizes="(min-width: 1024px) 23vw, 46vw"
                className="aspect-[4/5]"
                delay={i * 0.08}
                still
              />
              <h3 className="type-sm mt-4">{person.name}</h3>
              <p className="text-quiet text-earth-deep">{person.role}</p>
              <p className="mt-3 max-w-[30ch] leading-[1.55] max-sm:hidden">
                ‘{person.quote}’
              </p>
            </li>
          ))}
        </ul>
        <SampleNote className="mt-12 max-w-[56ch] text-earth-deep">
          Sample profiles. These people, names and words are invented, and the
          photographs are of models. Replace them with your own team.
        </SampleNote>
      </div>
    </section>
  );
}
