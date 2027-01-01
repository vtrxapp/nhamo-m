import academicPhoto from "@/assets/photos/pillar-academic.jpg";
import belongingPhoto from "@/assets/photos/pillar-belonging.jpg";
import characterPhoto from "@/assets/photos/pillar-character.jpg";
import creativityPhoto from "@/assets/photos/pillar-creativity.jpg";
import { Parallax, Reveal, Wipe } from "@/components/ui/motion";
import { FULL_BLEED, Photo } from "@/components/ui/photo";

/** Four values, four compositions. They should never read as a card row. */
export function Approach() {
  return (
    <section aria-labelledby="approach-heading">
      <Reveal className="px-gutter pt-section pb-14 lg:pb-24">
        <h2
          id="approach-heading"
          className="max-w-[20ch] text-[clamp(2.1rem,4.6vw,4.75rem)] leading-[1.06] font-medium tracking-[-0.035em]"
        >
          An education built around the whole learner.
        </h2>
      </Reveal>

      {/* 1. Tall portrait, text hung from its top edge. */}
      <div className="grid gap-8 px-gutter pb-section lg:grid-cols-12 lg:gap-x-10">
        <Wipe className="lg:col-span-4 lg:col-start-2">
          <div className="relative aspect-4/5 lg:aspect-3/4">
            <Photo
              photo={{
                src: academicPhoto,
                alt: "A student writing with full concentration at his desk",
                position: "30% 30%",
              }}
              sizes="(min-width: 1024px) 34vw, 100vw"
            />
          </div>
        </Wipe>
        <Reveal className="lg:col-span-6 lg:col-start-7">
          <h3 className="display-xl text-green">Academic Excellence</h3>
          <p className="lede mt-6 max-w-[38ch]">
            Encouraging curiosity, critical thinking and a strong foundation for
            lifelong learning.
          </p>
        </Reveal>
      </div>

      {/* 2. Full bleed, text on the photograph. */}
      <div className="relative flex min-h-[78svh] items-end overflow-hidden bg-green-deep text-white lg:min-h-[92svh]">
        <Parallax className="absolute! inset-0">
          <Photo
            photo={{
              src: characterPhoto,
              alt: "Students in uniform standing in class, with a smiling classmate seated between them",
              position: "50% 45%",
            }}
            sizes={FULL_BLEED}
          />
        </Parallax>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-green-deep via-green-deep/45 via-45% to-transparent"
        />
        <Reveal className="relative flex w-full flex-col gap-6 px-gutter pb-14 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
          <h3 className="display-xl max-w-[10ch]">Character and Leadership</h3>
          <p className="lede max-w-[34ch]">
            Developing confidence, integrity, responsibility and the ability to
            lead.
          </p>
        </Reveal>
      </div>

      {/* 3. Even split, photograph to the page edge. */}
      <div className="grid bg-sage lg:grid-cols-2">
        <Reveal className="flex flex-col justify-between gap-16 px-gutter py-16 lg:py-24">
          <h3 className="display-lg max-w-[11ch] text-green">
            Creativity and Innovation
          </h3>
          <p className="lede max-w-[36ch]">
            Giving learners opportunities to explore ideas, solve problems and
            think independently.
          </p>
        </Reveal>
        <Wipe className="aspect-4/3 lg:aspect-auto lg:min-h-[640px]">
          <div className="relative h-full">
            <Photo
              photo={{
                src: creativityPhoto,
                alt: "Two young people building a small robot together",
                position: "60% 50%",
              }}
              sizes="(min-width: 1024px) 67vw, 100vw"
            />
          </div>
        </Wipe>
      </div>

      {/* 4. Photograph first, text tucked under its right-hand side. */}
      <div className="pt-section">
        <Wipe className="mr-gutter lg:mr-[22vw]">
          <Parallax className="aspect-4/3 lg:aspect-video">
            <Photo
              photo={{
                src: belongingPhoto,
                alt: "Three students leaning together at a classroom window",
                position: "50% 40%",
              }}
              sizes="(min-width: 1024px) 78vw, 100vw"
            />
          </Parallax>
        </Wipe>
        <Reveal className="grid gap-6 px-gutter pt-8 lg:grid-cols-12 lg:gap-x-10 lg:pt-12">
          <h3 className="display-lg max-w-[12ch] text-green lg:col-span-5 lg:col-start-3">
            Community and Belonging
          </h3>
          <p className="lede max-w-[36ch] lg:col-span-5">
            Creating an environment where learners respect one another, build
            friendships and grow together.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
