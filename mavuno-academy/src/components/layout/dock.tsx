"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { MessageCircleMore } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BackToTop } from "@/components/layout/back-to-top";
import { Mark } from "@/components/ui/brand";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { whatsappLink } from "@/content/site";

// Downloaded the first time someone opens the chat.
const ChatPanel = dynamic(() => import("./chat-panel"), { ssr: false });

/**
 * The floating buttons: chat, WhatsApp and back to top. Chat and WhatsApp
 * arrive once the hero has gone and step aside for the enquiry form, the
 * contact section and the footer, which offer the same things.
 */
export function Dock() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [near, setNear] = useState(false);
  const [chat, setChat] = useState<"unused" | "open" | "closed">("unused");
  const chatButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setNear(onScreen.size > 0);
    });
    document
      .querySelectorAll("#enquiry, #contact, body > footer")
      .forEach((element) => observer.observe(element));

    // Gone means gone: the hero's last edge has passed under the header.
    const hero = document.querySelector("[data-hero]");
    const onScroll = () =>
      setPast(!hero || hero.getBoundingClientRect().bottom <= 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const open = chat === "open";
  const visible = past && !near && !open;

  const close = (restoreFocus: boolean) => {
    setChat("closed");
    if (restoreFocus) {
      // The button cannot take focus until it has begun to fade back in.
      window.setTimeout(
        () => chatButton.current?.focus({ preventScroll: true }),
        80,
      );
    }
  };

  return (
    <>
      <BackToTop visible={past && !open} raised={visible} />

      <div
        inert={!visible}
        className={`fixed right-3 bottom-4 z-30 flex items-center gap-2 transition-[translate,opacity,visibility] duration-500 ease-out-soft sm:right-[4.5rem] ${
          visible ? "visible opacity-100" : "invisible translate-y-24 opacity-0"
        }`}
      >
        <button
          ref={chatButton}
          type="button"
          onClick={() => setChat("open")}
          aria-haspopup="dialog"
          aria-label="Chat with our assistant"
          className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-green shadow-[0_8px_28px_rgb(11_40_33/0.24)] transition-[background-color,color,scale] duration-300 hover:bg-gold active:scale-95 active:bg-gold"
        >
          <MessageCircleMore aria-hidden="true" className="size-6" />
        </button>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="group flex h-14 items-center gap-3 rounded-full bg-white pr-6 pl-1 text-green shadow-[0_8px_28px_rgb(11_40_33/0.24)] transition-[background-color,scale] duration-300 hover:bg-gold active:scale-[0.98] active:bg-gold"
        >
          <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-green">
            <Mark className="h-5.5 w-auto text-gold" />
            <span className="absolute -right-0.5 -bottom-0.5 grid size-5 place-items-center rounded-full bg-white">
              <WhatsAppIcon className="size-4" />
            </span>
          </span>
          <span className="whitespace-nowrap">
            <span className="block text-[1.0625rem] leading-tight font-semibold">
              Talk to us
            </span>
            <span className="mt-0.5 block text-[0.8rem] leading-tight text-charcoal">
              <span className="max-sm:hidden">Admissions &middot; </span>
              Replies on WhatsApp
            </span>
          </span>
        </a>
      </div>

      {chat !== "unused" && <ChatPanel open={open} onClose={close} />}
    </>
  );
}
