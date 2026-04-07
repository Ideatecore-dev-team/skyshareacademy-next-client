"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import Container from "@/components/ui/Container";

function TestimoniCarousel() {
  return (
    <Container className="flex items-start lg:items-end justify-end relative lg:pb-4 w-full">
      <div className="h-[420px] xs:h-[310px] w-full flex items-start lg:items-end justify-end relative">
        <Image 
        src="/images/hero-vector-1.webp" 
        alt="" 
        width={200} 
        height={200} 
        className="left-0 bottom-0 xs:top-0 xs:h-[310px] absolute" 
        style={{ height: "auto" }} 
      />
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        className="w-full lg:w-[760px] overflow-visible! xs:mt-[21px] lg:pl-12"
        loop={true}
        breakpoints={{
          375: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 2,
            spaceBetween: 24,
          },
        }}
      >
        <SwiperSlide>
          <div className="w-[294px] h-[360px] border border-[#001125] shadow-[0px_1px_6px_0px_rgba(0,0,0,0.3)] xs:w-[225px] xs:h-[280px] flex flex-col items-start pb-6 pt-8 lg:pt-11 px-4 lg:px-6 gap-4 relative bg-white rounded-2xl">
            <div className="main-card-content flex flex-col items-start self-stretch ">
              <Image 
                src="/images/mascot-icons/Char-1.webp" 
                alt="" 
                width={56} 
                height={56} 
                className="size-10 lg:size-14 -mt-[75px] mb-[15px] xs:-mt-[50px] xs:mb-[8px]" 
                style={{ height: "auto" }} 
              />
              <h4 className="headline-4 text-neutral-1">
                Nailah Farah Fadhilah
              </h4>
              <p className="paragraph xs:text-[12px] text-neutral-3">
                Member group of New Orbit
              </p>
            </div>
            <hr className="w-full border-[0.1px] border-neutral-4" />
            <p className="alternative-paragraph xs:text-[10px] text-neutral-2">
              “Aku sangat senang, seru banget bisa kenal sama kakak-kakak di
              Skyshare Academy dan dapet mentor yang alhamdulillah cocok dan
              bisa main bareng teman-teman sefrekuensi, nambah ilmu, dan buat
              aku tetap menjaga apa yang harus jaga.”
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-[294px] h-[360px] border border-[#001125] shadow-[0px_1px_6px_0px_rgba(0,0,0,0.3)] xs:w-[225px] xs:h-[280px] flex flex-col items-start pb-6 pt-8 lg:pt-11 px-4 lg:px-6 gap-4 relative bg-white rounded-2xl">
            <div className="main-card-content flex flex-col items-start self-stretch ">
              <Image 
                src="/images/mascot-icons/Char-2.webp" 
                alt="" 
                width={56} 
                height={56} 
                className="size-10 lg:size-14 -mt-[75px] mb-[15px] xs:-mt-[50px] xs:mb-[8px]" 
                style={{ height: "auto" }} 
              />
              <h4 className="headline-4 text-neutral-1">
                Bunda Annisa Rahmawati
              </h4>
              <p className="paragraph xs:text-[12px] text-neutral-3">
                Orang tua dari Ananda Mecca
              </p>
            </div>
            <hr className="w-full border-[0.1px] border-neutral-4" />
            <p className="alternative-paragraph xs:text-[10px] text-neutral-2">
              ”Percaya banget deh pokoknya sama Skyshare Academy”
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-[294px] h-[360px] border border-[#001125] shadow-[0px_1px_6px_0px_rgba(0,0,0,0.3)] xs:w-[225px] xs:h-[280px] flex flex-col items-start pb-6 pt-8 lg:pt-11 px-4 lg:px-6 gap-4 relative bg-white rounded-2xl">
            <div className="main-card-content flex flex-col items-start self-stretch ">
              <Image 
                src="/images/mascot-icons/Char-2.webp" 
                alt="" 
                width={56} 
                height={56} 
                className="size-10 lg:size-14 -mt-[75px] mb-[15px] xs:-mt-[50px] xs:mb-[8px]" 
                style={{ height: "auto" }} 
              />
              <h4 className="headline-4 text-neutral-1">
                Muhammad Naufal Laksita
              </h4>
              <p className="paragraph xs:text-[12px] text-neutral-3">Member group of Legacy</p>
            </div>
            <hr className="w-full border-[0.1px] border-neutral-4" />
            <p className="alternative-paragraph xs:text-[10px] text-neutral-2">
              “Setelah mengikuti Skyshare Academy yg terutama program Talent
              Academy saya merasa memiliki teman yang satu frekuensi.
              Teman-teman di group bukan hanya menjadi partner untuk saling
              berbagi cerita namun juga sebagai penjaga keimanan serta kesadaran
              saya sebagai manusia.”
            </p>
          </div>
        </SwiperSlide>
      </Swiper>
      <Image 
        src="/images/hero-vector-2.webp" 
        alt="" 
        width={200} 
        height={200} 
        className="right-0 bottom-0 xs:top-0 xs:h-[310px] absolute" 
        style={{ height: "auto" }} 
      />
      </div>
    </Container>
  );
}

export default TestimoniCarousel;
