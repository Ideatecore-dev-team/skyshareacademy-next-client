"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

function Partner() {
  const partners = [
    { id: 1, src: "/images/partner/partner1.webp" },
    { id: 2, src: "/images/partner/partner2.webp" },
    { id: 3, src: "/images/partner/partner3.webp" },
    { id: 4, src: "/images/partner/partner4.webp" },
    { id: 5, src: "/images/partner/partner5.webp" },
    { id: 6, src: "/images/partner/partner3.webp" },
  ];

  return (
    <section className="bg-neutral-white py-16 lg:py-24 border-t border-neutral-5 overflow-hidden">
      <Container className="flex flex-col gap-12">
        <Reveal width="100%" className="text-center" delay={0.1}>
          <h2 className="font-bold text-2xl md:text-3xl lg:text-4xl text-neutral-1">
            Mitra Strategis Kami
          </h2>
          <p className="text-neutral-3 text-sm md:text-base mt-2">
            Berkolaborasi bersama institusi terpercaya untuk membentuk masa depan generasi muda.
          </p>
        </Reveal>

        <Reveal width="100%" delay={0.3} y={20}>
          <div className="flex flex-col gap-8 opacity-70 hover:opacity-100 transition-opacity duration-500">
            {/* === Swiper Baris 1 (kiri ke kanan) === */}
            <Swiper
              spaceBetween={40}
              slidesPerView={2}
              loop={true}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: false,
              }}
              speed={5000}
              modules={[Autoplay]}
              className="w-full pointer-events-none"
              breakpoints={{
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 5 },
              }}
            >
              {partners.concat(partners).map((partner, idx) => (
                <SwiperSlide key={`row1-${partner.id}-${idx}`}>
                  <div className="h-20 flex items-center justify-center filter grayscale hover:grayscale-0 transition-all duration-300">
                    <Image
                      src={partner.src}
                      alt="partnerlogo"
                      className="max-h-full w-auto object-contain"
                      width={160}
                      height={80}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* === Swiper Baris 2 (kanan ke kiri) === */}
            <Swiper
              spaceBetween={40}
              slidesPerView={2}
              loop={true}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: true,
              }}
              speed={5000}
              modules={[Autoplay]}
              className="w-full pointer-events-none"
              breakpoints={{
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 5 },
              }}
            >
              {partners.concat(partners).map((partner, idx) => (
                <SwiperSlide key={`row2-${partner.id}-${idx}`}>
                  <div className="h-20 flex items-center justify-center filter grayscale hover:grayscale-0 transition-all duration-300">
                    <Image
                      src={partner.src}
                      alt="partnerlogo"
                      className="max-h-full w-auto object-contain"
                      width={160}
                      height={80}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default Partner;
