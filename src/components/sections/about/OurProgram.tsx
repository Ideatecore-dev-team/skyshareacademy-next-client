"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const programs = [
  {
    id: "talent",
    logo: "/images/Talent-logo.png",
    title: "Talents Academy",
    description:
      "Talents Academy berfokus pada pengembangan potensi dan karakter diri anggota, didasarkan pada pendekatan teman sebaya.",
    path: "/ourprogram/talent",
    bgClass: "bg-talent-bg",
    accentClass: "bg-primary-1",
    textAccent: "text-primary-1",
    borderAccent: "border-primary-1",
    tagline: "Untuk Remaja & Pelajar",
    badge: "Active",
  },
  {
    id: "mentor",
    logo: "/images/Mentor-logo.png",
    title: "Mentor Academy",
    description:
      "Mentor Academy bertujuan untuk meningkatkan kapabilitas pembimbing agar selaras dengan generasi Z, Alpha, & Beta.",
    path: "/ourprogram/mentor",
    bgClass: "bg-mentor-bg",
    accentClass: "bg-secondary-1",
    textAccent: "text-secondary-1",
    borderAccent: "border-secondary-1",
    tagline: "Untuk Agen Perubahan",
    badge: "Active",
  },
  {
    id: "parents",
    logo: "/images/Parents-logo.png",
    title: "Parents Academy",
    description:
      "Parents Academy dirancang untuk orang tua anggota Talents Academy, memastikan kesamaan visi dalam pembentukan karakter dan pengembangan potensi.",
    path: null,
    bgClass: "bg-parent-bg",
    accentClass: "bg-primary-1",
    textAccent: "text-primary-1",
    borderAccent: "border-primary-1",
    tagline: "Untuk Orang Tua",
    badge: "Coming Soon",
  },
];

export default function OurProgram() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <Container>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-1 w-8 rounded-full bg-primary-1" />
            <span className="text-primary-1 font-semibold text-sm uppercase tracking-widest">Program</span>
            <div className="h-1 w-8 rounded-full bg-primary-1" />
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Program <span className="text-primary-1">Kami</span>
          </h2>
          <p className="text-neutral-3 text-base md:text-lg max-w-2xl mx-auto">
            Temukan jalur pertumbuhanmu dalam ekosistem mentoring Skyshare Academy.
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((p) => (
            <div
              key={p.id}
              className="group bg-neutral-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col h-full card-3d border-b-4"
            >
              {/* Card Header with BG */}
              <div className={`${p.bgClass} bg-cover bg-center h-52 relative flex flex-col justify-end p-6`}>
                <span className={`absolute top-4 right-4 ${p.badge === "Coming Soon" ? "bg-neutral-white/20 backdrop-blur-md border border-neutral-white/30" : p.accentClass} text-neutral-white text-xs font-semibold px-3 py-1.5 rounded-full`}>
                  {p.badge}
                </span>
                <div className="w-16 h-16 bg-neutral-white/20 rounded-xl backdrop-blur-sm flex items-center justify-center mb-3">
                  <Image src={p.logo} alt={p.title} width={48} height={48} style={{ height: "auto" }} className="object-contain" sizes="48px" />
                </div>
                <h3 className="text-neutral-white font-bold text-2xl drop-shadow-md">{p.title}</h3>
                <p className={`text-primary-3 text-xs font-semibold mt-1 drop-shadow`}>{p.tagline}</p>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-neutral-3 text-sm leading-relaxed mb-6 flex-1">{p.description}</p>
                {p.path ? (
                  <Link
                    href={p.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className={`w-full flex items-center justify-center gap-2 border-[1.5px] ${p.borderAccent} ${p.accentClass} text-neutral-white font-bold text-sm px-6 py-3 rounded-xl transition-all duration-300 btn-3d`}
                    style={{ 
                      boxShadow: `4px 4px 0px 0px #001125`,
                    }}
                  >
                    Pelajari Lebih Lanjut
                    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                ) : (
                  <div className="w-full flex items-center justify-center gap-2 border-2 border-neutral-4 text-neutral-4 font-semibold text-sm px-6 py-3 rounded-xl cursor-not-allowed">
                    Coming Soon
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}