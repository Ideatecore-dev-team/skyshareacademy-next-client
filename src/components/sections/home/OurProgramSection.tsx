"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

const programs = [
  {
    id: "talents",
    title: "Talents Academy",
    tagline: "Untuk Remaja & Pelajar",
    description:
      "Temukan bakat tersembunyimu, asah karakter sejati, dan wujudkan potensi terbaik bersama mentor berpengalaman. Program intensif 6 bulan penuh transformasi.",
    highlight: "Attitude · Knowledge · Spiritual",
    bgClass: "bg-talent-bg",
    accentClass: "bg-primary-1",
    textAccent: "text-primary-1",
    borderAccent: "border-primary-1",
    hoverText: "hover:text-neutral-white hover:bg-primary-1",
    href: "/ourprogram/talent",
    features: ["Mentoring 1-on-1", "Group Activities", "Character Building", "Portfolio Building"],
  },
  {
    id: "mentor",
    title: "Mentor Academy",
    tagline: "Untuk Agen Perubahan",
    description:
      "Jadilah mentor garuda yang menginspirasi generasi berikutnya. Program kepemimpinan intensif berbasis nilai Islami untuk membangun pembimbing teladan.",
    highlight: "Syakhsiyah Islamiyah · Daiyah",
    bgClass: "bg-mentor-bg",
    accentClass: "bg-secondary-1",
    textAccent: "text-secondary-1",
    borderAccent: "border-secondary-1",
    hoverText: "hover:text-neutral-white hover:bg-secondary-1",
    href: "/ourprogram/mentor",
    features: ["Leadership Training", "Mentoring Skills", "Islamic Values", "Community Building"],
  },
  {
    id: "parents",
    title: "Parents Academy",
    tagline: "Untuk Orang Tua",
    description:
      "Perkuat koneksi emosional dengan buah hati. Program eksklusif untuk orang tua agar bisa menjadi pendamping terbaik dalam tumbuh kembang anak.",
    highlight: "Connect · Guide · Inspire",
    bgClass: "bg-parent-bg",
    accentClass: "bg-primary-1",
    textAccent: "text-primary-1",
    borderAccent: "border-primary-1",
    hoverText: "hover:text-neutral-white hover:bg-primary-1",
    href: "/ourprogram/parents",
    features: ["Parenting Workshop", "Family Bonding", "Communication Skills", "Child Psychology"],
  },
];

function ProgramCard({ program }: { program: (typeof programs)[0] }) {
  return (
    <RevealItem className="h-full">
      <div className="group relative bg-neutral-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full card-3d border-b-4">
        {/* Card Header BG Image */}
        <div className="overflow-hidden rounded-t-2xl">
          <div className={`${program.bgClass} bg-cover bg-center h-52 relative flex flex-col justify-end p-6`}>
            <span className={`absolute top-4 right-4 ${program.accentClass} text-neutral-white text-xs font-semibold px-3 py-1.5 rounded-full shadow`}>
              {program.tagline}
            </span>
            <h3 className="text-neutral-white font-bold text-2xl drop-shadow-md">{program.title}</h3>
            <p className={`${program.textAccent} text-xs font-semibold mt-1 drop-shadow`}>{program.highlight}</p>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex flex-col flex-1">
          <p className="text-neutral-3 text-sm leading-relaxed mb-5">{program.description}</p>

          <div className="grid grid-cols-2 gap-2 mb-6">
            {program.features.map((f) => (
              <div key={f} className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${program.accentClass} flex-shrink-0`} />
                <span className="text-neutral-2 text-xs">{f}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto flex justify-center">
            <ButtonLink
              to={program.href}
              caption="Pelajari Lebih Lanjut"
              backgroundColor="bg-neutral-white"
              textColor={program.textAccent}
              className={`border-2 ${program.borderAccent} hover:bg-neutral-white/5 shadow-none hover:shadow-md w-fit`}
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </ButtonLink>
          </div>
        </div>
      </div>
    </RevealItem>
  );
}

export default function OurProgram() {
  return (
    <section id="program" className="py-20 lg:py-32 bg-neutral-white overflow-hidden">
      <Container>

        {/* Header */}
        <Reveal width="100%" className="text-center mb-16" delay={0.1}>
          <div className="inline-flex items-center gap-2 bg-primary-4/50 text-primary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Program Unggulan
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Pilih Jalur{" "}
            <span className="text-primary-1">Pertumbuhanmu</span>
          </h2>
          <p className="text-neutral-3 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Setiap individu punya jalur uniknya sendiri. Temukan program yang paling resonan dengan kebutuhanmu.
          </p>
        </Reveal>

        {/* Grid with Staggered Reveal */}
        <Reveal width="100%" staggerChildren={0.2} delay={0.3}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((p) => <ProgramCard key={p.id} program={p} />)}
          </div>
        </Reveal>

        {/* Bottom CTA */}
        <Reveal width="100%" className="text-center mt-12" delay={0.6}>
          <p className="text-neutral-3 text-sm mb-4">Butuh bantuan memilih program yang tepat?</p>
          <div className="flex justify-center">
            <ButtonLink
              to="/contactus"
              caption="Konsultasi Gratis dengan Tim Kami"
              backgroundColor="bg-primary-1"
              textColor="text-neutral-white"
              className="px-10 shadow-lg hover:shadow-xl btn-3d w-fit"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
