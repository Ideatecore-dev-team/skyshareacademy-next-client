"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView, useSpring, useTransform, animate } from "framer-motion";
import Container from "@/components/ui/Container";

const stats = [
  { num: 21, suffix: "", label: "Provinsi" },
  { num: 55, suffix: "+", label: "Kabupaten/Kota" },
  { num: 3000, suffix: "+", label: "Alumni Aktif" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ImpactSection() {
  return (
    <section className="bg-blue-bg bg-cover bg-center py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-neutral-1/95" />
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary-1/5 rounded-full blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col gap-10 lg:gap-16">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-neutral-white font-black text-3xl lg:text-[42px] leading-tight tracking-tight"
            >
              Jangkauan Kami
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-neutral-4 text-sm lg:text-lg font-medium leading-relaxed"
            >
              Menjangkau ribuan talenta di pelosok negeri untuk melahirkan generasi pemimpin masa depan yang berkarakter dan berdaya saing global.
            </motion.p>
          </div>

          {/* Map & Mascot Row */}
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            
            {/* Map Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full lg:w-[65%] relative"
            >
              <div className="absolute inset-0 bg-primary-1/10 blur-[80px] rounded-full scale-90" />
              
              <div className="relative bg-neutral-white/5 backdrop-blur-xl p-5 lg:p-8 rounded-2xl lg:rounded-3xl border-2 border-neutral-white/10 shadow-[20px_20px_60px_rgba(0,0,0,0.5)] group overflow-hidden">
                <div className="relative w-full h-[220px] md:h-[320px] lg:h-[380px] flex items-center justify-center">
                  <Image 
                    src="/images/idmap.svg" 
                    alt="Peta Jangkauan" 
                    width={800}
                    height={450}
                    className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(254,160,47,0.3)] brightness-125 contrast-110 group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  <div className="absolute top-6 right-6 bg-primary-1 text-neutral-white text-xs md:text-sm font-black px-6 py-3 rounded-2xl border-2 border-neutral-1 shadow-[6px_6px_0px_0px_#001125] -rotate-6 animate-pulse z-10">
                    21+ PROVINSI
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mascot Container */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center lg:w-[320px] text-center"
            >
              <div className="relative w-44 h-44 lg:w-64 lg:h-64 mb-8">
                <Image 
                  src="/images/mascot-icons/pose=5.webp" 
                  alt="Mascot" 
                  fill 
                  className="object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.4)] animate-float"
                />
              </div>
              <div className="bg-neutral-white/5 backdrop-blur-md p-6 rounded-2xl border-2 border-neutral-white/10 shadow-2xl">
                <p className="text-neutral-4 text-sm lg:text-base leading-relaxed">
                  <span className="font-black text-neutral-white text-xl block mb-2 uppercase tracking-wide">Sejak 2006</span> 
                  Berkontribusi nyata melahirkan <br /> pemimpin masa depan Indonesia.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Stats Grid - Brutalist Refined */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-2xl bg-neutral-white/5 border-2 border-neutral-white/10 hover:border-primary-1/30 transition-all duration-500 overflow-hidden relative shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-1/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
                
                <div className="flex items-center gap-6 relative z-10">
                  <div className="shrink-0 w-16 h-16 bg-primary-1 border-2 border-neutral-1 rounded-2xl flex items-center justify-center text-white shadow-[6px_6px_0px_0px_#001125] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all duration-300">
                    {i === 0 && (
                      <svg className="size-8 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    )}
                    {i === 1 && (
                      <svg className="size-8 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                    )}
                    {i === 2 && (
                      <svg className="size-8 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-4xl lg:text-5xl font-black text-neutral-white tracking-tighter leading-none mb-2">
                       <Counter value={stat.num} suffix={stat.suffix} />
                    </h3>
                    <p className="text-neutral-4 text-[11px] lg:text-[13px] font-bold uppercase tracking-[0.2em] leading-tight">
                       {stat.label} di Seluruh Indonesia
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
