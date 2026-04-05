"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaGraduationCap } from "react-icons/fa";
import { MdOutlineManageAccounts, MdHealthAndSafety } from "react-icons/md";
import { GiOpenBook } from "react-icons/gi";
import Container from "@/components/ui/Container";

const advantages = [
  {
    title: "Peningkatan Kapasitas",
    description: "Meningkatkan mutu, pengetahuan, dan keterampilan (hard skill & soft skill) para mentor nasional.",
    icon: FaGraduationCap,
  },
  {
    title: "Manajemen Diri",
    description: "Mendapatkan ilmu manajemen diri dan pengelolaan kelompok mentoring secara strategis.",
    icon: MdOutlineManageAccounts,
  },
  {
    title: "Wawasan Keislaman",
    description: "Memperoleh pemahaman Islam yang syamil, mencakup akidah, akhlak, ibadah, dan fikih kontemporer.",
    icon: GiOpenBook,
  },
  {
    title: "Klinik Bimbingan",
    description: "Pelatihan intensif atau sesi perorangan untuk penguatan pengetahuan dan konsultasi berkala.",
    icon: MdHealthAndSafety,
  },
];

export default function MentorAbout() {
  return (
    <section className="py-20 lg:py-32 bg-blue-bg bg-cover bg-center relative">
      {/* Blue theme overlay */}
      <div className="absolute inset-0 bg-neutral-white/90" />
      
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Content */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 lg:w-24 lg:h-24 flex-shrink-0 animate-bounce-slow">
                <Image src="/images/mascot-icons/pose=10.webp" alt="Mascot" width={100} height={100} className="w-full h-auto" />
              </div>
              <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl leading-tight">
                Apa itu <span className="text-secondary-1">Mentor Academy?</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-neutral-2 text-base md:text-lg leading-relaxed mb-8">
              <p>
                Mentor Academy adalah rangkaian kegiatan yang bertujuan untuk meningkatkan kapasitas (kemampuan dan kapabilitas) para mentor, baik dalam <strong>soft skill</strong> maupun <strong>hard skill</strong>.
              </p>
              <p>
                Program ini dirancang agar mentor memiliki kapabilitas <strong>3K+1P: Komitmen, Konsisten, Kreatif, dan ber-Pengalaman</strong> dalam membimbing generasi penerus.
              </p>
            </div>

            <Link
              href="/ourprogram/mentor/activities"
              className="inline-flex items-center gap-2 bg-neutral-1 hover:bg-neutral-2 text-neutral-white font-bold text-sm px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Lihat Seluruh Kegiatan
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {advantages.map((item, i) => (
              <div 
                key={i}
                className="group bg-neutral-white border border-neutral-5 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start gap-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary-1 flex items-center justify-center text-neutral-white shadow-lg flex-shrink-0 group-hover:rotate-6 transition-transform">
                  <item.icon className="size-7" />
                </div>
                <div>
                  <h3 className="text-neutral-1 font-bold text-base mb-2">{item.title}</h3>
                  <p className="text-neutral-3 text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}