import { Admissions } from "@/components/sections/admissions";
import { CloserLook } from "@/components/sections/closer-look";
import { ConnectedPlan } from "@/components/sections/connected-plan";
import { Environments } from "@/components/sections/environments";
import { Hero } from "@/components/sections/hero";
import { Journal } from "@/components/sections/journal";
import { Materials } from "@/components/sections/materials";
import { People } from "@/components/sections/people";
import { Philosophy } from "@/components/sections/philosophy";
import { Projects } from "@/components/sections/projects";
import { Spaces } from "@/components/sections/spaces";
import { Stages } from "@/components/sections/stages";
import { StudentLife } from "@/components/sections/student-life";

export default function HomePage() {
  return (
    <>
      {/* The hero holds still while the first page slides up over it. */}
      <div>
        <Hero />
        <div className="relative z-10 paper">
          <Philosophy />
        </div>
      </div>
      <div className="relative z-10 paper">
        <Environments />
        <ConnectedPlan />
        <Spaces />
        <Stages />
        <Materials />
        <StudentLife />
        <People />
        <Projects />
        <Admissions />
        <Journal />
        <CloserLook />
      </div>
    </>
  );
}
