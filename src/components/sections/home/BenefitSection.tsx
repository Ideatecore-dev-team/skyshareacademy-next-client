"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { num: "21", label: "Provinsi" },
  { num: "55+", label: "Kabupaten/Kota" },
  { num: "3000+", label: "Alumni Aktif" },
];

export default function ImpactSection() {
  return (
    <section className="bg-blue-bg bg-cover bg-center py-10 lg:py-14 relative overflow-hidden">
      <div className="absolute inset-0 bg-neutral-1/95" />
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary-1/5 rounded-full blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col gap-6 lg:gap-10">
          
          {/* Header */}
          <div className="text-center">
            <h2 className="text-neutral-white font-bold text-2xl lg:text-[34px] leading-tight tracking-tight">
              Jangkauan Kami
            </h2>
          </div>

          {/* Map & Mascot Row */}
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
            
            {/* Map Container - The Glowing Part */}
            <div className="w-full lg:w-[65%] relative">
              {/* Outer Glow Effect */}
              <div className="absolute inset-0 bg-primary-1/5 blur-[60px] rounded-full scale-90" />
              
              <div className="relative bg-neutral-white/5 backdrop-blur-md p-3 lg:p-5 rounded-[1.5rem] lg:rounded-[2.5rem] border-2 border-neutral-white/10 shadow-[10px_10px_25px_rgba(0,0,0,0.4)] transition-all duration-500 overflow-visible group">
                <div className="relative w-full h-[200px] md:h-[280px] lg:h-[320px] flex items-center justify-center">
                  <Image 
                    src="/images/idmap.svg" 
                    alt="Peta Jangkauan di Indonesia" 
                    width={750}
                    height={400}
                    className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(254,160,47,0.4)] brightness-110 contrast-110"
                  />
                  
                  {/* Floating Pulsating Badge over map */}
                  <div className="absolute top-4 right-4 bg-primary-1 text-neutral-white text-[10px] md:text-[12px] font-black px-4 py-2 rounded-xl border-2 border-neutral-1 shadow-[4px_4px_0px_0px_#001125] -rotate-6 animate-pulse">
                    21+ PROVINSI
                  </div>
                </div>
              </div>
            </div>

            {/* Mascot Side Container */}
            <div className="flex flex-col items-center justify-center lg:w-[320px] text-center">
              <div className="relative w-36 h-36 lg:w-56 lg:h-56 mb-6">
                <Image 
                  src="/images/mascot-icons/pose=5.webp" 
                  alt="Mascot" 
                  fill 
                  className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)] filter contrast-[1.05]"
                />
              </div>
              <div className="bg-neutral-white/5 backdrop-blur-sm p-5 rounded-2xl border border-neutral-white/10 shadow-xl">
                <p className="text-neutral-4 text-sm lg:text-[15px] leading-relaxed">
                  <span className="font-black text-neutral-white text-lg block mb-1">Sejak 2006</span> 
                  bekerja, berkontribusi pada <br className="hidden lg:block"/> bangsa Indonesia.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid - Brutalist Style */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 ">
            {stats.map((stat, i) => (
              <div key={i} className="group flex flex-col items-center lg:items-start p-6 rounded-3xl bg-neutral-white/5 border border-neutral-white/10 hover:bg-neutral-white/10 transition-all duration-300">
                <div className="flex items-center gap-5 w-full">
                  <div className="w-[60px] h-[60px] bg-primary-1 border-2 border-neutral-1 rounded-2xl flex items-center justify-center text-white shadow-[6px_6px_0px_0px_#001125] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all duration-200">
                    {i === 0 && (
                      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    )}
                    {i === 1 && (
                      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                    )}
                    {i === 2 && (
                      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    )}
                  </div>
                  <div>
                    <h3 className="text-4xl lg:text-[54px] font-black text-neutral-white tracking-tighter leading-none">
                      {stat.num}
                    </h3>
                    <p className="text-neutral-4 text-xs lg:text-[14px] font-bold uppercase tracking-widest mt-2">
                       {stat.label} di Seluruh Indonesia
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
