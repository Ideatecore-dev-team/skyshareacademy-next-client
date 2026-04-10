"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

export default function TagLine() {
  return (
    <section className="relative bg-hero-bg bg-cover bg-center min-h-[70vh] flex items-center pt-24 lg:pt-32 overflow-hidden">
      {/* Decorative overlay for better text contrast */}
      <div className="absolute inset-0 bg-neutral-1/40 backdrop-blur-[2px]" />
      
      <Container className="relative z-20 py-20 lg:py-32 flex flex-col items-center">
        {/* Badge with pulse animation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-primary-1/30 border-2 border-primary-1/50 text-neutral-white text-xs font-bold px-5 py-2 rounded-full mb-10 backdrop-blur-md shadow-xl"
        >
          <span className="w-2 h-2 rounded-full bg-primary-1 animate-ping" />
          <span className="tracking-[0.2em] uppercase">Tentang Kami</span>
        </motion.div>

        {/* Logo with floating animation */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-10 group"
        >
          <div className="absolute inset-0 bg-neutral-white/20 blur-3xl rounded-full scale-150 group-hover:bg-neutral-white/40 transition-colors duration-1000" />
          <Image
            src="/images/logo SkyshareAcademy.webp"
            alt="Skyshare Academy"
            width={240}
            height={240}
            className="relative w-36 md:w-56 lg:w-64 drop-shadow-[0_20px_50px_rgba(254,160,47,0.3)] animate-float"
            style={{ height: "auto" }}
          />
        </motion.div>

        {/* Headlines */}
        <div className="max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-white font-bold text-5xl md:text-6xl lg:text-[84px] leading-[1.05] tracking-tight mb-8 drop-shadow-2xl"
          >
            Membentuk Karakter <br />
            <span className="text-primary-1 text-stroke-white">Membangun Masa Depan</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-neutral-white/90 text-lg md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-lg"
          >
            Lembaga pengembangan potensi diri dan karakter remaja yang terinspirasi dari Harvard Mentoring Project, hadir di Indonesia sejak 2006.
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
