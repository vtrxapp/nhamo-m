import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/links";
import { photos } from "@/content/photos";

export default function NotFound() {
  return (
    <PageHero
      title="This path ends here."
      photo={photos.steppingStones}
      lede={
        <>
          <p>The page you were looking for has moved, or never existed.</p>
          <ButtonLink href="/" variant="ivory" className="mt-6">
            Back to the beginning
          </ButtonLink>
        </>
      }
    />
  );
}
