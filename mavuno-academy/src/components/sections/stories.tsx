import { DemoNote } from "@/components/ui/demo-note";
import { Reveal, Wipe } from "@/components/ui/motion";
import { Photo } from "@/components/ui/photo";
import { students } from "@/content/home";

function Profile({ student }: { student: (typeof students)[number] }) {
  return (
    <article className="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-end gap-5 sm:gap-7">
      <Wipe>
        <div className="relative aspect-3/4">
          <Photo photo={student} sizes="(min-width: 1024px) 21vw, 42vw" />
        </div>
      </Wipe>
      <Reveal>
        <h3 className="font-display text-[clamp(2rem,3.4vw,3.4rem)] leading-none text-green">
          {student.name}
        </h3>
        <p className="small mt-2 font-semibold">{student.stage}</p>
        <p className="mt-4 max-sm:text-[0.975rem] max-sm:leading-normal">
          {student.story}
        </p>
        <p className="small mt-4 border-t border-green/30 pt-3">
          {student.interest}
        </p>
      </Reveal>
    </article>
  );
}

export function Stories() {
  const [tinashe, rudo, tawanda, chiedza] = students;

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="grid gap-x-12 gap-y-14 bg-sage px-gutter pt-section pb-section lg:grid-cols-2"
    >
      {/* Two offset columns, so the page reads as a spread and not a table. */}
      <div className="flex flex-col gap-14 lg:gap-24">
        <Reveal>
          <h2
            id="stories-heading"
            className="display-xl max-w-[9ch] text-green"
          >
            Every learner has a story.
          </h2>
          <DemoNote className="mt-7 max-w-[46ch]">
            Fictional demonstration profiles. The names, stories and ambitions
            are invented, and the people pictured come from a free photo
            library.
          </DemoNote>
        </Reveal>
        <Profile student={rudo} />
        <Profile student={chiedza} />
      </div>
      <div className="flex flex-col gap-14 lg:gap-32 lg:pt-44">
        <Profile student={tinashe} />
        <Profile student={tawanda} />
      </div>
    </section>
  );
}
