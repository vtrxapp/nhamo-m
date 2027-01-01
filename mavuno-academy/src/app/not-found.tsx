import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/links";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero title="We can’t find that page.">
      <p className="lede mt-6 max-w-[40ch]">
        It may have moved. The home page has everything about the school, and
        the enquiry form if you have a question.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="gold">
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/#enquiry" variant="outline">
          Make an enquiry
        </ButtonLink>
      </div>
    </PageHero>
  );
}
