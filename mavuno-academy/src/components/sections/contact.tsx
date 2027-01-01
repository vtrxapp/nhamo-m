import { MapPin } from "lucide-react";
import { ArrowLink, ButtonLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { SocialIcon, WhatsAppIcon } from "@/components/ui/social-icons";
import { site, whatsappLink } from "@/content/site";

export function Contact() {
  const placeholder = site.contactIsPlaceholder && (
    <span className="small block font-normal text-stone">Placeholder</span>
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="grid gap-y-14 pt-section lg:grid-cols-12"
    >
      <Reveal className="px-gutter lg:col-span-7 lg:pb-section">
        <h2 id="contact-heading" className="display-xl max-w-[11ch] text-green">
          Come and experience Mavuno.
        </h2>
        <p className="lede mt-6 max-w-[42ch]">
          The best way to understand a school is to spend a morning in it. Tell
          us when suits you and we will show you around.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/#visit" variant="green" className="max-sm:flex-1">
            Book a School Visit
          </ButtonLink>
          <ButtonLink
            href={whatsappLink()}
            variant="outline"
            className="text-green hover:bg-green! hover:text-white! max-sm:flex-1"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp us
          </ButtonLink>
        </div>

        <address className="mt-14 not-italic">
          <dl className="grid max-w-2xl gap-x-10 border-t border-green/30 sm:grid-cols-2">
            <div className="border-b border-green/30 py-5">
              <dt className="small font-semibold">Telephone</dt>
              <dd className="mt-1 text-xl font-semibold text-green">
                <a href={site.phone.href}>{site.phone.display}</a>
                {placeholder}
              </dd>
            </div>
            <div className="border-b border-green/30 py-5">
              <dt className="small font-semibold">Email</dt>
              <dd className="mt-1 text-xl font-semibold break-words text-green">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                {placeholder}
              </dd>
            </div>
          </dl>
        </address>

        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Social media">
          {site.socials.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="grid size-12 place-items-center text-green shadow-[inset_0_0_0_1px_currentColor] transition-colors hover:bg-green hover:text-white"
              >
                <SocialIcon name={social.name} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="relative min-h-[26rem] bg-sage lg:col-span-5">
        {site.mapEmbedUrl ? (
          <iframe
            src={site.mapEmbedUrl}
            title={`Map showing ${site.name}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-end overflow-hidden p-gutter lg:p-12">
            {/* An abstract street plan. It is not a map of any real place. */}
            <svg
              viewBox="0 0 400 500"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full text-green/20"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeWidth="9"
                d="M-10 330C90 300 150 210 200 180S330 110 410 120M130-10c20 90 50 140 70 190s40 190 30 330"
              />
              <path
                strokeWidth="2.5"
                d="M-10 90 170 130M-10 190l150 50M60-10l20 130-20 130 30 260M250-10l-10 170M320-10l10 125-30 120 40 275M200 260l210-40M215 350l200-30M225 430l190-10M-10 420l230-30"
              />
            </svg>
            <MapPin
              aria-hidden="true"
              className="absolute top-[30%] left-1/2 size-12 -translate-x-1/2 fill-gold text-green"
              strokeWidth={1.5}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-sage from-45% to-transparent"
            />
            <p className="relative font-display text-3xl text-green">
              {site.location}
            </p>
            <p className="relative mt-1 max-w-[32ch]">
              Map placeholder. A campus address and live map go here.
            </p>
            <ArrowLink
              href={site.mapLink}
              className="relative mt-2 self-start text-green"
            >
              Open Harare in Google Maps
            </ArrowLink>
          </div>
        )}
      </div>
    </section>
  );
}
