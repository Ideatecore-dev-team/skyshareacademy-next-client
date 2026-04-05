"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";

export default function TagLine() {
  return (
    <section className="bg-hero-bg bg-cover bg-center min-h-[60vh] flex items-center pt-16 lg:pt-20">
      <Container className="py-20 lg:py-28 text-center w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-primary-1/20 border border-primary-1/40 text-primary-3 text-xs font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-primary-1 animate-pulse" />
          Tentang Kami
        </div>

        <div className="flex justify-center mb-6">
          <Image
            src="/images/logo SkyshareAcademy.png"
            alt="Skyshare Academy"
            width={200}
            height={200}
            className="w-32 md:w-48 lg:w-52 drop-shadow-xl"
            style={{ height: "auto" }}
          />
        </div>
        <h1 className="text-neutral-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
          Skyshare <span className="text-primary-1">Academy</span>
        </h1>
        <p className="text-neutral-white/80 text-base md:text-xl max-w-2xl mx-auto">
          Lembaga pengembangan potensi diri dan karakter remaja yang terinspirasi dari Harvard Mentoring Project, hadir di Indonesia sejak 2006.
        </p>
      </Container>
    </section>
  );
}
