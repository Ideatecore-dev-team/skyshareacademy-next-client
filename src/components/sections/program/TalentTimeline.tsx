"use client";
import React from "react";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const timelinePhases = [
  {
    week: "Week 1 - 2",
    title: "Preparation & Planning",
    desc: "Persiapan dan rapat mentor untuk mendata keperluan mentor, jumlah member dan pola yang digunakan.",
    color: "bg-[#001125]",
    textColor: "text-white"
  },
  {
    week: "Week 3 - 4",
    title: "Oprec & Workshop Setup",
    desc: "Open Recruitment, pengisian kuisioner, interview, dan pengklasifikasian member, grade dan mentor yang akan mendampingi.",
    color: "bg-[#34BCEE]",
    textColor: "text-white"
  },
  {
    week: "Week 5 - 6",
    title: "GOM & Campaign Launch",
    desc: "Grand Opening Mentoring Skyshare Academy, parade foto & film, pengumuman classmates, pertemuan perdana.",
    color: "bg-[#001125]",
    textColor: "text-white"
  },
  {
    week: "Week 7 - 8",
    title: "Starting program & Maintenance",
    desc: "Program mulai berjalan dengan mengaktifasi 13 Tools dalam Talents Academy.",
    color: "bg-[#34BCEE]",
    textColor: "text-white"
  }
];

export default function TalentTimeline() {
  return (
    <section className="py-20 lg:py-24 bg-orange-bg bg-cover bg-center relative overflow-hidden border-b border-neutral-5">
      <div className="absolute inset-0 bg-neutral-white/95" />
      <Container className="relative z-10">
        <Reveal width="100%" className="text-center mb-16" delay={0.1}>
          <div className="inline-flex items-center gap-2 border border-secondary-1/50 text-secondary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Project Timeline
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[40px] leading-tight mb-4">
            Fase Program Talents
          </h2>
          <p className="text-neutral-3 text-base max-w-2xl mx-auto">
            Rangkaian sistem persiapan hingga peluncuran program dalam Talents Academy.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 relative max-w-4xl mx-auto">
          {/* Connector Line Desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-neutral-3/20 -translate-y-1/2 rounded-full z-0" />

          {timelinePhases.map((phase, i) => (
            <Reveal key={i} delay={i * 0.15} width="100%">
              <div className="relative z-10 group">
                <div className={`absolute -top-4 -left-4 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white shadow-md z-20 ${i % 2 === 0 ? 'bg-secondary-1' : 'bg-primary-1'} border-2 border-neutral-1 group-hover:scale-110 transition-transform`}>
                  0{i + 1}
                </div>
                <div className="p-8 rounded-2xl border border-neutral-1 shadow-[6px_6px_0px_0px_#001125] hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_#001125] transition-all duration-300 card-3d border-b-4 bg-white text-neutral-1">
                  <p className="text-sm font-bold text-secondary-1 mb-2 uppercase tracking-widest">{phase.week}</p>
                  <h3 className="font-bold text-xl mb-3 leading-tight">{phase.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-3">{phase.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
