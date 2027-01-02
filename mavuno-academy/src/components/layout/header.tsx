"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/ui/brand";
import { SmartLink, ButtonLink, buttonClass } from "@/components/ui/links";
import { nav, site, whatsappLink } from "@/content/site";

export function Header() {
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => menu.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-white transition-[background-color,padding] duration-500 ${
        solid ? "bg-green py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="flex items-center justify-between gap-4 px-gutter">
        <SmartLink href="/" aria-label={`${site.name}, home`}>
          <Wordmark />
        </SmartLink>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {nav.map((item) => (
            <SmartLink
              key={item.href}
              href={item.href}
              className="py-2 text-[0.975rem] font-medium"
            >
              <span className="bg-[linear-gradient(var(--color-gold),var(--color-gold))] bg-[length:0_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out-soft hover:bg-[length:100%_1px]">
                {item.label}
              </span>
            </SmartLink>
          ))}
          <ButtonLink
            href="/#enquiry"
            variant="gold"
            className="min-h-11! px-5! py-2!"
          >
            Enquire Now
          </ButtonLink>
        </nav>

        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-haspopup="dialog"
          className="-mr-2 flex min-h-11 items-center gap-2 px-2 font-medium sm:gap-2.5 xl:hidden"
        >
          <span className="max-[359px]:sr-only">Menu</span>
          <Menu aria-hidden="true" className="size-6" />
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="menu m-0 h-dvh max-h-none w-screen max-w-none flex-col overflow-y-auto bg-green-deep text-white open:flex"
      >
        <div className="flex items-center justify-between px-gutter py-5">
          <Wordmark />
          <button
            type="button"
            onClick={close}
            className="-mr-2 flex min-h-11 items-center gap-2 px-2 font-medium sm:gap-2.5"
          >
            <span className="max-[359px]:sr-only">Close</span>
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col px-gutter pt-4 pb-8"
        >
          <ul className="my-auto">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-white/20">
                <SmartLink
                  href={item.href}
                  onClick={close}
                  className="block py-3.5 font-display text-[clamp(1.75rem,7.6vw,2.6rem)] leading-tight"
                >
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <SmartLink
              href="/#enquiry"
              onClick={close}
              className={buttonClass("gold")}
            >
              Enquire Now
            </SmartLink>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className={buttonClass("outline")}
            >
              WhatsApp us
            </a>
          </div>
        </nav>
      </dialog>
    </header>
  );
}
