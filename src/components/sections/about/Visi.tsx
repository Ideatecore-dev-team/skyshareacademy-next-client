"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Container from "@/components/ui/Container";
import "swiper/css";
import "swiper/css/autoplay";

const benefits = [
  {
    id: "01",
    title: "Knowledge",
    desc: "Memperluas ilmu selain dari materi di kelas.",
    bgColor: "bg-[#34BCEE]",
  },
  {
    id: "02",
    title: "Experience",
    desc: "Pengalaman terbaik melalui beragam aktivitas.",
    bgColor: "bg-primary-1",
  },
  {
    id: "03",
    title: "Soft & Hard Skills",
    desc: "Keterampilan diasah sebagai bekal berinteraksi.",
    bgColor: "bg-[#34BCEE]",
  },
  {
    id: "04",
    title: "Basic Manner",
    desc: "Melatih kemandirian, kedisiplinan dan adaptasi.",
    bgColor: "bg-primary-1",
  },
  {
    id: "05",
    title: "Insight & Motivasi",
    desc: "Inspirasi dari para tokoh di berbagai program.",
    bgColor: "bg-[#34BCEE]",
  },
  {
    id: "06",
    title: "Networking",
    desc: "Membangun jaringan antar member yang luas.",
    bgColor: "bg-primary-1",
  },
  {
    id: "07",
    title: "Support System",
    desc: "Dukungan moril penting dari berbagi relasi.",
    bgColor: "bg-[#34BCEE]",
  }
];

export default function Visi() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <Container>

        {/* Section label */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-1 w-8 rounded-full bg-primary-1" />
          <span className="text-primary-1 font-semibold text-sm uppercase tracking-widest">Visi & Benefit</span>
          <div className="h-1 w-8 rounded-full bg-primary-1" />
        </div>

        <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] text-center leading-tight mb-6">
          Visi Kami
        </h2>
        <p className="text-neutral-2 text-base md:text-lg text-center max-w-3xl mx-auto leading-relaxed mb-16 px-4">
          Menjadi lembaga pengembangan diri dan karakter remaja yang <strong>progresif, inovatif</strong>, bersinergi mendukung pemerintah untuk menciptakan generasi penerus bangsa yang <strong>berintegritas</strong> dan <strong>berdaya saing tinggi</strong>.
        </p>

        {/* Benefits — Swiper carousel */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <Swiper
            spaceBetween={24}
            autoplay={{ delay: 0, disableOnInteraction: false }}
            loop={true}
            speed={4000}
            modules={[Autoplay]}
            className="!pb-6 !overflow-visible pt-12 [&_.swiper-wrapper]:!ease-linear"
            breakpoints={{
              320: { slidesPerView: 1.5, spaceBetween: 16 },
              640: { slidesPerView: 2.5, spaceBetween: 20 },
              1024: { slidesPerView: 3.5, spaceBetween: 32 },
              1280: { slidesPerView: 4.5, spaceBetween: 32 },
            }}
          >
            {benefits.map((b, i) => (
              <SwiperSlide key={i} className="!h-auto py-8">
                <div className="group bg-neutral-white rounded-2xl p-6 pt-10 flex flex-col items-center text-center gap-3 border-2 border-neutral-1 shadow-[6px_6px_0px_0px_#001125] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_#001125] transition-all duration-300 relative h-full">
                  <div className={`absolute -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-2xl ${b.bgColor} text-white font-bold text-xl shadow-[4px_4px_0px_0px_#001125] border-2 border-neutral-1 group-hover:scale-110 transition-transform duration-500`}>
                    {b.id}
                  </div>
                  <h4 className="text-neutral-1 font-bold text-lg px-2 mt-2 group-hover:text-primary-1 transition-colors">{b.title}</h4>
                  <p className="text-neutral-3 text-base leading-relaxed text-justify">{b.desc}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
}