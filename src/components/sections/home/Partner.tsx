"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const partners = [
  { id: 1, src: "/images/partner/partner1.webp" },
  { id: 2, src: "/images/partner/partner2.webp" },
  { id: 3, src: "/images/partner/partner3.webp" },
  { id: 4, src: "/images/partner/partner4.webp" },
  { id: 5, src: "/images/partner/partner5.webp" },
  { id: 6, src: "/images/partner/partner3.webp" },
  { id: 8, src: "/images/partner/partner2.webp" },
];

function Marquee({ items, reverse = false, speed = 40 }: { items: any[]; reverse?: boolean; speed?: number }) {
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <div className="flex overflow-hidden select-none gap-8 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <motion.div
        initial={{ x: reverse ? "-50%" : "0%" }}
        animate={{ x: reverse ? "0%" : "-50%" }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex gap-8 py-4 whitespace-nowrap min-w-full"
      >
        {marqueeItems.map((partner, idx) => (
          <motion.div
            key={`${idx}-${partner.id}`}
            whileHover={{ scale: 1.05, y: -5 }}
            className="flex-shrink-0 w-36 h-20 lg:w-44 lg:h-24 bg-neutral-white p-4 rounded-2xl border-2 border-neutral-1 shadow-[6px_6px_0px_0px_rgba(0,17,37,0.1)] hover:shadow-primary-1 transition-all duration-300 group cursor-pointer flex items-center justify-center overflow-hidden"
          >
            <div className="relative w-full h-full">
              <Image
                src={partner.src}
                alt="partner logo"
                fill
                className="object-contain transition-all group-hover:scale-110"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function Partner() {
  return (
    <section className="bg-blue-bg bg-cover bg-center py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-neutral-1/95" />
      
      {/* Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary-1/5 rounded-full blur-[100px]" />

      <Container className="relative z-10 flex flex-col gap-12 lg:gap-16">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bold text-3xl lg:text-4xl text-neutral-white leading-tight"
          >
            Mitra Strategis Kami
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-neutral-4 text-base lg:text-lg max-w-2xl mx-auto font-medium"
          >
            Bersinergi dengan institusi terdepan untuk menghadirkan pengalaman belajar transformatif bagi talenta masa depan.
          </motion.p>
        </div>

        {/* Improved Carousel Rows */}
        <div className="flex flex-col gap-8 lg:gap-12">
          <Marquee items={partners} speed={40} />
          <Marquee items={partners} reverse speed={45} />
        </div>

        {/* Bottom tagline */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-4"
        >
          <div className="inline-block px-6 py-2 rounded-full bg-neutral-white/5 border border-neutral-white/10 backdrop-blur-sm">
            <p className="text-[10px] md:text-xs font-black text-primary-1 uppercase tracking-[0.3em]">
              #BuildingBetterFuture Together
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default Partner;
