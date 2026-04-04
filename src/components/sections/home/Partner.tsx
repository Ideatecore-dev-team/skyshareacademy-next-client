"use client";
import React from "react";
import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";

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
    <div className="partner flex flex-col mx-auto lg:pb-12 lg:px-0 py-9 px-6 gap-10">
      <div className="partner-container flex flex-col items-center overflow-hidden lg:w-[1152px] w-[312px] mx-auto lg:gap-6 gap-4">
        <h2 className="font-bold lg:text-3xl xs:text-2xl text-center text-neutral-1">
          Mitra Kami
        </h2>

        {/* === Swiper Baris 1 (kiri ke kanan) === */}
        <Swiper
          spaceBetween={0}
          slidesPerView={3}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: false,
          }}
          speed={5000}
          modules={[Autoplay]}
          className="mySwiper lg:w-[1152px] w-[312px]"
          breakpoints={{
            320: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
        >
          {partners.map((partner) => (
            <SwiperSlide key={`row1-${partner.id}`}>
              <div className="logoplaceholder flex w-120 h-120 items-center justify-center">
                <Image
                  src={partner.src}
                  alt="partnerlogo"
                  className="w-120 h-120 object-contain"
                  width={120}
                  height={120}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* === Swiper Baris 2 (kanan ke kiri) === */}
        <Swiper
          spaceBetween={0}
          slidesPerView={3}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          speed={5000}
          modules={[Autoplay]}
          className="mySwiper lg:w-[1152px] w-[312px]"
          breakpoints={{
            320: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
        >
          {partners.map((partner) => (
            <SwiperSlide key={`row2-${partner.id}`}>
              <div className="logoplaceholder flex w-120 h-120 items-center justify-center">
                <Image
                  src={partner.src}
                  alt="partnerlogo"
                  className="w-120 h-120 object-contain"
                  width={120}
                  height={120}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Tombol */}
    </div>
  );
}

export default Partner;
