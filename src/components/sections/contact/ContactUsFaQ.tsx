"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";

const faqs = [
  {
    id: 1,
    pertanyaan: "Bagaimana cara mendaftar Mentoring Skyshare Academy?",
    jawaban: "Untuk mendaftar, Anda bisa mengunjungi halaman pendaftaran Talents Academy di website kami dan mengisi formulir yang tersedia melalui link pendaftaran.",
  },
  {
    id: 2,
    pertanyaan: "Apa saja materi yang akan diajarkan?",
    jawaban: "Kami mengajarkan kurikulum komprehensif mulai dari Character Building, Leadership, Communication, hingga Spiritual Intelligence yang disesuaikan dengan profil masing-masing mentee.",
  },
  {
    id: 3,
    pertanyaan: "Apakah ada sesi konsultasi personal?",
    jawaban: "Ya, kami menyediakan sesi konsultasi personal 1-on-1 bagi para member untuk membahas strategi pengembangan diri dan kendala secara lebih mendalam.",
  },
  {
    id: 4,
    pertanyaan: "Berapa biaya pendaftaran mentoring?",
    jawaban: "Biaya pendaftaran bervariasi tergantung program (Talent, Mentor, atau Parents). Silakan hubungi admin kami untuk mendapatkan penawaran terbaik dan info beasiswa jika tersedia.",
  },
  {
    id: 5,
    pertanyaan: "Apakah ada event untuk seorang Mentor?",
    jawaban: "Ya! Program Mentor Academy dirancang khusus untuk mencetak mentor-mentor nasional berkualitas dengan standar kepemimpinan yang tinggi.",
  },
  {
    id: 6,
    pertanyaan: "Apa yang membedakan Skyshare Academy dengan yang lain?",
    jawaban: "Kami berfokus pada pendekatan praktis dan bimbingan personal yang menyesuaikan dengan gaya belajar serta jenis kecerdasan mentee masing-masing (Multiple Intelligences).",
  },
];

function FaqItem({ faq, isOpen, toggle }: { faq: (typeof faqs)[0]; isOpen: boolean; toggle: () => void }) {
  return (
    <div className={`group border rounded-2xl overflow-hidden transition-all duration-300 card-3d border-b-4 ${isOpen ? "border-primary-1 bg-white shadow-lg" : "border-neutral-1 bg-neutral-white/50 hover:bg-white"}`}>
      <button
        onClick={toggle}
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
      >
        <h4 className={`font-bold text-sm md:text-base leading-snug transition-colors ${isOpen ? "text-primary-1" : "text-neutral-1"}`}>
          {faq.pertanyaan}
        </h4>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-primary-1 text-neutral-white rotate-180" : "bg-neutral-5 text-neutral-3 group-hover:bg-primary-4 group-hover:text-primary-1"}`}>
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 text-neutral-3 text-sm leading-relaxed border-t border-neutral-5 pt-4">
              {faq.jawaban}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactUsFaQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section id="faq" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Decorative Mascot */}
      <div className="absolute top-10 -left-10 opacity-10 pointer-events-none">
        <Image src="/images/mascot-icons/pose=1.webp" alt="" width={300} height={300} sizes="300px" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Content */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-secondary-4/60 text-secondary-1 text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
              </svg>
              FAQ
            </div>
            <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-6">
              Pertanyaan yang <span className="text-secondary-1">Sering Ditanyakan</span>
            </h2>
            <p className="text-neutral-3 text-base md:text-lg mb-8 leading-relaxed">
              Temukan jawaban cepat atas keraguanmu mengenai program mentoring, pendaftaran, dan metode pengajaran kami.
            </p>
            <div className="hidden lg:block">
              <Image 
                src="/images/mascot-icons/pose=1.webp" 
                alt="FAQ Mascot" 
                width={200} 
                height={200}
                className="drop-shadow-xl animate-float"
                sizes="200px"
              />
            </div>
          </div>

          {/* Right: FAQ Accordions */}
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq) => (
              <FaqItem
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                toggle={() => setOpenId(openId === faq.id ? null : faq.id)}
              />
            ))}
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="mt-16 text-center">
          <p className="text-neutral-3 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Belum menemukan jawaban yang kamu cari? Jangan ragu untuk langsung berkonsultasi dengan tim kami melalui tombol WhatsApp di atas.
          </p>
        </div>
      </Container>
    </section>
  );
}