import deskPhoto from "@/assets/photos/story-desk.jpg";
import studyPhoto from "@/assets/photos/story-study.jpg";
import { ArrowLink } from "@/components/ui/links";
import { Parallax, Reveal, Wipe } from "@/components/ui/motion";
import { Photo } from "@/components/ui/photo";

export function Story() {
  return (
    <section id="our-school" className="overflow-hidden pt-section pb-section">
      <Reveal className="px-gutter">
        <h2 className="display-xl max-w-[15ch] text-green">
          Education is more than what happens in a classroom.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-y-12 lg:mt-20 lg:grid-cols-12 lg:gap-x-10">
        <Wipe className="max-lg:mr-gutter lg:col-span-7">
          <Parallax className="aspect-5/4 lg:aspect-auto lg:h-[min(62vw,860px)]">
            <Photo
              photo={{
                src: studyPhoto,
                alt: "Three students in white and navy uniforms working through a problem together",
                position: "55% 50%",
              }}
              sizes="(min-width: 1024px) 94vw, 110vw"
            />
          </Parallax>
        </Wipe>

        <div className="flex flex-col justify-between gap-14 px-gutter lg:col-span-5 lg:pl-4">
          <Reveal>
            <p className="lede max-w-[44ch]">
              At Mavuno Academy, we believe education should develop the whole
              person. We combine academic ambition with creativity, discipline,
              curiosity and character, preparing learners to contribute
              meaningfully to their communities and the wider world.
            </p>
            <ArrowLink href="/our-school" className="mt-6 text-green">
              Learn About Our School
            </ArrowLink>
          </Reveal>

          {/* Drops below the large photograph on wide screens. */}
          <Wipe delay={0.15} className="ml-auto w-[72%] lg:-mb-24 lg:w-[86%]">
            <div className="relative aspect-4/3">
              <Photo
                photo={{
                  src: deskPhoto,
                  alt: "A student smiling as she writes at her desk",
                  position: "60% 40%",
                }}
                sizes="(min-width: 1024px) 32vw, 72vw"
              />
            </div>
          </Wipe>
        </div>
      </div>
    </section>
  );
}
