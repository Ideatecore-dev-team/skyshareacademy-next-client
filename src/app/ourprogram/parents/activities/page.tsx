import ParentsActivitiesHero from "@/components/sections/program/ActivitiesHeroParents";
import ParentsActivitiesCarousel from "@/components/sections/program/ActivitiesCarouselParents";

export const metadata = {
  title: "Kegiatan Parents Academy - Skyshare Academy",
  description: "Daftar kegiatan Parents Academy Skyshare Academy.",
};

export default function ParentsActivitiesPage() {
  return (
    <>
      <ParentsActivitiesHero />
      <ParentsActivitiesCarousel />
    </>
  );
}
