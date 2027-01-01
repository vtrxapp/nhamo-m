import type { Metadata } from "next";
import avenue from "@/assets/photos/contact-avenue.jpg";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { partnership } from "@/content/home";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our School",
  description: `What ${site.name} believes about education, and how those beliefs shape the school day.`,
};

const beliefs = [
  {
    title: "Ambition with warmth",
    text: "We ask a great deal of learners, and we give them the support to meet it. High standards work best when a child knows they are liked.",
  },
  {
    title: "Character, practised daily",
    text: "Integrity, discipline and responsibility are learned by doing: keeping a promise, owning a mistake, looking after something shared.",
  },
  {
    title: "Rooted here, ready for anywhere",
    text: "We are proudly Zimbabwean. Learners who know their own languages, history and culture have something to bring to the wider world.",
  },
];

export default function OurSchoolPage() {
  return (
    <>
      <PageHero
        title="A school for the whole person"
        photo={{
          src: avenue,
          alt: "A quiet road lined with jacaranda trees in bloom",
          position: "50% 62%",
        }}
      />

      <section className="grid gap-y-12 px-gutter pt-section pb-section lg:grid-cols-12 lg:gap-x-10">
        <Reveal className="lg:col-span-5">
          <h2 className="display-lg text-green">What we believe</h2>
          <p className="lede mt-6 max-w-[38ch]">{site.description}</p>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          {beliefs.map((belief) => (
            <Reveal
              key={belief.title}
              className="border-t border-green/30 py-8"
            >
              <h3 className="display-md text-green">{belief.title}</h3>
              <p className="mt-3 max-w-[56ch]">{belief.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sage px-gutter py-section">
        <Reveal>
          <h2 className="display-lg max-w-[16ch] text-green">
            Working with families
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-9 lg:grid-cols-3">
          {partnership.map((item) => (
            <div key={item.title}>
              <h3 className="display-md text-green">{item.title}</h3>
              <p className="mt-3 max-w-[42ch]">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <ButtonLink href="/#visit" variant="green">
            Book a School Visit
          </ButtonLink>
          <ButtonLink
            href="/#academics"
            variant="outline"
            className="text-green hover:bg-green! hover:text-white!"
          >
            See our programmes
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
