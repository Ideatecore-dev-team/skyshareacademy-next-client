"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="bg-background flex flex-col justify-center items-center h-screen px-6">
      <div className="bg-white py-10 px-8 lg:px-20 rounded-2xl shadow-xl flex flex-col items-center gap-6 border-2 border-neutral-800">
        <div className="flex justify-center">
          <Image 
            src="/images/mascot-icons/pose=2.webp" 
            alt="Mascot 404" 
            width={256} 
            height={256} 
            className="w-48 lg:w-64"
          />
        </div>
        <div className="flex justify-center">
          <Image 
            src="/images/mascot-icons/Danger Triangle.webp" 
            alt="Danger Icon" 
            width={80} 
            height={80} 
            className="w-16 lg:w-20"
          />
        </div>
        <div className="text-center flex flex-col gap-2">
          <h2 className="headline-2 text-2xl lg:text-4xl text-neutral-1">404 Page Not Found</h2>
          <p className="paragraph text-neutral-2">Waduh! Sepertinya halaman yang kamu cari tidak tersedia.</p>
        </div>
        <Link 
          href="/" 
          className="bg-primary-1 hover:bg-primary-2 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
