"use client";
import React from "react";
import Image from "next/image";

function TagLine() {
  return (
    <>
      <div className="h-[31.25rem] w-full pt-[100px] lg:pt-24 xs:pt-12 flex flex-col items-center self-stretch bg-[#efefef]">
        <div className="flex flex-col items-center justify-center pt-[100px] h-[400px] xs:w-[312px] xs:h-[180px]">
          <Image 
            src="/images/logo SkyshareAcademy.png" 
            alt="logo" 
            width={300} 
            height={300} 
            className="w-[300px] h-[300px] flex-shrink-0 xs:w-[150px] xs:h-[150px]" 
            style={{ height: "auto" }} 
          />
        </div>
        <p className="xs:leading-[150%] xs:text-[10px] lg:text-xl font-medium text-slate-900	"></p>
      </div>
    </>
  );
}
export default TagLine;
