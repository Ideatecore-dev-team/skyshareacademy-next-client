"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaHandshake, FaBookOpen, FaRocket } from "react-icons/fa";
import Container from "@/components/ui/Container";

const advantages = [
  {
    title: "Personalized Mentorship",
    description: "Dapatkan bimbingan yang disesuaikan dengan kebutuhanmu, mendukungmu menghadapi tantangan akademik dan pertumbuhan karakter.",
    icon: FaHandshake,
  },
  {
    title: "Exclusive Resources",
    description: "Akses ke workshop, seminar, dan komunitas positif yang memperluas wawasan dan pengalaman belajarmu.",
    icon: FaBookOpen,
  },
  {
    title: "Future Advancement",
    description: "Bukan sekadar mentoring, tapi persiapan sukses untuk masa depan melalui pengembangan life skills yang esensial.",
    icon: FaRocket,
  },
];

export default function SkyshareAbout() {
  return (
    <section className="py-20 lg:py-32 bg-orange-bg bg-cover bg-center relative">
      <div className="absolute inset-0 bg-neutral-white/90" />
      
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Content */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 lg:w-24 lg:h-24 flex-shrink-0 animate-float">
                <Image src="/images/mascot-icons/pose=3.webp" alt="Mascot" width={96} height={96} className="w-full h-auto" />
              </div>
              <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl leading-tight">
                Apa itu <span className="text-primary-1">Talents Academy?</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-neutral-2 text-base md:text-lg leading-relaxed mb-8">
              <p>
                Talents Academy adalah program unggulan yang berfokus pada optimasi potensi dan karakter remaja (disebut &quot;talents&quot;) melalui pendekatan teman sebaya.
              </p>
              <p>
                Setiap talent akan dibimbing untuk mengoptimalkan <strong>Multiple Intelligence</strong> dan <strong>The 7 Essential Life Skills</strong> melalui rangkaian kegiatan yang seru, interaktif, dan penuh makna.
              </p>
            </div>

            <Link
              href="/ourprogram/talent/activities"
              className="inline-flex items-center gap-2 bg-neutral-1 hover:bg-neutral-2 text-neutral-white font-bold text-sm px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Lihat Seluruh Kegiatan
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          {/* Cards */}
          <div className="lg:col-span-6 space-y-4">
            {advantages.map((item, i) => (
              <div 
                key={i}
                className="group bg-neutral-white border border-neutral-5 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex items-start gap-5"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-1 flex items-center justify-center text-neutral-white shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  <item.icon className="size-7" />
                </div>
                <div>
                  <h3 className="text-neutral-1 font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-neutral-3 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}