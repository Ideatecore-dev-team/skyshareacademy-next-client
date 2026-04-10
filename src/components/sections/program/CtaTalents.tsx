"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

interface SkyshareCtaProps {
  talent: any;
}

export default function SkyshareCta({ talent }: SkyshareCtaProps) {
  return (
    <section className="relative min-h-screen flex items-center bg-talent-bg bg-cover bg-center pt-32 pb-20 overflow-hidden">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-neutral-1/60 backdrop-blur-[2px]" />
      
      <Container className="relative z-10 w-full">
        <Reveal staggerChildren={0.2} delay={0.1} y={20}>
          <div className="max-w-3xl">
            
            {/* Logo & Headline Container */}
            <div className="flex flex-col items-start gap-6 mb-8">
              <RevealItem>
                <div className="bg-neutral-white/10 backdrop-blur-md p-4 rounded-2xl border border-neutral-white/10 shadow-2xl card-3d border-b-4">
                  <Image 
                    src="/images/Talent-logo.webp" 
                    alt="Talents Academy Logo" 
                    width={120} 
                    height={120} 
                    className="w-24 lg:w-32 h-auto drop-shadow-xl"
                    sizes="(max-width: 1024px) 96px, 128px"
                  />
                </div>
              </RevealItem>
              
              <RevealItem>
                <div className="inline-flex items-center gap-2 bg-primary-1/20 border border-primary-1/40 text-primary-3 text-xs font-semibold px-4 py-2 rounded-full mb-2">
                  <span className="w-2 h-2 rounded-full bg-primary-1 animate-pulse" />
                  Pendaftaran Season 6 Dibuka
                </div>
              </RevealItem>

              <RevealItem>
                <h1 className="text-neutral-white font-bold text-4xl md:text-6xl lg:text-7xl leading-tight">
                  Talents <span className="text-primary-1">Academy</span>
                </h1>
              </RevealItem>
            </div>

            <RevealItem>
              <p className="text-neutral-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
                Temukan potensi terbaikmu melalui program mentoring sebaya yang interaktif, menantang, dan bermakna. Saatnya membangun karakter unggul untuk masa depan gemilang.
              </p>
            </RevealItem>

            {/* Action Buttons */}
            <RevealItem>
              <div className="flex flex-wrap gap-4">
                <ButtonLink
                  to={talent.link_join_program || "#"}
                  caption={talent.link_cta || "Daftar Sekarang"}
                  backgroundColor="bg-primary-1"
                  textColor="text-neutral-white"
                  className="px-10 btn-3d"
                >
                  <svg className="size-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </ButtonLink>
                
                <ButtonLink
                  to={talent.file_booklet || "#"}
                  caption="Unduh Booklet"
                  backgroundColor="bg-neutral-white"
                  textColor="text-neutral-1"
                  className="px-10 btn-3d mb-2 sm:mb-0"
                />
              </div>
            </RevealItem>

            {/* Quick Stats */}
            <RevealItem>
              <div className="mt-16 flex items-center gap-8 border-t border-neutral-white/10 pt-8">
                <div>
                  <p className="text-primary-1 font-bold text-xl uppercase tracking-widest">6 Bulan</p>
                  <p className="text-neutral-white/50 text-xs">Durasi Program</p>
                </div>
                <div className="w-px h-10 bg-neutral-white/10" />
                <div>
                  <p className="text-primary-1 font-bold text-xl uppercase tracking-widest">Mentoring</p>
                  <p className="text-neutral-white/50 text-xs">Metode Belajar</p>
                </div>
              </div>
            </RevealItem>
          </div>
        </Reveal>
      </Container>

      {/* Decorative Mascot */}
      <div className="absolute -bottom-10 -right-10 opacity-30 pointer-events-none hidden lg:block group">
        <Image 
          src="/images/mascot-icons/pose=7.webp" 
          alt="Mascot" 
          width={400} 
          height={400} 
          className="group-hover:rotate-6 transition-transform duration-700"
          sizes="400px"
        />
      </div>
    </section>
  );
}
