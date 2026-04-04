"use client";
import React from "react";
import Image from "next/image";

interface TimelineSkyshareProps {
  parents?: any;
  talent?: any;
  mentor?: any;
}

function TimelineSkyshare({ parents, talent, mentor }: TimelineSkyshareProps) {
  const timelineImageSrc = parents?.gambar_timeline || talent?.gambar_timeline || mentor?.gambar_timeline;

  // Kamu bisa mengganti teks ini sesuai deskripsi yang kamu inginkan
  const mascotDescription = "Ikuti langkah-langkah penting dalam timeline acara kami untuk pengalaman terbaik!";

  return (
    <div className="flex pt-14 lg:pt-24 flex-col items-center bg-background">
      <div className="flex flex-col items-center gap-7 lg:gap-10">
        <div className="flex items-center gap-2 lg:gap-4">
          <Image className="size-6 lg:size-10" src="/images/mascot-icons/Time Circle.png" alt="timeline icon" width={40} height={40} />
          <h2 className="headline-2">Timeline Acara</h2>
        </div>
        {timelineImageSrc ? (
          <div className="flex items-center gap-4 lg:gap-0 lg:w-[1152px] w-[312px]">
            {/* Mascot berada di sebelah kiri, dengan deskripsi di bawahnya dan rotate hanya pada gambar */}
            <div className="flex-col items-center justify-center lg:size-[240px] hidden lg:flex">
              <Image
                src="/images/mascot-icons/pose=1.webp"
                alt="Mascot"
                width={200}
                height={200}
                className="mb-2 hover:rotate-[-30deg] transition-transform"
              />
              <p className="text-sm text-center text-neutral-2 max-w-[200px]">
                {mascotDescription}
              </p>
            </div>

            {/* Timeline berada di sebelah kanan */}
            <div className="flex-grow">
              <Image
                className="w-[956px] h-[350px] xs:w-[312px] xs:h-[114.226px] lg:rounded-2xl rounded-md"
                src={timelineImageSrc}
                alt="timeline-acara"
                width={1152}
                height={600}
              />
            </div>
          </div>
        ) : (
          <p className="no-image">No timeline image available</p>
        )}
      </div>
    </div>
  );
}

export default TimelineSkyshare;