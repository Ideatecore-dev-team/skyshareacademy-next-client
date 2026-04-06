import TagLine from "@/components/sections/about/TagLine";
import { About } from "@/components/sections/about/About";
import Visi from "@/components/sections/about/Visi";
import Misi from "@/components/sections/about/Misi";
import OurProgram from "@/components/sections/about/OurProgram";
import OrganizationalStructure from "@/components/sections/about/OrganizationalStructure";
import CooperationSection from "@/components/sections/about/CooperationSection";

export const metadata = {
  title: "Tentang Kami - Skyshare Academy",
  description: "Mengenal lebih dekat Skyshare Academy Indonesia, visi, misi, dan program kami.",
};

export default function AboutUsPage() {
  return (
    <div className="aboutus background">
      <TagLine />
      <About />
      <Visi />
      <Misi />
      <OrganizationalStructure />
      <CooperationSection />
      <OurProgram />
    </div>
  );
}
