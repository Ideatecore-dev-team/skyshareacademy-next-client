"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import skyshareApi from "@/lib/skyshareApi";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import Container from "@/components/ui/Container";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Pagination, Autoplay } from "swiper/modules";

export default function CurrentGroupTalent() {
  const [groups, setGroups] = useState([]);
  const [dataGroups, setDataGroups] = useState([]);
  const [openGroupId, setOpenGroupId] = useState(null);

  useEffect(() => {
    const getGroupSchool = async function () {
      try {
        const response = await skyshareApi.get("/school");
        setGroups(response.data.data);
      } catch (error : any) {
        console.error("Error fetching schools:", error);
        if (error.code === 'ERR_NETWORK') {
          console.warn("Network Error detected. Ensure api.skyshareacademy.id is reachable.");
        }
      }
    };
    getGroupSchool();
  }, []);

  const getDataGroupByid = async function (id) {
    try {
      const response = await skyshareApi.get(`group/school/${id}`);
      setDataGroups(response.data.data);
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
  };

  const handleToggleGroup = function (id) {
    if (openGroupId === id) {
      setOpenGroupId(null);
      setDataGroups([]);
    } else {
      setOpenGroupId(id);
      getDataGroupByid(id);
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-background overflow-hidden border-t border-neutral-5">
      <Container>
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-4/60 text-primary-1 text-xs font-bold px-4 py-2 rounded-full mb-4">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            JEJARING KAMI
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-5xl">
            Current <span className="text-primary-1">Groups</span>
          </h2>
          <p className="mt-4 text-neutral-3 text-base max-w-2xl">
            Daftar sekolah dan institusi yang telah bergabung dalam ekosistem pengembangan karakter Skyshare Academy.
          </p>
        </div>

        {groups.length > 0 ? (
          <Swiper
            spaceBetween={24}
            modules={[Pagination, Autoplay]}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            className="pb-16"
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {groups.map((group : any) => {
              const isOpen = openGroupId === group.id;
              return (
                <SwiperSlide key={group.id}>
                  <div className="group bg-neutral-white border border-neutral-1 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 h-full flex flex-col card-3d border-b-4">
                    
                    {/* Map Section */}
                    <div className="overflow-hidden rounded-t-2xl">
                      <div className="relative h-48 grayscale group-hover:grayscale-0 transition-all duration-700">
                        <iframe
                          title={`Map of ${group.nama_sekolah}`}
                          src={group.embed_map}
                          className="w-full h-full border-none"
                          loading="lazy"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neutral-white to-transparent" />
                      </div>
                    </div>

                    {/* Logo & Info */}
                    <div className="p-6 pt-0 flex flex-col items-center text-center -mt-10 relative z-10 flex-1">
                      <div className="size-20 rounded-full border-4 border-neutral-white shadow-xl overflow-hidden mb-4 bg-neutral-white">
                        <Image
                          src={group.gambar_logo_sekolah}
                          alt={group.nama_sekolah}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                          sizes="80px"
                        />
                      </div>
                      
                      <h3 className="text-neutral-1 font-bold text-xl mb-2 line-clamp-1">{group.nama_sekolah}</h3>
                      <p className="text-neutral-3 text-xs leading-relaxed mb-6 line-clamp-2 italic px-4">
                        &quot;{group.alamat}&quot;
                      </p>

                      <button
                        onClick={() => handleToggleGroup(group.id)}
                        className={`mt-auto w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm transition-all duration-300 ${isOpen ? "bg-neutral-1 text-neutral-white" : "bg-primary-4/50 text-primary-1 hover:bg-primary-1 hover:text-neutral-white shadow-sm"}`}
                      >
                        {isOpen ? "Tutup Detail" : "Lihat Kelompok"}
                        <svg className={`size-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="w-full overflow-hidden"
                          >
                            <div className="pt-6 space-y-3 text-left">
                              <p className="text-neutral-3 text-[10px] font-bold uppercase tracking-widest text-center mb-2">Daftar Link Kelompok</p>
                              {dataGroups && dataGroups.length > 0 ? (
                                dataGroups.map((dataGroup : any) => (
                                  <a
                                    key={dataGroup.id}
                                    href={dataGroup.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 p-3 rounded-xl bg-background hover:bg-primary-4 transition-colors group/link"
                                  >
                                    <div className="size-8 rounded-lg bg-neutral-white flex items-center justify-center shadow-sm">
                                      <svg className="size-4 text-primary-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                                      </svg>
                                    </div>
                                    <span className="text-neutral-1 font-bold text-sm group-hover/link:text-primary-1 transition-colors">{dataGroup.name}</span>
                                  </a>
                                ))
                              ) : (
                                <p className="text-center text-red-500 text-xs font-bold py-4">Belum ada group terdaftar</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-1" />
          </div>
        )}
      </Container>
    </section>
  );
}