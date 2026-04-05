import Hero from "@/components/sections/home/Hero";
import AboutSection from "@/components/sections/home/AboutSection";
import OurProgramSection from "@/components/sections/home/OurProgramSection";
import BenefitSection from "@/components/sections/home/BenefitSection";
import Testimoni from "@/components/sections/home/Testimoni";
import HomeArticle from "@/components/sections/home/HomeArticle";
import OurImpact from "@/components/sections/home/OurImpact";
import Partner from "@/components/sections/home/Partner";
import skyshareApi from "@/lib/skyshareApi";

export const metadata = {
  title: "Skyshare Academy - Berkembang Bersama",
  description:
    "Skyshare Academy Indonesia — lembaga pengembangan potensi diri, karakter, dan mentoring untuk remaja dan orang tua sejak 2006.",
};

async function getLatestArticles() {
  try {
    const response = await skyshareApi.get("/article");
    return response.data.data.slice(0, 3) || [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const latestArticles = await getLatestArticles();

  return (
    <div>
      <Hero />
      <AboutSection />
      <OurProgramSection />
      <BenefitSection />
      <Testimoni />
      <HomeArticle initialArticles={latestArticles} />
      <OurImpact />
      <Partner />
    </div>
  );
}
