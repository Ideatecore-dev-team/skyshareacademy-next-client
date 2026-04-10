"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const coopTypes = [
  {
    type: "Tipe A",
    points: [
      "PIC & Operator ditangani langsung oleh tim Skyshare Academy Indonesia Pusat",
      "Penyediaan & Upgrading Mentor",
      "Perencanaan dan pelaksanaan program Skyshare Academy (Talents & Mentor Academy)",
      "Pengklasifikasian member (Minat bakat & Grade)",
      "Evaluating & Reporting"
    ],
    price: "Mulai 50k",
    satuan: "per orang/bln",
    mainImage: "/images/stockphotos/WhatsApp Image 2025-09-23 at 22.56.50.webp",
    mascots: ["/images/mascot-icons/pose=1.webp", "/images/mascot-icons/pose=9.webp"],
    badgeColor: "bg-primary-1",
  },
  {
    type: "Tipe B",
    points: [
      "Skyshare Academy Indonesia bertindak sebagai konsultan program",
      "PIC dan Operator ditunjuk oleh yayasan atau lembaga",
      "Setahun 2x mendapatkan kunjungan offline",
      "Penyediaan & Upgrading Mentor dilakukan oleh PIC",
      "Seluruh program menjadi tanggungjawab PIC"
    ],
    price: "10k",
    satuan: "per orang/bln",
    mainImage: "/images/stockphotos/WhatsApp Image 2025-09-23 at 22.56.52.webp",
    mascots: ["/images/mascot-icons/pose=5.webp", "/images/mascot-icons/pose=6.webp"],
    badgeColor: "bg-secondary-1",
  },
  {
    type: "Tipe C",
    points: [
      "Skyshare Academy Indonesia Pusat sebagai PIC",
      "Operator ditunjuk oleh yayasan/lembaga",
      "Mendapatkan kunjungan min. 4x dari pusat",
      "Penyediaan & Upgrading Mentor menjadi tanggungjawab PIC dibantu operator",
      "PIC membantu terlaksananya seluruh program Skyshare Academy dalam 1 periode"
    ],
    price: "15k",
    satuan: "per orang/bln",
    mainImage: "/images/stockphotos/WhatsApp Image 2025-09-23 at 22.56.53 (1).webp",
    mascots: ["/images/mascot-icons/pose=7.webp", "/images/mascot-icons/pose=8.webp"],
    badgeColor: "bg-primary-1",
  }
];

const mentorFacilities = [
  { name: "Transport", value: "50k", unit: "per orang/bulan" },
  { name: "Mentor Academy (Upme, Teachme, Coachme)", value: "50k", unit: "per orang/event" },
  { name: "Buku Panduan", value: "100k", unit: "per orang/tahun" },
];

