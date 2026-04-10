"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

export default function AboutSection() {
  const photos = [
    "/images/background/take-a-walk-mentor.webp",
    "/images/background/Home-Visit.webp",
    "/images/background/Sport-Time.webp",
    "/images/background/Walk-Together.webp",
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setIdx((p) => (p + 1) % photos.length), 3200);
    return () => clearInterval(interval);
  }, [photos.length]);

  const photoVariants = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  return (
    <section id="tentang" className="bg-background py-20 lg:py-32">
      <Container>

        {/* Label */}
        <Reveal y={20} delay={0.1}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-8 rounded-full bg-primary-1" />
            <span className="text-primary-1 font-semibold text-sm uppercase tracking-widest">Mengapa Skyshare?</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Text Column ── */}
          <Reveal staggerChildren={0.1}>
            <RevealItem>
              <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[40px] leading-tight mb-6">
                Gen-Z Butuh Lebih dari Sekadar{" "}
                <span className="text-primary-1">Pendidikan Formal</span>
              </h2>
            </RevealItem>
            
            <RevealItem>
              <p className="text-neutral-3 text-base md:text-lg leading-relaxed text-justify mb-6">
                Di era penuh distraksi ini, remaja menghadapi tekanan yang belum pernah ada sebelumnya. Sosial media, ekspektasi keluarga, dan ketidakpastian masa depan berpadu menjadi beban yang berat jika dipikul sendiri.
              </p>
            </RevealItem>
            
            <RevealItem>
              <p className="text-neutral-3 text-base md:text-lg leading-relaxed text-justify mb-8">
                Skyshare Academy hadir sebagai ruang aman — tempat bertumbuh bersama mentor yang tidak hanya mengajar, tapi benar-benar <em>hadir</em> dan <em>peduli</em>.
              </p>
            </RevealItem>

            {/* Problem points */}
            <div className="flex flex-col gap-4 mb-8">
              {[
                "Tidak tahu arah tujuan hidup & passion sejati",
                "Kesulitan komunikasi antara remaja dan orang tua",
                "Terpapar konten negatif tanpa filter nilai yang kuat",
              ].map((point, index) => (
                <RevealItem key={point}>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-primary-1 flex items-center justify-center">
                      <svg className="size-3 text-neutral-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <p className="text-neutral-2 text-base leading-relaxed">{point}</p>
                  </div>
                </RevealItem>
              ))}
            </div>

            <RevealItem>
              <ButtonLink
                to="/aboutus"
                caption="Pelajari Lebih Lanjut"
                backgroundColor="bg-primary-1"
                textColor="text-neutral-white"
                className="w-fit transition-all duration-300"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </ButtonLink>
            </RevealItem>
          </Reveal>

          {/* ── Visual Column ── */}
          <Reveal x={40} delay={0.3}>
            <div className="relative pb-8">
              <div className="relative bg-neutral-white rounded-2xl shadow-xl card-3d border-b-4">
                <div className="overflow-hidden rounded-t-2xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={idx}
                      src={photos[idx]}
                      alt="Skyshare Academy"
                      className="w-full h-64 md:h-80 object-cover"
                      variants={photoVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.7 }}
                    />
                  </AnimatePresence>
                </div>
                <div className="p-6">
                  <h3 className="text-neutral-1 font-bold text-lg mb-2">Apa itu Skyshare Academy?</h3>
                  <p className="text-neutral-3 text-base leading-relaxed text-justify">
                    Lembaga pengembangan potensi diri dan karakter remaja yang terinspirasi dari Harvard Mentoring Project, hadir di Indonesia sejak 2006.
                  </p>
                </div>
              </div>

              {/* Photo dots nav */}
              <div className="flex justify-center gap-2 mt-4">
                {photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-primary-1" : "w-2 bg-neutral-4"}`}
                  />
                ))}
              </div>

              {/* Floating badge */}
              <motion.div 
                animate={{ rotate: [3, 5, 3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 md:-top-4 -right-2 md:-right-4 bg-secondary-1 text-neutral-white text-[10px] md:text-xs font-bold px-3 md:px-4 py-1.5 md:py-2 rounded-xl shadow-lg rotate-3"
              >
                Harvard Inspired
              </motion.div>

              {/* Floating stat card */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-4 md:-bottom-2 -left-2 md:-left-4 bg-neutral-white rounded-2xl shadow-xl p-3 md:p-4 flex items-center gap-2 md:gap-3 border border-neutral-5"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary-4 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="size-5 md:size-6 text-primary-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <div>
                  <p className="text-neutral-1 font-bold text-lg md:text-xl leading-none">3000+</p>
                  <p className="text-neutral-3 text-[10px] md:text-xs mt-1">Alumni Aktif</p>
                </div>
              </motion.div>

              {/* Decorative dot grid */}
              <div className="absolute top-1/2 -right-8 grid grid-cols-3 gap-2 hidden xl:grid">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-primary-3/50" />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
