import { Academics } from "@/components/sections/academics";
import { Admissions } from "@/components/sections/admissions";
import { Approach } from "@/components/sections/approach";
import { Campus } from "@/components/sections/campus";
import { Community } from "@/components/sections/community";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Impact } from "@/components/sections/impact";
import { News } from "@/components/sections/news";
import { Stories } from "@/components/sections/stories";
import { Story } from "@/components/sections/story";
import { StudentLife } from "@/components/sections/student-life";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <Impact />
      <Approach />
      <Academics />
      <StudentLife />
      <Campus />
      <Community />
      <Stories />
      <News />
      <Admissions />
      <Contact />
    </>
  );
}
