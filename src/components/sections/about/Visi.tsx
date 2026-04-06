"use client";
import React from "react";
import {
  GiInjustice,
  GiSmart,
  GiProgression,
} from "react-icons/gi";
import { HiOutlineLightBulb } from "react-icons/hi";
import { FaHandshake } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Container from "@/components/ui/Container";
import "swiper/css";
import "swiper/css/autoplay";

const values = [
  { program: "Integritas", icon: <GiInjustice size={28} className="text-neutral-white" /> },
  { program: "Berdaya Saing", icon: <GiSmart size={28} className="text-neutral-white" /> },
  { program: "Progresif", icon: <GiProgression size={28} className="text-neutral-white" /> },
  { program: "Inovatif", icon: <HiOutlineLightBulb size={28} className="text-neutral-white" /> },
  { program: "Kolaborasi", icon: <FaHandshake size={28} className="text-neutral-white" /> },
];

export default function Visi() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <Container>

        {/* Section label */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-1 w-8 rounded-full bg-primary-1" />
          <span className="text-primary-1 font-semibold text-sm uppercase tracking-widest">Visi</span>
          <div className="h-1 w-8 rounded-full bg-primary-1" />
        </div>

        <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] text-center leading-tight mb-6">
          Visi Kami
        </h2>
        <p className="text-neutral-2 text-base md:text-lg text-center max-w-3xl mx-auto leading-relaxed mb-16">
          Menjadi lembaga pengembangan diri dan karakter remaja yang <strong>progresif, inovatif</strong>, bersinergi mendukung pemerintah untuk menciptakan generasi penerus bangsa yang <strong>berintegritas</strong> dan <strong>berdaya saing tinggi</strong>.
        </p>

        {/* Values — Swiper carousel */}
        <div className="relative pt-12">
          <Swiper
            spaceBetween={24}
            autoplay={{ delay: 0, disableOnInteraction: false }}
            loop={true}
            speed={4000}
            modules={[Autoplay]}
            className="!overflow-visible"
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 12 },
              640: { slidesPerView: 3, spaceBetween: 16 },
              1024: { slidesPerView: 5, spaceBetween: 32 },
            }}
          >
            {values.map((v, i) => (
              <SwiperSlide key={i} className="!h-auto py-8">
                <div className="group bg-neutral-white rounded-2xl py-8 pt-12 flex flex-col items-center text-center gap-4 border-2 border-neutral-1 shadow-[6px_6px_0px_0px_#001125] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_#001125] transition-all duration-300 relative h-full">
                  <div className="absolute -top-7 left-1/2 -track-x-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-1 shadow-[4px_4px_0px_0px_#001125] border-2 border-neutral-1 group-hover:scale-110 transition-transform duration-500">
                    {v.icon}
                  </div>
                  <h4 className="text-neutral-1 font-bold text-sm lg:text-base px-4 mt-2">{v.program}</h4>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
}