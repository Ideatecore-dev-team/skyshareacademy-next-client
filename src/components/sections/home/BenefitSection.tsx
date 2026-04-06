"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const benefits = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: "Mentor Berpengalaman",
    desc: "Dipandu oleh mentor terlatih dengan rekam jejak nyata dalam pengembangan diri remaja dan kepemimpinan.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Komunitas Positif",
    desc: "Bergabung dengan ribuan alumni sefrekuensi dari seluruh Indonesia yang saling menginspirasi dan mendukung.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
    title: "Kurikulum Teruji",
    desc: "Terinspirasi dari Harvard Mentoring Project (1997), diadaptasi untuk konteks budaya dan nilai Indonesia.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
        <polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
    title: "Hasil Terukur",
    desc: "Program terstruktur dengan indikator pertumbuhan yang jelas — bukan sekadar workshop biasa.",
  },
];

const stats = [
  { num: "21", label: "Provinsi di Indonesia" },
  { num: "55+", label: "Kabupaten/Kota" },
  { num: "3000+", label: "Alumni Aktif" },
  { num: "18thn", label: "Pengalaman" },
];

export default function BenefitSection() {
  return (
    <section className="bg-blue-bg bg-cover bg-center py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-neutral-1/80" />
      <Container className="relative z-10">

        {/* Header */}
        <Reveal width="100%" className="text-center mb-16" delay={0.1}>
          <div className="inline-flex items-center gap-2 border border-secondary-1/50 text-secondary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>
            </svg>
            Mengapa Kami Berbeda
          </div>
          <h2 className="text-neutral-white font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Nilai-Nilai yang Kami Jaga
          </h2>
          <p className="text-neutral-5 text-base md:text-lg max-w-xl mx-auto">
            Bukan sekadar program, tapi ekosistem pertumbuhan yang holistik dan terukur.
          </p>
        </Reveal>

        {/* Benefits Grid */}
        <Reveal width="100%" staggerChildren={0.15} delay={0.3}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((b, i) => (
              <RevealItem key={i}>
                <div
                  className="group bg-neutral-white/10 backdrop-blur-sm border border-neutral-white/20 hover:bg-neutral-white/20 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-full card-3d border-b-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary-1/20 border border-secondary-1/30 flex items-center justify-center text-secondary-1 mb-4 group-hover:bg-secondary-1 group-hover:text-neutral-white transition-all duration-300">
                    {b.icon}
                  </div>
                  <h3 className="text-neutral-white font-bold text-lg mb-3">{b.title}</h3>
                  <p className="text-neutral-4 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </RevealItem>
            ))}
          </div>
        </Reveal>

        {/* Stats & Illustration Row */}
        <div className="border-t border-neutral-white/10 pt-16 mt-8">
          <Reveal width="100%" y={30} delay={0.4}>
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              {/* Map Illustration */}
              <div className="w-full lg:w-3/5">
                <div className="text-center lg:text-left mb-8">
                  <h3 className="text-neutral-white font-bold text-2xl md:text-3xl mb-3">Jangkauan Kami</h3>
                  <p className="text-neutral-4 text-sm md:text-base">Membangun ekosistem kepemimpinan dari ujung barat hingga timur Nusantara.</p>
                </div>
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[5/3]">
                  <Image 
                    src="/images/idmap.svg" 
                    alt="Peta Jangkauan di Indonesia" 
                    fill 
                    className="object-contain opacity-90 drop-shadow-2xl"
                  />
                </div>
              </div>

              {/* Stats Grid */}
              <div className="w-full lg:w-2/5">
                <div className="grid grid-cols-2 gap-8 md:gap-12">
                  {stats.map((stat, i) => (
                    <div key={i} className="flex flex-col text-center lg:text-left">
                      <p className="text-primary-1 font-bold text-4xl md:text-5xl lg:text-[56px] leading-none mb-3 drop-shadow-md">
                        {stat.num}
                      </p>
                      <p className="text-neutral-4 text-sm md:text-base font-medium border-t-2 border-secondary-1/30 pt-3 inline-block w-full text-center lg:text-left">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
