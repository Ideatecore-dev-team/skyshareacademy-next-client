"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";

const benefits = [
  {
    title: "Supportive Community",
    description: "Bergabung dengan jaringan orang tua yang memiliki visi sama dalam mendidik anak dengan nilai-nilai karakter yang kuat.",
    icon: "/images/mascot-icons/circle.webp",
  },
  {
    title: "Expert Insights",
    description: "Akses eksklusif ke materi parenting, seminar, dan workshop dari para pakar pengembangan karakter dan psikologi remaja.",
    icon: "/images/mascot-icons/circle.webp",
  },
  {
    title: "Aligned Growth",
    description: "Memastikan pertumbuhan anak di lembaga selaras dengan pola asuh di rumah untuk hasil pengembangan potensi yang optimal.",
    icon: "/images/mascot-icons/circle.webp",
  },
];

export default function BenefitParents() {
  return (
    <section className="py-20 lg:py-32 bg-orange-bg bg-cover relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 bg-neutral-white/90" />
      
      <Container className="relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <Image 
              src="/images/mascot-icons/Vector1.webp" 
              alt="stars" 
              width={48} 
              height={48} 
              className="w-10 h-10 animate-pulse"
            />
            <h2 className="text-neutral-1 font-bold text-3xl md:text-5xl">
              Benefit of <span className="text-primary-1">Joining</span>
            </h2>
          </div>
          <p className="text-neutral-3 text-lg md:text-xl max-w-2xl mx-auto">
            Keuntungan eksklusif bagi orang tua untuk mendukung perjalanan transformatif putra-putri tercinta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group bg-neutral-white border border-neutral-5 rounded-[2.5rem] p-8 lg:p-10 flex flex-col items-center text-center shadow-sm hover:shadow-2xl transition-all duration-500 relative mt-10 md:mt-0"
            >
              {/* Floating Icon Container */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <div className="size-20 rounded-full bg-neutral-white border-4 border-background shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 overflow-hidden">
                  <Image
                    src={benefit.icon}
                    alt={benefit.title}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-10 flex-1 flex flex-col">
                <h3 className="text-neutral-1 font-bold text-xl lg:text-2xl mb-4 group-hover:text-primary-1 transition-colors">
                  {benefit.title}
                </h3>
                <div className="w-12 h-1 bg-primary-4/30 mx-auto mb-6 group-hover:w-20 transition-all duration-500" />
                <p className="text-neutral-3 text-base leading-relaxed flex-1">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
