"use client";
import React from "react";
import Image from "next/image";


import TestimoniCarousel from "@/components/sections/home/TestimoniCarousel";

function Testimoni() {
  return (
    <>
      <div className="flex py-14 px-6 lg:px-0 lg:py-24 flex-col lg:flex-row justify-center self-stretch bg-orange-bg bg-cover">
        <div className="flex flex-col lg:flex-row lg:w-nav items-center content-center gap-10 lg:gap-6 self-stretch ">
          <div className="w-[368px] xs:w-[312px] flex flex-col items-center lg:items gap-4">
            <div className="w-[200px] h-[200px] xs:w-[120px] xs:h-[120px] flex justify-center items-center">
              <Image
                className="w-[200px] h-[200px] xs:w-[120px] xs:h-[120px] border-b-2 border-black"
                src="/images/mascot-icons/pose=4.webp"
                alt="mascot"
                width={200}
                height={200}
                style={{ height: "auto" }}
              />
            </div>
            <h1 className="headline-2 text-neutral-1">Apa Kata Mereka?</h1>
            <p className="paragraph text-neutral-2">
              Simakk Yukk apa kata para alumni & orang tua pelajar tentang
              program dari Skyshare Academy!
            </p>
          </div>
          <TestimoniCarousel />
        </div>
      </div>
    </>
  );
}

export default Testimoni;