export default function CooperationSection() {
  return (
    <section className="bg-background py-20 lg:py-32 relative border-t border-neutral-5">
      <Container>
        {/* Header */}
        <Reveal width="100%" className="text-center mb-16" delay={0.1}>
          <div className="inline-flex items-center gap-2 border border-secondary-1/50 text-secondary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Kerjasama
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Proposal Penawaran <span className="text-primary-1">Kerjasama</span>
          </h2>
          <p className="text-neutral-3 text-base md:text-lg max-w-2xl mx-auto">
            Mari berkolaborasi membangun ekosistem kepemimpinan yang efektif dan berkelanjutan untuk remaja di Indonesia.
          </p>
        </Reveal>

        {/* Cooperation Cards */}
        <Reveal width="100%" staggerChildren={0.2} delay={0.2}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {coopTypes.map((coop, i) => (
              <RevealItem key={i} className="h-full">
                <div className="group bg-white border-2 border-neutral-1 rounded-2xl flex flex-col h-full card-3d border-b-4 hover:-translate-y-2 transition-all duration-300">
                  {/* Image Header */}
                  <div className="relative h-48 w-full border-b-2 border-neutral-1 overflow-hidden rounded-t-[14px]">
                    <div className={`absolute top-4 left-4 ${coop.badgeColor} text-white font-bold px-4 py-1.5 rounded-xl z-20 border-2 border-neutral-1 shadow-[2px_2px_0px_0px_#001125]`}>
                      0{i+1}
                    </div>
                    {/* Main Stock Image Background */}
                    <div className="absolute inset-0 z-0">
                      <Image src={coop.mainImage} alt={coop.type} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                      <div className="absolute inset-0 bg-blue-bg/20 mix-blend-multiply"></div>
                    </div>
                    {/* Mascots Overlay */}
                    <div className="absolute bottom-0 left-0 w-full flex justify-between px-4 z-10 pointer-events-none translate-y-2">
                       {coop.mascots.map((imgSrc, imgIdx) => (
                           <div 
                             key={imgIdx} 
                             className="relative h-28 w-24 group-hover:-translate-y-3 transition-transform duration-500 ease-out"
                           >
                             <Image src={imgSrc} alt="Mascot Overlay" fill className="object-contain drop-shadow-[3px_3px_0_rgba(0,17,37,0.5)]" sizes="96px" />
                           </div>
                       ))}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-bold text-2xl text-neutral-1 mb-4">{coop.type}</h3>
                    <ul className="space-y-3 mb-6 flex-1">
                      {coop.points.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-primary-1/20 flex items-center justify-center">
                            <span className="w-2 h-2 rounded-full bg-primary-1"></span>
                          </div>
                          <p className="text-base text-neutral-2 leading-relaxed text-justify">{pt}</p>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Price Block */}
                    <div className="bg-background border-t-2 border-neutral-1 -mx-6 -mb-6 p-6 mt-auto rounded-b-[14px]">
                      <p className="text-secondary-1 text-[10px] sm:text-xs font-bold uppercase mb-1">Budgeting</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-neutral-1 font-bold text-xl leading-none">{coop.price}</p>
                        <p className="text-neutral-3 text-sm">{coop.satuan}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </div>
        </Reveal>



        {/* Facilities Table */}
        <Reveal width="100%" delay={0.5}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h3 className="text-neutral-1 font-bold text-2xl mb-4">Kebutuhan Fasilitas Mentor</h3>
              <p className="text-neutral-3 text-base leading-relaxed text-justify mb-4">
                Oprec & Mentor Academy merupakan rangkaian kegiatan yang dilakukan untuk rekrutmen dan meningkatkan kompetensi & kapasitas mentor baik soft skill maupun hard skill agar memiliki kemampuan 3K + 1P (Komitmen, Konsisten, Kreatif dan ber-Pengalaman).
              </p>
              <p className="text-neutral-3 text-base leading-relaxed text-justify">
                Mentor sebagai pendamping perlu mendapatkan fasilitas agar dapat mendampingi member dengan baik. 
              </p>
              <div className="mt-10 flex justify-center w-full">
                {/* CTA Contact Us */}
                <Link 
                  href="/contactus"
                  className="inline-flex items-center gap-2 bg-primary-1 hover:brightness-110 text-white font-bold px-8 py-4 rounded-2xl border-2 border-neutral-1 shadow-[4px_4px_0px_0px_#001125] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#001125] transition-all active:translate-y-0 active:shadow-none text-base lg:text-lg"
                >
                  Tertarik untuk kerjasama?
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border-2 border-neutral-1 rounded-[14px] overflow-hidden shadow-[6px_6px_0_0_#001125] card-3d">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-primary-4 text-primary-1 border-b-2 border-neutral-1">
                      <th className="p-4 py-5 font-bold text-sm whitespace-nowrap">Fasilitas yang didapat</th>
                      <th className="p-4 py-5 font-bold text-sm">Value</th>
                      <th className="p-4 py-5 font-bold text-sm">Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mentorFacilities.map((fac, i) => (
                      <tr key={i} className="border-b border-neutral-5 hover:bg-background transition-colors">
                        <td className="p-4 text-sm font-semibold text-neutral-1 flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-[#34BCEE]"></div>
                          {fac.name}
                        </td>
                        <td className="p-4 text-sm font-bold text-secondary-1">{fac.value}</td>
                        <td className="p-4 text-sm text-neutral-3">{fac.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
