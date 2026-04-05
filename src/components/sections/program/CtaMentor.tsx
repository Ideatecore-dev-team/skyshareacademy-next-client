"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

interface MentorCtaProps {
  mentor: any;
}

export default function MentorCta({ mentor }: MentorCtaProps) {
  return (
    <section className="relative min-h-screen flex items-center bg-mentor-bg bg-cover bg-center pt-32 pb-20 overflow-hidden">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-neutral-1/65 backdrop-blur-[2px]" />
      
      <Container className="relative z-10 w-full">
        <div className="max-w-3xl">
          
          {/* Logo & Headline Container */}
          <div className="flex flex-col items-start gap-6 mb-8">
            <div className="bg-neutral-white/10 backdrop-blur-md p-4 rounded-3xl border border-neutral-white/10 shadow-2xl">
              <Image 
                src="/images/Mentor-logo.png" 
                alt="Mentor Academy Logo" 
                width={120} 
                height={120} 
                className="w-24 lg:w-32 h-auto drop-shadow-xl filter brightness-0 invert"
              />
            </div>
            
            <div className="inline-flex items-center gap-2 bg-secondary-1/20 border border-secondary-1/40 text-secondary-1 text-xs font-semibold px-4 py-2 rounded-full mb-2">
              <span className="w-2 h-2 rounded-full bg-secondary-1 animate-pulse" />
              Menuju Generasi Emas 2045
            </div>

            <h1 className="text-neutral-white font-bold text-4xl md:text-6xl lg:text-7xl leading-tight">
              Mentor <span className="text-secondary-1">Academy</span>
            </h1>
          </div>

          <p className="text-neutral-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            Jadilah agen perubahan yang inspiratif. Bekali dirimu dengan kemampuan mentoring kelas dunia untuk membimbing generasi muda Indonesia menjadi pemimpin yang bertaqwa dan berkarakter.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              href={mentor.link_join_program || "#"}
              className="inline-flex items-center justify-center bg-secondary-1 hover:bg-secondary-2 text-neutral-white font-bold text-sm md:text-base px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            >
              {mentor.link_cta || "Gabung Mentor"}
              <svg className="size-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            
            <Link
              href={mentor.file_booklet || "#"}
              target="_blank"
              className="inline-flex items-center justify-center bg-neutral-white/10 hover:bg-neutral-white/20 border border-neutral-white/20 backdrop-blur-md text-neutral-white font-semibold text-sm md:text-base px-8 py-4 rounded-full transition-all duration-300 active:scale-95"
            >
              Unduh Kurikulum
              <svg className="size-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 flex items-center gap-8 border-t border-neutral-white/10 pt-8">
            <div>
              <p className="text-secondary-1 font-bold text-xl uppercase tracking-widest">Leadership</p>
              <p className="text-neutral-white/50 text-xs">Fokus Utama</p>
            </div>
            <div className="w-px h-10 bg-neutral-white/10" />
            <div>
              <p className="text-secondary-1 font-bold text-xl uppercase tracking-widest">Syakhsiyah</p>
              <p className="text-neutral-white/50 text-xs">Pembentukan</p>
            </div>
          </div>
        </div>
      </Container>

      {/* Decorative Mascot */}
      <div className="absolute -bottom-10 -right-10 opacity-30 pointer-events-none hidden lg:block group">
        <Image 
          src="/images/mascot-icons/pose=8.webp" 
          alt="Mascot" 
          width={400} 
          height={400} 
          className="group-hover:rotate-6 transition-transform duration-700"
        />
      </div>
    </section>
  );
}
