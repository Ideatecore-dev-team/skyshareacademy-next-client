import React from "react";
import skyshareApi from "@/lib/skyshareApi";
import MentorCta from "@/components/sections/program/CtaMentor";
import Mentorabout from "@/components/sections/program/AboutMentor";
import MentorParticipants from "@/components/sections/program/MentorParticipants";
import AllActivitiesMentorAcademy from "@/components/sections/program/AllActivitiesMentor";
import TimelineSkyshare from "@/components/sections/program/TimelineSkyshare";
import AlurAcara from "@/components/sections/program/AlurAcara";

async function getMentorData() {
  try {
    const response = await skyshareApi.get("/mentor");
    return response.data.data || {};
  } catch (error) {
    console.error("Error fetching mentor data:", error);
    return {};
  }
}

export const metadata = {
  title: "Mentor Academy - Skyshare Academy",
  description: "Program pelatihan dan sertifikasi bagi calon mentor yang ingin berkontribusi dalam pengembangan potensi generasi muda Indonesia.",
};

export default async function MentorPage() {
  const mentorData = await getMentorData();

  return (
    <div>
      <MentorCta mentor={mentorData} />
      <Mentorabout />
      <AlurAcara mentor={mentorData} />
      <TimelineSkyshare mentor={mentorData} />
      <MentorParticipants />
      <AllActivitiesMentorAcademy mentor={mentorData} />
    </div>
  );
}
