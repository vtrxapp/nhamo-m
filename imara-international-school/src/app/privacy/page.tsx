import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { photos } from "@/content/photos";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How this demonstration website treats your information.",
};

const parts = [
  {
    title: "What this site is",
    text: "Imara International School is a fictional school. This website is a design concept, and nobody is waiting to receive information through it.",
  },
  {
    title: "Forms",
    text: "The enquiry form and newsletter sign-up check what you type and then show a message. Nothing you enter is sent, stored or shared. It disappears when you close or reload the page.",
  },
  {
    title: "Cookies and tracking",
    text: "The site sets no cookies of its own and uses no advertising or analytics.",
  },
  {
    title: "WhatsApp and social links",
    text: "These open other companies’ services. Once you leave this site, their privacy policies apply.",
  },
  {
    title: "For a real school",
    text: "Before this design is used by a real school, this page must be replaced with a policy that explains how enquiries, children’s information and photographs are handled under Zimbabwean law.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" photo={photos.stoneWall} />
      <section data-tone="ivory" className="px-gutter pt-section pb-section">
        {parts.map((part) => (
          <div
            key={part.title}
            className="grid gap-x-10 gap-y-2 border-t border-earth/45 py-8 lg:grid-cols-12"
          >
            <h2 className="type-md lg:col-span-4">{part.title}</h2>
            <p className="max-w-[60ch] lg:col-span-7">{part.text}</p>
          </div>
        ))}
        <p className="border-t border-earth/45 pt-8 text-earth-deep">
          Questions about this concept: see {site.builtBy.name}.
        </p>
      </section>
    </>
  );
}
