"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";

interface AllActivitiesSkyShareProps {
  talent: any;
}

export default function AllActivitiesSkyShare({ talent }: AllActivitiesSkyShareProps) {
  return (
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <Container className="relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          
          {/* Banner Card */}
          <div className="bg-neutral-white border border-neutral-1 rounded-2xl p-10 lg:p-20 shadow-2xl relative overflow-hidden group card-3d border-b-4">
            {/* Animated Background Gradients */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary-1 via-secondary-1 to-primary-1 animate-gradient-x" />
            
            {/* Mascot Decoration */}
            <div className="absolute -top-10 -right-10 opacity-20 pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <Image src="/images/mascot-icons/pose=9.webp" alt="" width={300} height={300} className="w-48 lg:w-64" sizes="(max-width: 1024px) 192px, 256px" />
            </div>

            <div className="relative z-10">
              <h2 className="text-neutral-1 font-bold text-3xl md:text-5xl mb-6">
                Siap Menjadi <span className="text-primary-1">Generasi Unggul?</span>
              </h2>
              <p className="text-neutral-3 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                Bergabunglah bersama ratusan talent lainnya dan mulailah perjalanan transformatifmu hari ini. Masa depanmu dimulai dari langkah kecil ini.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 lg:gap-6">
                <Link
                  href={talent.link_join_program || "#"}
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-primary-1 text-neutral-white font-bold px-10 py-5 rounded-xl transition-all duration-300 btn-3d"
                >
                  {talent.link_cta || "Daftar Sekarang"}
                  <svg className="size-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                
                <Link
                  href="/aboutus"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-neutral-white border border-neutral-1 text-neutral-1 font-bold px-10 py-5 rounded-xl transition-all duration-300 btn-3d"
                >
                  Pelajari Lebih Lanjut
                </Link>
              </div>
            </div>
          </div>
          
          {/* Trust Badge */}
          <p className="mt-8 text-neutral-4 text-xs font-medium uppercase tracking-[0.2em]">
            DIPERCAYA OLEH RATUASAN ORANG TUA DAN REMAJA INDONESIA
          </p>
        </div>
      </Container>
    </section>
  );
}
