"use client";
import React from "react";
import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { BsBuildingFill } from "react-icons/bs";
import { IoMdSchool } from "react-icons/io";
import Container from "@/components/ui/Container";
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

interface ImpactItemProps {
  program: string;
  number: number;
  icon: React.ReactNode;
}

const ImpactCard = ({ program, number, icon }: ImpactItemProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div ref={ref} className="bg-neutral-white border border-neutral-5 rounded-3xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
      <div className="size-14 rounded-2xl bg-primary-1 text-neutral-white flex items-center justify-center shadow-lg">
        {icon}
      </div>
      <div>
        <h3 className="text-4xl lg:text-5xl font-bold text-neutral-1 flex items-baseline gap-1">
          {inView ? <CountUp start={0} end={number} duration={2.5} /> : "0"}
          <span className="text-primary-1 text-2xl">+</span>
        </h3>
        <p className="text-neutral-3 text-sm font-medium mt-1 uppercase tracking-wider">{program} di Indonesia</p>
      </div>
    </div>
  );
};

export default function OurImpact() {
  const impactData = [
    { 
      program: "Provinsi", 
      number: 21, 
      icon: <FaMapMarkerAlt size={28} />, 
    },
    { 
      program: "Kabupaten/Kota", 
      number: 55, 
      icon: <BsBuildingFill size={28} />, 
    },
    { 
      program: "Institusi", 
      number: 3, 
      icon: <IoMdSchool size={28} />, 
    },
  ];

  return (
    <section id="impact" className="py-20 lg:py-32 bg-background overflow-hidden">
      <Container>
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-primary-4/50 text-primary-1 text-xs font-bold px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-1 animate-pulse" />
              DAMPAK NYATA
            </div>
            <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
              Lebih Dekat dengan <br className="hidden md:block" />
              <span className="text-primary-1">Generasi Indonesia</span>
            </h2>
          </div>
          <p className="text-neutral-3 text-base md:text-lg max-w-sm leading-relaxed border-l-4 border-primary-1 pl-6 py-2">
            <strong>Sejak 2006</strong> berkontribusi nyata membangun karakter dan potensi remaja di seluruh pelosok tanah air.
          </p>
        </div>

        {/* Map & Stats Grid */}
        <div className="space-y-12">
          {/* Map Container */}
          <div className="relative bg-neutral-white border border-neutral-5 rounded-[2.5rem] p-4 md:p-12 lg:p-16 shadow-inner group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-4/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 w-full">
                <Image 
                  src="/images/idmap.svg" 
                  alt="Map Indonesia" 
                  width={1152} 
                  height={600} 
                  className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000 scale-[1.02] hover:scale-105"
                />
              </div>
              
              {/* Mascot Side */}
              <div className="hidden lg:flex flex-col items-center w-64 text-center">
                <div className="size-48 mb-6 animate-float">
                  <Image 
                    src="/images/mascot-icons/pose=5.webp" 
                    alt="Mascot" 
                    width={240} 
                    height={240} 
                    className="drop-shadow-2xl"
                  />
                </div>
                <div className="w-12 h-1 bg-primary-1 rounded-full mb-4" />
                <p className="text-neutral-3 text-xs italic leading-relaxed">
                  &quot;Kami terus bertumbuh untuk menjangkau setiap mimpi anak bangsa.&quot;
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {impactData.map((item, idx) => (
              <ImpactCard key={idx} {...item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}