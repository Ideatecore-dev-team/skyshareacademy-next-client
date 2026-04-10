"use client";
import React from "react";
import { FaGraduationCap, FaHandshake, FaLightbulb, FaBookOpen } from "react-icons/fa";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const missions = [
  {
    icon: <FaGraduationCap className="text-neutral-white" size={28} />,
    title: "Mendorong Pengembangan Potensi Diri Remaja",
    description: "Melalui program-program pendidikan dan pelatihan yang inovatif dan berkelanjutan untuk membentuk generasi yang unggul.",
  },
  {
    icon: <FaHandshake className="text-neutral-white" size={28} />,
    title: "Membangun Kerja Sama yang Erat",
    description: "Dengan orang tua, pemerintah, dan berbagai pihak terkait untuk menciptakan ekosistem pembinaan karakter yang holistik dan inklusif.",
  },
  {
    icon: <FaLightbulb className="text-neutral-white" size={28} />,
    title: "Memfasilitasi Kegiatan yang Menginspirasi",
    description: "Menginspirasi kreativitas, terbangunnya integritas, kemandirian, dan leadership di kalangan remaja Indonesia.",
  },
  {
    icon: <FaBookOpen className="text-neutral-white" size={28} />,
    title: "Menanamkan Nilai-nilai Moral dan Etika",
    description: "Melalui pendekatan yang relevan dan adaptif terhadap perkembangan zaman dan kebutuhan generasi Z.",
  },
];

export default function Misi() {
  return (
    <section className="py-20 lg:py-24 bg-neutral-white border-b border-neutral-5">
      <Container>

        {/* Section label */}
        <Reveal width="100%" className="text-center" delay={0.1}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-1 w-8 rounded-full bg-secondary-1" />
            <span className="text-secondary-1 font-semibold text-sm uppercase tracking-widest">Misi</span>
            <div className="h-1 w-8 rounded-full bg-secondary-1" />
          </div>

          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-16">
            Misi Kami
          </h2>
        </Reveal>

        {/* Mission Grid with Staggered Reveal */}
        <Reveal width="100%" staggerChildren={0.15} delay={0.3}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {missions.map((item, i) => (
              <RevealItem key={i}>
                <div
                  className="group flex items-start gap-6 p-8 rounded-2xl border-2 border-neutral-1 bg-neutral-white shadow-[6px_6px_0px_0px_#34BCEE] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_#34BCEE] transition-all duration-300 h-full"
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-secondary-1 group-hover:bg-primary-1 flex items-center justify-center shadow-[4px_4px_0px_0px_#001125] border-2 border-neutral-1 transition-all duration-500 group-hover:rotate-6">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-neutral-1 font-bold text-lg lg:text-xl mb-3 group-hover:text-secondary-1 transition-colors">{item.title}</h3>
                    <p className="text-neutral-2 text-base leading-relaxed text-justify opacity-80">{item.description}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}