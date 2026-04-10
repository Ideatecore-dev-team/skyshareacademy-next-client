import React from "react";
import skyshareApi from "@/lib/skyshareApi";
import TalentCta from "@/components/sections/program/CtaTalents";
import SkyshareAbout from "@/components/sections/program/AboutTalent";
import TalentTimeline from "@/components/sections/program/TalentTimeline";
import AlurAcara from "@/components/sections/program/AlurAcara";
import TimelineSkyshare from "@/components/sections/program/TimelineSkyshare";
import CurrentGroupTalent from "@/components/sections/program/CurrentGroupTalent";
import AllActivitiesSkyShare from "@/components/sections/program/AllActivitiesTalent";

async function getTalentData() {
  try {
    const response = await skyshareApi.get("/talent");
    return response.data.data || {};
  } catch (error) {
    console.error("Error fetching talent data:", error);
    return {};
  }
}

export const metadata = {
  title: "Talents Academy - Skyshare Academy",
  description: "Program pengembangan karakter dan potensi diri untuk remaja (SMP/SMA) melalui metode mentoring yang seru dan bermakna.",
};

export default async function TalentPage() {
  const talentData = await getTalentData();

  return (
    <div className="talent-academy">
      <TalentCta talent={talentData} />
      <SkyshareAbout />
      <TalentTimeline />
      <AlurAcara talent={talentData} />
      <TimelineSkyshare talent={talentData} />
      <CurrentGroupTalent />
      <AllActivitiesSkyShare talent={talentData} />
    </div>
  );
}
