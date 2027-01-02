import { ButtonLink } from "@/components/ui/links";
import { Fill } from "@/components/ui/picture";
import { photos } from "@/content/photos";

/** A framed view that opens until it fills the screen. */
export function CloserLook() {
  return (
    <section data-tone="sand" className="relative">
      <div className="expand relative isolate flex h-[120svh] min-h-[42rem] items-end overflow-hidden bg-forest-deep text-ivory">
        <div className="absolute inset-0 -z-10">
          <Fill photo={photos.sunriseMasvingo} sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-forest),rgb(30_48_40/0.72)_34%,transparent_64%)]" />
        </div>
        <div className="grid w-full gap-x-10 gap-y-8 px-gutter pb-16 lg:grid-cols-12 lg:items-end lg:pb-24">
          <h2 className="type-mega lg:col-span-8">
            More than a place to learn.{" "}
            <span className="block text-sand">A place to belong.</span>
          </h2>
          <div className="lg:col-span-4 lg:pb-4">
            <p className="max-w-[36ch] text-[1.125rem]">
              The best way to understand the school is to stand in it. Come on
              an ordinary morning.
            </p>
            <ButtonLink
              href="/admissions#visit"
              variant="ivory"
              className="mt-6"
            >
              Experience Imara
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
