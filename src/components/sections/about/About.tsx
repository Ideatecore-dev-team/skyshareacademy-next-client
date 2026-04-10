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
  initial: { opacity: 0, scale: 1.05 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

export const About = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setIdx((p) => (p + 1) % photos.length), 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-background relative z-0">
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
              <p className="text-neutral-3 text-base md:text-lg leading-relaxed text-justify">
                Skyshare Academy memiliki ekosistem pembinaan komprehensif yang dirancang untuk mengoptimalkan potensi dan karakter generasi muda melalui program unggulannya: <span className="font-semibold text-primary-1">Talents Academy</span>, <span className="font-semibold text-primary-1">Mentor Academy</span>, dan <span className="font-semibold text-primary-1">Parents Academy</span>. Melalui metode yang seru dan menyenangkan, program ini membimbing member untuk mengembangkan <strong>Multiple Intelligences</strong> dan <strong>The 7 Essential Life Skills</strong> guna meraih keunggulan masa depan.
              </p>
              <p className="text-neutral-3 text-base md:text-lg leading-relaxed text-justify">
                Lembaga ini ditujukan untuk remaja dan pemuda (pelajar dan mahasiswa) yang ingin menjadikan dirinya lebih baik, berkualitas, dan berdaya bagi bangsa dan negara.
              </p>
              <p className="text-neutral-3 text-base md:text-lg leading-relaxed text-justify mb-8">
                Berada di bawah naungan Yayasan Skyshare Academy Indonesia. Sebuah yayasan yang bergerak di bidang pendidikan, sosial dan kemanusiaan terutama membina generasi muda yang berkarakter sejak tahun 2006.
              </p>
            </div>

            {/* Problem Points / Highlights as Checkmarks */}
            <div className="flex flex-col gap-4 mt-8">
              {[
                "Membentuk citra diri positif & attitude terbaik",
                "Memperdalam knowledge & wawasan luas",
                "Menguatkan sisi spiritual & karakter Islami",
                "Melatih leadership & kemandirian",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-primary-1 flex items-center justify-center">
                    <svg className="size-3 text-neutral-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="text-neutral-2 text-sm md:text-base font-medium">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Photo Slideshow Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Slideshow Card */}
            <div className="relative bg-neutral-white rounded-3xl border border-neutral-1 shadow-xl overflow-hidden group">
              <div className="aspect-[4/3] w-full bg-neutral-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={idx}
                    src={photos[idx]}
                    alt="Skyshare Academy Activities"
                    className="w-full h-full object-cover"
                    variants={photoVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                </AnimatePresence>
              </div>
              
              {/* Bottom Info Area similar to Home */}
              <div className="p-6 pb-12 lg:pb-16 bg-neutral-white border-t border-neutral-1">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-neutral-1 font-bold text-lg">Dokumentasi Kegiatan</h3>
                  {/* Dot Indicators */}
                  <div className="flex gap-1.5">
                    {photos.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIdx(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-primary-1" : "w-1.5 bg-neutral-5"}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-neutral-3 text-base leading-relaxed text-justify">
                  Suasana kebersamaan para Talents dan Mentor dalam berbagai program pengembangan karakter di Skyshare Academy.
                </p>
              </div>
            </div>

            {/* Harvard Badge matching Home exactly */}
            <div className="absolute -top-4 -right-2 bg-secondary-1 text-neutral-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg rotate-3 z-30 border border-neutral-white/20">
              Harvard Inspired
            </div>

            {/* Floating Stat Card matching Home exactly */}
            <div className="absolute -bottom-6 -left-4 bg-neutral-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-neutral-5 z-30">
              <div className="w-10 h-10 rounded-xl bg-primary-4 flex items-center justify-center text-primary-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div>
                <p className="text-neutral-1 font-bold text-lg leading-none">3000+</p>
                <p className="text-neutral-3 text-[10px] mt-1 font-semibold uppercase tracking-wider">Alumni Aktif</p>
              </div>
            </div>

            {/* Decorative dots grid from Home */}
            <div className="absolute top-1/2 -right-8 grid grid-cols-3 gap-2 hidden lg:grid -z-10">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-primary-3/30" />
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};