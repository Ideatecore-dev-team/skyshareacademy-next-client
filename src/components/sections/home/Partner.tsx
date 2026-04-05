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
  { id: 6, src: "/images/partner/partner6.webp" }, // Added some variety or duplicates if needed
  { id: 7, src: "/images/partner/partner1.webp" },
  { id: 8, src: "/images/partner/partner2.webp" },
];

function Marquee({ items, reverse = false, speed = 40 }: { items: any[]; reverse?: boolean; speed?: number }) {
  const marqueeItems = [...items, ...items, ...items, ...items]; // Quadruple items for seamless loop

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
            className="flex-shrink-0 w-36 h-20 lg:w-44 lg:h-24 bg-neutral-white rounded-xl border border-neutral-5 shadow-sm p-4 flex items-center justify-center filter grayscale hover:grayscale-0 transition-all duration-300 group cursor-pointer"
          >
            <Image
              src={partner.src}
              alt="partner logo"
              width={140}
              height={70}
              className="object-contain max-h-full transition-all group-hover:scale-110"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function Partner() {
  return (
    <section className="bg-neutral-white py-16 lg:py-24 border-t border-neutral-5 overflow-hidden">
      <Container className="flex flex-col gap-16">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bold text-3xl lg:text-4xl text-neutral-1"
          >
            Mitra Strategis Kami
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-neutral-3 text-base lg:text-lg"
          >
            Bersinergi dengan institusi terdepan untuk menghadirkan pengalaman belajar transformatif bagi talenta masa depan.
          </motion.p>
        </div>

        {/* Improved Carousel Rows */}
        <div className="flex flex-col gap-6 lg:gap-10">
          <Marquee items={partners} speed={30} />
          <Marquee items={partners} reverse speed={35} />
        </div>

        {/* Bottom tagline */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-primary-1/60 uppercase tracking-widest">
            #BuildingBetterFuture Together
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

export default Partner;
