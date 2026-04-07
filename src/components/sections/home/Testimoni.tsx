"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Bunda Annisa Rahmawati",
    role: "Istri Dubes Venezuela · Orang tua Ananda Mecca",
    avatar: "/images/mascot-icons/Char-2.webp",
    quote:
      "Percaya banget deh pokoknya sama Skyshare Academy. Percaya diri anak kami jadi bertambah didukung dengan lingkungan pertemanannya yang sholih membuat kami tenang. Orang tuanya juga kompak mendukung untuk perkembangan kebaikan anaknya.",
    rating: 5,
  },
  {
    name: "dr. Faturrachman",
    role: "Fakultas Kedokteran Univ. Airlangga",
    avatar: "/images/mascot-icons/Char-1.webp",
    quote:
      "Selalu dapat banyak pelajaran dan keseruan selama ikut Skyshare Academy. Gak hanya cuma mengaji aja, tapi juga kita bisa sharing dan saling bertukar pendapat serta refreshing bareng. Pokoknya seru!",
    rating: 5,
  },
  {
    name: "Umar Langit",
    role: "Fakultas Seni Rupa DKV UPI Bandung",
    avatar: "/images/mascot-icons/Char-1.webp",
    quote:
      "Sampe akhirnya join Skyshare Academy, mulai sadar tuh ternyata gambarku bisa seluas ini jangkauannya... Kukira skill yang kumiliki ini hanya bisa dinikmati diriku sendiri. Setelah join, aku sadar kalau setiap potensi kita itu layak bersinar terang!",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="size-4 text-primary-1" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="bg-neutral-white border border-neutral-1 rounded-2xl p-6 flex flex-col gap-4 shadow-sm h-full hover:shadow-xl transition-all duration-300 card-3d border-b-4">
      <StarRating count={t.rating} />
      <blockquote className="text-neutral-2 text-sm leading-relaxed italic flex-1">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <div className="border-t border-neutral-5" />
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary-4 overflow-hidden flex-shrink-0 border-2 border-primary-3">
          <Image
            src={t.avatar}
            alt={t.name}
            width={48}
            height={48}
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <p className="text-neutral-1 font-bold text-sm">{t.name}</p>
          <p className="text-neutral-3 text-xs">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimoni() {
  return (
    <section id="testimoni" className="bg-orange-bg bg-cover bg-center py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-neutral-white/90 backdrop-blur-sm" />
      <Container className="relative z-10">

        {/* Header */}
        <Reveal width="100%" className="text-center mb-16" delay={0.1}>
          <div className="inline-flex items-center gap-2 bg-primary-4/60 text-primary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Apa Kata Mereka?
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Suara dari Komunitas Kami
          </h2>
          <p className="text-neutral-3 text-base md:text-lg max-w-xl mx-auto">
            Lebih dari 3000 alumni dan keluarga telah merasakan perbedaannya.
          </p>
        </Reveal>

        {/* Desktop Grid */}
        <Reveal width="100%" staggerChildren={0.2} delay={0.2}>
          <div className="hidden lg:grid grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <RevealItem key={i} className="h-full">
                <TestimonialCard t={t} />
              </RevealItem>
            ))}
          </div>
        </Reveal>

        {/* Mobile / Tablet Swiper */}
        <div className="lg:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 16 },
              640: { slidesPerView: 2, spaceBetween: 24 },
            }}
            className="testimonial-swiper pb-12"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i} className="h-auto">
                <TestimonialCard t={t} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* CTA Button */}
        <Reveal width="100%" className="text-center mt-12 md:mt-16" delay={0.4}>
          <div className="flex flex-col items-center gap-6">
            <Link 
              href="/aboutus"
              className="inline-flex items-center gap-3 bg-primary-1 text-neutral-white font-black text-sm md:text-base px-8 py-4 rounded-2xl border-2 border-neutral-1 shadow-[6px_6px_0px_0px_#001125] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#001125] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all"
            >
              Kenali Kami Lebih Dekat
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            
            <p className="text-neutral-3 text-xs md:text-sm font-medium">
              Bekerja & Berkontribusi untuk Bangsa Sejak <span className="text-neutral-1 font-bold">2006</span>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
