"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";

const photos = [
  "/images/background/take-a-walk-mentor.webp",
  "/images/background/Home-Visit.webp",
  "/images/background/Sport-Time.webp",
  "/images/background/Walk-Together.webp",
];

const photoVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

export const About = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setIdx((p) => (p + 1) % photos.length), 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-neutral-white">
      <Container>

        {/* Label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-1 w-8 rounded-full bg-primary-1" />
          <span className="text-primary-1 font-semibold text-sm uppercase tracking-widest">Mengenal Kami</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Text */}
          <div>
            <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[40px] leading-tight mb-6">
              Apa itu{" "}
              <span className="text-primary-1">Skyshare Academy</span>{" "}
              Indonesia?
            </h2>
            <div className="space-y-6">
              <p className="text-neutral-2 text-base md:text-lg leading-relaxed">
                Skyshare Academy Indonesia merupakan lembaga pengembangan potensi diri dan kelas karakter minat bakat yang terinspirasi dari <strong>Mentoring Project di Harvard T.H. Chan School of Public Health</strong> Boston, Amerika Serikat sejak tahun 1997.
              </p>
              <p className="text-neutral-2 text-base md:text-lg leading-relaxed">
                Lembaga ini ditujukan untuk remaja dan pemuda (pelajar dan mahasiswa) yang ingin menjadikan dirinya lebih baik, berkualitas, dan berdaya bagi bangsa dan negara.
              </p>
              <p className="text-neutral-2 text-base md:text-lg leading-relaxed">
                Dikembangkan di Tangerang Selatan, Banten sejak tahun 2006, program ini telah menjadi salah satu alternatif kegiatan remaja dan pemuda masa kini yang terbukti efektif untuk membentuk citra diri positif, <strong>attitude</strong>, <strong>knowledge</strong>, dan <strong>spiritual</strong>.
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-3 mt-10">
              {["Attitude", "Knowledge", "Spiritual", "Leadership"].map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full bg-primary-4/60 text-primary-1 text-xs font-semibold border border-primary-3/30">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Photo Slideshow */}
          <div className="relative">
            <div className="relative bg-neutral-white rounded-2xl shadow-xl border border-neutral-1 card-3d border-b-4">
              <div className="overflow-hidden rounded-t-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={idx}
                    src={photos[idx]}
                    alt="Skyshare Academy"
                    className="w-full h-64 md:h-80 lg:h-[400px] object-cover"
                    variants={photoVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.7 }}
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Dot Indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {photos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Photo ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-primary-1" : "w-2 bg-neutral-4"}`}
                />
              ))}
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-secondary-1 text-neutral-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg rotate-3 hidden md:block">
              Harvard Inspired
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};