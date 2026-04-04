import Hero from "@/components/sections/home/Hero";
import Testimoni from "@/components/sections/home/Testimoni";
import HomeArticle from "@/components/sections/home/HomeArticle";
import BecomeMentor from "@/components/sections/home/BecomeMentor";
import OurImpact from "@/components/sections/home/OurImpact";
import Partner from "@/components/sections/home/Partner";
import SambutanHome from "@/components/sections/home/SambutanHome";
import skyshareApi from "@/lib/skyshareApi";

async function getLatestArticles() {
  try {
    const response = await skyshareApi.get("/article");
    return response.data.data.slice(0, 3) || [];
  } catch (error) {
    console.error("Error fetching latest articles:", error);
    return [];
  }
}

export const metadata = {
  title: "Skyshare Academy - Find Your Potential",
  description: "Skyshare Academy Indonesia merupakan lembaga pengembangan potensi diri dan kelas karakter minat bakat yang terinspirasi dari Mentoring Project di Harvard.",
};

export default async function Home() {
  const latestArticles = await getLatestArticles();

  return (
    <div className="home">
      <Hero />
      <Testimoni />
      <HomeArticle initialArticles={latestArticles} />
      <BecomeMentor />
      <OurImpact />
      <Partner />
      <SambutanHome />
    </div>
  );
}
