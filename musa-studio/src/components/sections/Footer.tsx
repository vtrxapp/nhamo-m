import Image from "next/image";
import { BookLink } from "@/components/ui/BookLink";
import { Lines } from "@/components/ui/Lines";
import { PlaitLine } from "@/components/ui/Plait";
import { Wordmark } from "@/components/ui/Wordmark";
import { shots } from "@/data/images";
import { services } from "@/data/services";
import { contact, nav, whatsapp } from "@/data/site";

export function Footer() {
  return (
    <footer data-tone-zone="dark" className="overflow-hidden bg-espresso text-ivory">
      <div className="h-3 text-terracotta"><PlaitLine vertical={false} className="block" /></div>
      <div className="shell pb-10 pt-[clamp(4rem,8vw,8rem)]">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <Lines as="p" className="display display-lg lg:col-span-8" lines={["Beauty,", <em key="e">shaped around you.</em>]} />
          <div className="lg:col-span-4 lg:justify-self-end"><BookLink className="btn btn-ivory">Book an appointment</BookLink></div>
        </div>

        <div className="mt-[clamp(4rem,7vw,7rem)] grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="label mb-3 opacity-70">Explore</h2>
            <ul>{nav.map((l) => <li key={l.href}><a href={l.href} className="quiet-link inline-block py-1.5">{l.label}</a></li>)}</ul>
          </nav>
          <div className="lg:col-span-3 lg:col-start-10 lg:row-start-1">
            <h2 className="label mb-3 opacity-70">Contact</h2>
            <p className="py-1.5">Harare, Zimbabwe</p>
            <p><a className="quiet-link inline-block py-1.5" href={whatsapp("Hello MUSA STUDIO, I have a question.")} target="_blank" rel="noreferrer">WhatsApp</a></p>
            <p><a className="quiet-link inline-block py-1.5" href={contact.instagramHref} target="_blank" rel="noreferrer">Instagram</a></p>
            <p className="note mt-2 opacity-70">Placeholder links</p>
          </div>
          <div className="col-span-2 lg:col-span-6 lg:col-start-4">
            <h2 className="label mb-3 opacity-70">Services</h2>
            <ul className="grid grid-cols-2 gap-x-6">
              {services.map((s) => <li key={s.id}><BookLink service={s.id} label={`Book ${s.name}`} className="quiet-link inline-block py-1.5">{s.name}</BookLink></li>)}
            </ul>
          </div>
        </div>

        <div className="note mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-ivory/20 pt-4">
          <p>© {new Date().getFullYear()} MUSA STUDIO. A fictional salon.</p>
          <p>Built by <a className="rule-link inline-block !py-1" href="https://zvikolabz.dev" target="_blank" rel="noreferrer">zvikolabz.dev</a></p>
        </div>
      </div>
      <div aria-hidden="true" data-part className="relative mx-[var(--gutter)] mb-[var(--gutter)] aspect-[1158/250] overflow-hidden">
        <div className="part-in"><div><Image src={shots.knotlessJoy.src} alt="" fill sizes="96vw" quality={55} className="object-cover object-[50%_71%]" /></div></div>
        <Wordmark cutout gap={3} className="absolute inset-0 h-full w-full scale-[1.004] text-espresso" />
      </div>
    </footer>
  );
}
