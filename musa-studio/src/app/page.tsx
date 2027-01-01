import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Parting } from "@/components/sections/Parting";
import { Philosophy } from "@/components/sections/Philosophy";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Gallery } from "@/components/sections/Gallery";
import { Stylists } from "@/components/sections/Stylists";
import { Booking } from "@/components/sections/Booking";
import { Voices } from "@/components/sections/Voices";
import { Journal } from "@/components/sections/Journal";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Parting />
        <Philosophy />
        <Services />
        <Experience />
        <Gallery />
        <Stylists />
        <Booking />
        <Voices />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
