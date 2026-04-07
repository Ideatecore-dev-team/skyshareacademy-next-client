"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";

function ParentsActivitiesHero() {
  return (
    <>
      <div className="bg-talent-bg bg-cover flex flex-col self-stretch py-14 lg:py-24">
        <Container className="flex flex-col justify-end items-center flex-wrap">
          <div className="w-full max-w-4xl rounded-[16px] shadow-[0px_1px_6px_0px_rgba(0,0,0,0.3)] flex px-4 pb-6 pt-12 lg:pt-24 flex-col items-center gap-2 self-stretch lg:gap-4 bg-white">
            <div className="flex flex-col items-center">
              <Image
                className="w-[218px] h-[165.442px] xs:w-[109px] xs:h-[82.721px] -mt-24 lg:-mt-44"
                src="/images/Parents-logo.webp"
                alt="logo"
                width={218}
                height={165}
                style={{ height: "auto" }}
              />
              <h1 className="headline-1 w-[268px] text-center text-neutral-1 mt-2">
                Parents Activites
              </h1>
              <div className="flex items-center mt-5 justify-center gap-2">
                <Image className="size-4 lg:size-6" src="/images/mascot-icons/Vector.webp" alt="tas" width={24} height={24} />
                <p className="paragraph text-neutral-2">
                  Ada kegiatan apa aja sih di Parents Academy?
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
// padding: 96px 24px 24px 24px;

export default ParentsActivitiesHero;
