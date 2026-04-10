"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import Container from "@/components/ui/Container";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const carouselData = [
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: "Supportive Seminar",
    description: "Sesi edukatif mendalam yang membekali orang tua dengan wawasan psikologi perkembangan dan parenting modern.",
  },
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Interactive Training",
    description: "Pelatihan praktis dalam mengelola emosi dan komunikasi efektif antara orang tua dan anak remaja.",
  },
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Parents Talk",
    description: "Ruang berbagi pengalaman antar orang tua dalam suasana hangat dan suportif untuk tumbuh bersama.",
  },
];

export default function SsaCarousel() {
  return (
    <section className="py-20 bg-neutral-white border-y border-neutral-5">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Program Utama <span className="text-secondary-1">Parents Academy</span>
          </h2>
          <p className="text-neutral-3 text-lg md:text-xl max-w-2xl mx-auto">
            Rangkaian kegiatan terpadu untuk mengoptimalkan peran orang tua sebagai pendidik utama keluarga.
          </p>
        </div>

        <Swiper
          modules={[Pagination, Autoplay, Navigation]}
          spaceBetween={32}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {carouselData.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="group bg-background border border-neutral-1 rounded-2xl p-8 lg:p-10 h-full flex flex-col items-center text-center shadow-sm hover:shadow-2xl transition-all duration-500 relative mt-8 card-3d border-b-4">
                
                {/* Floating Icon */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 size-16 rounded-2xl bg-secondary-1 text-neutral-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  {item.icon}
                </div>

                <div className="mt-10">
                  <h3 className="text-neutral-1 font-bold text-xl lg:text-2xl mb-4">
                    {item.title}
                  </h3>
                  <div className="w-12 h-1 bg-secondary-4/30 mx-auto mb-6 group-hover:w-20 transition-all duration-500" />
                  <p className="text-neutral-3 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}
