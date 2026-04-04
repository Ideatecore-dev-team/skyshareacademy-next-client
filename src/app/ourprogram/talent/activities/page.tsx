import { TalentsActivitiesHeader } from "@/components/sections/program/TalentsActivities/TalentsActivitiesHeader";
import { TalentsActivitiesWhat } from "@/components/sections/program/TalentsActivities/TalentsActivitiesWhat";

export const metadata = {
  title: "Kegiatan Talent Academy - Skyshare Academy",
  description: "Daftar kegiatan Talent Academy Skyshare Academy.",
};

export default function TalentActivitiesPage() {
  return (
    <>
      <TalentsActivitiesHeader />
      <TalentsActivitiesWhat />
    </>
  );
}
