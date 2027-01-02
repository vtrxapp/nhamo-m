import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How the ${site.name} concept website handles personal information.`,
};

const sections = [
  {
    title: "What this website collects",
    text: "Nothing. Mavuno Academy is a fictional school and this is a concept website. The enquiry form and the chat assistant run entirely in your browser. What you type is not sent, saved or shared.",
  },
  {
    title: "Links to other services",
    text: "WhatsApp, Google Maps and social media links open services run by other companies. Their own privacy policies apply once you leave this site.",
  },
  {
    title: "Before a real launch",
    text: "A working school website would need its own policy here. It should say what information is collected about parents and children, why, how long it is kept, who can see it and how to ask for it to be corrected or deleted. Have it reviewed against Zimbabwean data protection law.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <div className="mx-auto max-w-[46rem] px-5 pt-14 pb-section lg:pt-20">
        {sections.map((section) => (
          <section
            key={section.title}
            className="border-b border-green/30 py-9 last:border-0"
          >
            <h2 className="display-md text-green">{section.title}</h2>
            <p className="mt-3">{section.text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
