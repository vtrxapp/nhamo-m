import jacarandas from "@/assets/photos/footer-jacaranda.jpg";
import { Mark } from "@/components/ui/brand";
import { SmartLink, ButtonLink } from "@/components/ui/links";
import { Parallax } from "@/components/ui/motion";
import { FULL_BLEED, Photo } from "@/components/ui/photo";
import { SocialIcon } from "@/components/ui/social-icons";
import { site, whatsappLink } from "@/content/site";
import { stages } from "@/content/stages";

const columns = [
  {
    title: "About",
    links: [
      { label: "Our School", href: "/our-school" },
      { label: "Our Campus", href: "/#campus" },
      { label: "News", href: "/#news" },
    ],
  },
  {
    title: "Academics",
    links: stages.map((stage) => ({
      label: stage.name,
      href: `/academics/${stage.slug}`,
    })),
  },
  {
    title: "Student Life",
    links: [
      { label: "Life at Mavuno", href: "/#student-life" },
      { label: "Student stories", href: "/#stories" },
      { label: "Our community", href: "/#community" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "How it works", href: "/#admissions" },
      { label: "Start an enquiry", href: "/#enquiry" },
      { label: "Book a visit", href: "/#visit" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Get in touch", href: "/#contact" },
      { label: "WhatsApp", href: whatsappLink() },
      { label: "Email", href: `mailto:${site.email}` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-green-deep text-white">
      <div className="relative">
        <Parallax className="h-[64svh] min-h-[420px] lg:h-[88svh]" amount={8}>
          <Photo
            photo={{
              src: jacarandas,
              alt: "An avenue of jacaranda trees in full bloom",
              position: "50% 60%",
            }}
            sizes={FULL_BLEED}
          />
        </Parallax>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-green-deep)_2%,rgb(11_40_33/0.82)_36%,rgb(11_40_33/0.25)_72%,rgb(11_40_33/0.1))]"
        />
        <div className="absolute inset-x-0 bottom-0 px-gutter pb-10">
          <Mark className="h-14 w-auto text-gold lg:h-20" />
          <p className="display-hero mt-6 max-w-[10ch]">{site.tagline}</p>
        </div>
      </div>

      <div aria-hidden="true" className="frieze mx-gutter text-gold" />

      <div className="grid gap-12 px-gutter py-14 lg:grid-cols-12 lg:gap-x-10 lg:py-20">
        <div className="lg:col-span-4">
          <p className="font-display text-3xl">{site.name}</p>
          <p className="mt-4 max-w-[38ch] text-white/85">{site.description}</p>
          <ButtonLink href="/#enquiry" variant="gold" className="mt-7">
            Enquire Now
          </ButtonLink>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5"
        >
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-semibold text-gold">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => {
                  const className =
                    "inline-block py-1.5 leading-snug text-white/90 hover:text-white hover:underline underline-offset-4";
                  return (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <SmartLink href={link.href} className={className}>
                          {link.label}
                        </SmartLink>
                      ) : (
                        <a href={link.href} className={className}>
                          {link.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="small flex flex-col gap-5 border-t border-white/20 px-gutter pt-6 pb-10 text-white/85 lg:pb-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-x-6 gap-y-1 lg:flex-row lg:items-center">
          <p>
            &copy; {site.copyrightYear} {site.name}. A fictional school: this is
            a concept website.
          </p>
          <p>
            Built by{" "}
            <a
              href={site.builtBy.href}
              target="_blank"
              rel="noreferrer"
              className="inline-block py-2 font-semibold text-white underline underline-offset-4 transition-colors hover:text-gold"
            >
              {site.builtBy.name}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <SmartLink
            href="/privacy"
            className="py-2 underline underline-offset-4"
          >
            Privacy Policy
          </SmartLink>
          <ul className="flex" aria-label="Social media">
            {site.socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="grid size-11 place-items-center transition-colors hover:text-gold"
                >
                  <SocialIcon name={social.name} className="size-4.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
