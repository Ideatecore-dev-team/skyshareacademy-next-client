"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";

interface AlurAcaraProps {
  parents?: any;
  talent?: any;
  mentor?: any;
}

export default function AlurAcara({ parents, talent, mentor }: AlurAcaraProps) {
  const timelineImageSrc =
    parents?.gambar_alur_acara || talent?.gambar_alur_acara || mentor?.gambar_alur_acara;

  return (
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <Container className="relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-neutral-5 text-neutral-1 text-xs font-bold px-4 py-2 rounded-full mb-4">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
            PROSES PROGRAM
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-5xl">
            Alur <span className="text-primary-1">Acara</span>
          </h2>
          <p className="mt-4 text-neutral-3 text-sm md:text-base max-w-2xl">
            Ikuti setiap tahapan program kami untuk memastikan pengalaman belajar yang optimal dan terstruktur.
          </p>
        </div>

        {timelineImageSrc ? (
          <div className="group relative bg-neutral-white border border-neutral-1 rounded-xl p-4 lg:p-10 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden card-3d border-b-4">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-4/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative flex flex-col lg:flex-row items-center gap-10">
              {/* Image Container */}
              <div className="flex-1 w-full relative">
                <Image
                  src={timelineImageSrc}
                  alt="Alur Acara"
                  width={1152}
                  height={600}
                  className="w-full h-auto rounded-xl border-[1.5px] border-neutral-1 shadow-lg transform group-hover:scale-[1.02] transition-all duration-500"
                />
              </div>

              {/* Mascot Side (Desktop) */}
              <div className="hidden lg:flex flex-col items-center w-64 text-center">
                <div className="size-48 mb-4 transform hover:rotate-12 transition-transform duration-500">
                  <Image
                    src="/images/mascot-icons/pose=5.webp"
                    alt="Mascot"
                    width={200}
                    height={200}
                    className="drop-shadow-2xl"
                  />
                </div>
                <p className="text-neutral-3 text-xs leading-relaxed italic">
                  &quot;Jelajahi setiap langkahnya untuk memahami prosesnya dengan lebih baik!&quot;
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-20 text-center border-2 border-dashed border-neutral-5 rounded-2xl">
            <p className="text-neutral-3">Informasi alur acara belum tersedia.</p>
          </div>
        )}
      </Container>

      {/* Decorative BG element */}
      <div className="absolute -bottom-20 -left-20 size-80 bg-primary-4/30 blur-[100px] rounded-full" />
    </section>
  );
}