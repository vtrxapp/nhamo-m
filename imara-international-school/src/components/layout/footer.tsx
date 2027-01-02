import { Newsletter } from "./newsletter";
import { Wordmark } from "@/components/ui/brand";
import { SmartLink } from "@/components/ui/links";
import { SocialIcon, WhatsAppIcon } from "@/components/ui/social-icons";
import { nav, site, whatsappLink } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative z-10 bg-forest text-ivory">
      <div className="px-gutter pt-20 pb-8 lg:pt-28">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-lg max-w-[12ch]">{site.tagline}</p>
            <p className="mt-6 max-w-[42ch] text-sand-pale">
              A concept independent school in Zimbabwe, from early childhood to
              Advanced Level.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="sm:max-lg:col-span-1 lg:col-span-3"
          >
            <ul className="columns-2 gap-8 lg:columns-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <SmartLink
                    href={item.href}
                    className="inline-flex min-h-10 items-center"
                  >
                    <span className="rule-link-quiet">{item.label}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <Newsletter />
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-1">
              {site.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2.5"
                  >
                    <SocialIcon name={social.name} className="size-4.5" />
                    <span className="rule-link-quiet">{social.name}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5"
                >
                  <WhatsAppIcon className="size-4.5" />
                  <span className="rule-link-quiet">WhatsApp enquiry</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-x-10 gap-y-8 lg:mt-28">
          <Wordmark />
          <address className="text-quiet not-italic">
            {site.location}
            <br />
            <a href={site.phone.href}>{site.phone.display}</a>
            {", "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.contactIsPlaceholder && (
              <span className="text-sage"> (placeholder details)</span>
            )}
          </address>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-t border-sage/40 pt-6 sm:pr-16 text-[0.875rem] text-sand-pale">
          <p>
            &copy; {site.copyrightYear} {site.name}. A fictional school, created
            as a design concept.
          </p>
          <p className="flex flex-wrap gap-x-7">
            <SmartLink
              href="/privacy"
              className="inline-flex min-h-10 items-center"
            >
              <span className="rule-link-quiet">Privacy Policy</span>
            </SmartLink>
            <a
              href={site.builtBy.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center"
            >
              <span>
                Built by <span className="rule-link">{site.builtBy.name}</span>
              </span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
