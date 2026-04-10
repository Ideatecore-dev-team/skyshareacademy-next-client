"use client";
import React from "react";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const benefits = [
  {
    id: "01",
    title: "Knowledge",
    desc: "Menambah dan memperluas pengetahuan baru untuk memahami banyak bidang keilmuan selain dari materi yang biasa mereka pelajari di kelas.",
    bgColor: "bg-[#34BCEE]",
    textColor: "text-white"
  },
  {
    id: "02",
    title: "Experience",
    desc: "Pengalaman sebagai guru terbaik akan didapatkan oleh member. Hal ini dikarenakan ada banyak dan beragam aktivitas yang bisa dilakukan dalam program ini.",
    bgColor: "bg-primary-1",
    textColor: "text-white"
  },
  {
    id: "03",
    title: "Skills (Soft & Hard)",
    desc: "Keterampilan hidup akan diasah sebagai bekal untuk berinteraksi di masyarakat dan memberikan manfaat bagi bangsa dan dunia.",
    bgColor: "bg-[#34BCEE]",
    textColor: "text-white"
  },
  {
    id: "04",
    title: "Basic Manner",
    desc: "Karakter baik seperti percaya diri, mandiri, bertanggungjawab, mampu beradaptasi, disiplin, toleransi, dll. akan terus dilatih dan ditumbuhkan dengan dibimbing oleh mentor.",
    bgColor: "bg-primary-1",
    textColor: "text-white"
  },
  {
    id: "05",
    title: "Inspirasi & Motivasi",
    desc: "Member akan banyak mendapatkan inspirasi dan motivasi dari para tokoh yang dijumpai selama program ini berlangsung. Salah satu contohnya adalah pada program 'Catch the Wisdom'.",
    bgColor: "bg-[#34BCEE]",
    textColor: "text-white"
  },
  {
    id: "06",
    title: "Networking",
    desc: "Jaringan yang dimiliki akan bertambah seiring dengan banyaknya interaksi yang dilakukan saat berjalannya program.",
    bgColor: "bg-primary-1",
    textColor: "text-white"
  },
  {
    id: "07",
    title: "Support System",
    desc: "Dukungan moril dan materiil dari berbagai pihak akan menjadi faktor penting untuk perkembangan member yang akan didapatkan melalui program ini.",
    bgColor: "bg-[#34BCEE]",
    textColor: "text-white"
  }
];

export default function Benefit() {
  return (
    <section className="bg-background py-20 lg:py-24 border-b border-neutral-5">
      <Container>
        <Reveal width="100%" className="text-center mb-16" delay={0.1}>
          <div className="inline-flex items-center gap-2 border border-secondary-1/50 text-secondary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Member Benefits
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[40px] leading-tight mb-4">
            Keunggulan & Manfaat
          </h2>
          <p className="text-neutral-3 text-base md:text-lg max-w-3xl mx-auto leading-relaxed text-center">
            Terletak pada pelibatan secara langsung member dalam setiap aktivitas yang dilakukan sehingga mereka akan merasakan sensasi dan manfaat yang akan berguna bagi kehidupannya di masa depan.
          </p>
        </Reveal>

        <Reveal width="100%" staggerChildren={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <RevealItem key={i} className={i === 6 ? "md:col-span-2 lg:col-span-3 xl:col-span-1" : ""}>
                <div className="group h-full bg-white border border-neutral-1 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 card-3d border-b-4 flex flex-col hover:-translate-y-2">
                  <div className={`w-14 h-14 rounded-xl ${b.bgColor} ${b.textColor} flex items-center justify-center font-bold text-2xl mb-6 shadow-inner border-2 border-neutral-1`}>
                    {b.id}
                  </div>
                  <h3 className="font-bold text-lg text-neutral-1 mb-3 group-hover:text-primary-1 transition-colors">{b.title}</h3>
                  <p className="text-neutral-3 text-base leading-relaxed text-justify">{b.desc}</p>
                </div>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
