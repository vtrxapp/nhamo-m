import Image from "next/image";
import { Lines } from "@/components/ui/Lines";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PlaitMark } from "@/components/ui/Plait";
import { shots } from "@/data/images";
import { contact, hours, whatsapp } from "@/data/site";

const sky = "#e1dad4";

export function Contact() {
  const { src, alt, at } = shots.silhouette;
  return (
    <section id="contact" data-tone-zone="light" className="relative overflow-hidden text-espresso" style={{ background: sky }} aria-labelledby="contact-title">
      {/* The photograph's own sky carries on across the page */}
      <div className="absolute inset-y-0 left-0 hidden w-[58%] lg:block" style={{ maskImage: "linear-gradient(90deg, #000 62%, transparent)" }}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 58vw, 1px" quality={68} className="object-cover" style={{ objectPosition: at }} />
      </div>

      <div className="shell relative grid gap-y-14 lg:min-h-[max(100svh,58rem)] lg:grid-cols-12 lg:gap-x-8 lg:pb-16">
        <div className="lg:col-span-12"><SectionLabel n="10" aside="Placeholder details">Contact</SectionLabel>
        </div>
        <Lines id="contact-title" className="display display-lg lg:col-span-7 lg:col-start-6" lines={["Come as you are.", "Leave feeling", <em key="e">exceptional.</em>]} />

        <div className="grid content-end gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          <div data-rise>
            <h3 className="font-semibold">Talk to us</h3>
            <p className="mt-3">
              WhatsApp {contact.whatsappDisplay}
              <br />
              {contact.emailDisplay}
              <br />
              <span className="note opacity-85">Demonstration contact details</span>
            </p>
            <a className="btn btn-dark mt-5" href={whatsapp("Hello MUSA STUDIO, I would like to ask about an appointment.")} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
            <p className="mt-4">
              <a className="rule-link font-semibold" href={contact.instagramHref} target="_blank" rel="noreferrer">Instagram</a>{" "}
              <span className="note opacity-85">{contact.instagramDisplay}</span>
            </p>
          </div>
          <div data-rise>
            <h3 className="font-semibold">Opening hours</h3>
            <dl className="mt-3">
              {hours.map(([d, h]) => (
                <div key={d} className="flex justify-between gap-4 border-b border-espresso/20 py-2">
                  <dt>{d}</dt>
                  <dd className="tabular-nums">{h}</dd>
                </div>
              ))}
            </dl>
            <p className="note mt-2 opacity-85">Illustrative hours</p>
          </div>

          <div data-rise className="relative isolate overflow-hidden bg-espresso text-ivory sm:col-span-2">
            <svg aria-hidden="true" viewBox="0 0 600 220" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full text-terracotta opacity-45" fill="none" stroke="currentColor">
              {[26, 52, 80, 110, 142, 178, 218, 262].map((r) => (
                <path key={r} d={`M${452 - r * 1.35} ${104 + r * 0.1}C${452 - r * 1.3} ${104 - r * 0.9} ${452 + r * 0.5} ${104 - r * 1.05} ${452 + r * 1.15} ${104 - r * 0.28}S${452 + r * 0.6} ${104 + r * 1.02} ${452 - r * 0.2} ${104 + r * 0.9}S${452 - r * 1.4} ${104 + r * 0.7} ${452 - r * 1.35} ${104 + r * 0.1}Z`} />
              ))}
            </svg>
            <div className="flex min-h-52 items-end justify-between gap-6 p-6">
              <div>
                <p className="display display-md">Harare, Zimbabwe</p>
                <p className="note mt-2 opacity-85">Map placeholder. A pin belongs here once there is an address.</p>
                <a className="rule-link mt-2 text-[0.9375rem] font-semibold" href={contact.mapHref} target="_blank" rel="noreferrer">Open Harare in Maps</a>
              </div>
              <PlaitMark className="mb-8 mr-[9%] h-12 w-auto shrink-0 text-champagne max-sm:hidden" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-4 aspect-[4/5] lg:hidden" style={{ maskImage: "linear-gradient(180deg, transparent, #000 22%)" }}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 1px, 100vw" quality={55} className="object-cover object-bottom" />
      </div>
    </section>
  );
}
