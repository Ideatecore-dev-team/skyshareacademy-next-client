import { MentorActivitiesHeader } from "@/components/sections/program/MentorActivities/MentorActivitiesHeader";
import { MentorActivitiesWhat } from "@/components/sections/program/MentorActivities/MentorActivitiesWhat";

export const metadata = {
  title: "Kegiatan Mentor Academy - Skyshare Academy",
  description: "Daftar kegiatan Mentor Academy Skyshare Academy.",
};

export default function MentorActivitiesPage() {
  return (
    <>
      <MentorActivitiesHeader />
      <MentorActivitiesWhat />
    </>
  );
}
