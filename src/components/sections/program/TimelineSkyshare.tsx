"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";

interface TimelineSkyshareProps {
  parents?: any;
  talent?: any;
  mentor?: any;
}

export default function TimelineSkyshare({ parents, talent, mentor }: TimelineSkyshareProps) {
  const timelineImageSrc = parents?.gambar_timeline || talent?.gambar_timeline || mentor?.gambar_timeline;

  return (
    <section className="py-20 lg:py-32 bg-neutral-white relative overflow-hidden">
      <Container className="relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary-4/60 text-secondary-1 text-xs font-bold px-4 py-2 rounded-full mb-4">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
            JADWAL PROGRAM
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-5xl">
            Timeline <span className="text-secondary-1">Acara</span>
          </h2>
          <p className="mt-4 text-neutral-3 text-sm md:text-base max-w-2xl">
            Pantau jadwal penting dan milestone utama dalam perjalanan pengembangan dirimu bersama Skyshare Academy.
          </p>
        </div>

        {timelineImageSrc ? (
          <div className="group relative bg-background border border-neutral-1 rounded-xl p-4 lg:p-10 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden card-3d border-b-4">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary-1/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative flex flex-col lg:flex-row-reverse items-center gap-10">
              {/* Image Container */}
              <div className="flex-1 w-full relative">
                <Image
                  src={timelineImageSrc}
                  alt="Timeline Acara"
                  width={1152}
                  height={600}
                  className="w-full h-auto rounded-xl border-[1.5px] border-neutral-1 shadow-lg transform group-hover:scale-[1.02] transition-all duration-500"
                />
              </div>

              {/* Mascot Side (Desktop) */}
              <div className="hidden lg:flex flex-col items-center w-64 text-center">
                <div className="size-48 mb-4 transform hover:-rotate-12 transition-transform duration-500">
                  <Image
                    src="/images/mascot-icons/pose=1.webp"
                    alt="Mascot"
                    width={200}
                    height={200}
                    className="drop-shadow-2xl"
                  />
                </div>
                <p className="text-neutral-3 text-xs leading-relaxed italic">
                  &quot;Ikuti langkah-langkah penting dalam timeline acara kami untuk pengalaman terbaik!&quot;
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-20 text-center border-2 border-dashed border-neutral-5 rounded-2xl">
            <p className="text-neutral-3">Informasi timeline belum tersedia secara visual.</p>
          </div>
        )}
      </Container>

      {/* Decorative BG element */}
      <div className="absolute -top-20 -right-20 size-80 bg-secondary-4/30 blur-[100px] rounded-full" />
    </section>
  );
}