"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Wordmark } from "@/components/ui/brand";
import { ButtonLink, SmartLink } from "@/components/ui/links";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { photos, type Photo } from "@/content/photos";
import { nav, site, whatsappLink } from "@/content/site";

/** The photograph beside the full menu, for each page. */
const scenes: Record<string, Photo> = {
  "/": photos.stoneColumn,
  "/our-school": photos.veranda,
  "/learning": photos.libraryTall,
  "/campus": photos.entranceCourt,
  "/student-life": photos.footballDusk,
  "/admissions": photos.timberDoor,
  "/journal": photos.benchStone,
  "/contact": photos.pathEvening,
};

export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [away, setAway] = useState(false);
  // Pictures in the menu are only fetched once somebody opens it.
  const [opened, setOpened] = useState(false);
  const [scene, setScene] = useState("/");
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      // Steps aside while reading down, returns on the way up.
      if (Math.abs(y - last) > 6) {
        setAway(y > last && y > window.innerHeight * 0.6);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const open = () => {
    setOpened(true);
    menu.current?.showModal();
  };
  const close = () => menu.current?.close();
  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,padding,translate] duration-700 ease-settle focus-within:translate-y-0 ${
        solid
          ? "bg-ivory py-3.5 text-forest"
          : "bg-transparent py-5 text-ivory lg:py-7"
      } ${away ? "-translate-y-full" : ""}`}
    >
      <div className="flex items-center justify-between gap-6 px-gutter">
        <SmartLink href="/">
          <Wordmark />
          <span className="sr-only">, home</span>
        </SmartLink>

        <div className="flex items-center gap-4 sm:gap-8">
          <nav aria-label="Main" className="hidden gap-8 lg:flex">
            {nav.slice(0, 4).map((item) => (
              <SmartLink
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="py-2 text-[1rem] font-medium"
              >
                <span className="rule-link-quiet">{item.label}</span>
              </SmartLink>
            ))}
          </nav>
          <ButtonLink
            href="/admissions"
            variant={solid ? "forest" : "ivory"}
            className="min-h-11! px-4! py-2! max-[359px]:hidden sm:px-5!"
          >
            Admissions
          </ButtonLink>
          <button
            type="button"
            onClick={open}
            aria-haspopup="dialog"
            className="-mr-2 flex min-h-11 items-center gap-3 px-2 font-medium"
          >
            <span className="max-sm:sr-only">Menu</span>
            <span aria-hidden="true" className="grid w-7 gap-[0.45rem]">
              <span className="h-px bg-current" />
              <span className="h-px bg-current" />
            </span>
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="menu m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-forest text-ivory"
      >
        <div className="grid h-full lg:grid-cols-[1fr_38vw]">
          <div className="flex h-full flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-gutter py-5 lg:py-7">
              <Wordmark />
              <button
                type="button"
                onClick={close}
                className="-mr-2 flex min-h-11 items-center gap-3 px-2 font-medium"
              >
                Close
                <X aria-hidden="true" strokeWidth={1.25} className="size-7" />
              </button>
            </div>

            <nav aria-label="All pages" className="my-auto px-gutter py-6">
              <ul>
                {nav.map((item, i) => (
                  <li
                    key={item.href}
                    className="menu-item"
                    style={{ "--i": i } as CSSProperties}
                  >
                    <SmartLink
                      href={item.href}
                      onClick={close}
                      onPointerEnter={() => setScene(item.href)}
                      onFocus={() => setScene(item.href)}
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                      className="inline-block py-1 font-display text-[clamp(2.1rem,min(9.4vw,7.6svh),4.75rem)] leading-[1.06] tracking-[-0.025em] transition-[opacity,translate] duration-500 ease-settle hover:translate-x-3"
                    >
                      <span className="rule-link-quiet pb-0!">
                        {item.label}
                      </span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div
              className="menu-item flex flex-wrap items-center gap-x-8 gap-y-2 px-gutter pt-2 pb-7 lg:pb-9"
              style={{ "--i": nav.length } as CSSProperties}
            >
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 font-medium"
              >
                <WhatsAppIcon className="size-5" />
                <span className="rule-link-quiet">Ask us on WhatsApp</span>
              </a>
              <p className="text-sage">{site.location}</p>
            </div>
          </div>

          <div className="relative max-lg:hidden" aria-hidden="true">
            {opened &&
              Object.entries(scenes).map(([href, photo]) => (
                <Image
                  key={href}
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 38vw, 1px"
                  quality={60}
                  placeholder="blur"
                  style={{ objectPosition: photo.focus }}
                  className={`object-cover transition-[opacity,scale] duration-[1.2s] ease-settle ${
                    scene === href
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                />
              ))}
          </div>
        </div>
      </dialog>
    </header>
  );
}
