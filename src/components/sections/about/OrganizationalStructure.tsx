"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MdArrowDropDown } from "react-icons/md";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { image } from "framer-motion/client";

const orgData = [
  // Executive Board
  { id: 6, category: "Executive Board", name: "A. Malik, SEI., MBA., C.IP.", role: "CEO", image: "/images/id-card/KaMalique.webp" },
  { id: 2, category: "Executive Board", name: "Drs. Satria Hadi Lubis, MM., MBA.", role: "Pembina" },
  { id: 3, category: "Executive Board", name: "Setiawan, SAP., M.Adm.K.P.", role: "Profesional Advisor" },
  { id: 4, category: "Executive Board", name: "M. Lukman, SE., MM.", role: "Profesional Advisor" },
  { id: 5, category: "Executive Board", name: "Dr. Benny Heltonika, M.Si.", role: "Pengawas" },
  { id: 7, category: "Executive Board", name: "Fauzan Hakim", role: "QC", image: "/images/id-card/fauzan.webp" },

  // Central Leaders
  { id: 8, category: "Central Leaders", name: "A. Malik, SEI., MBA., C.IP.", role: "CEO", image: "/images/id-card/KaMalique.webp" },
  { id: 9, category: "Central Leaders", name: "dr. Andika Indra.P", role: "Vice CEO", image: "/images/id-card/dr. Andika Indra Purwantoro_Sumut.webp" },
  { id: 10, category: "Central Leaders", name: "Saniyyah M., S.I.Kom.", role: "Secretary", image: "/images/id-card/saniyyah.webp" },
  { id: 11, category: "Central Leaders", name: "Ika Aprilia, SEI.", role: "Treasurer", image: "/images/id-card/Ika Aprilia.webp" },
  { id: 12, category: "Central Leaders", name: "Habiburrahman, Lc., Al Hafidz", role: "Leader SkyStars" },
  { id: 13, category: "Central Leaders", name: "Syahidan Arief", role: "Leader SkyGen", image: "/images/id-card/Syahidan arief.webp" },
  { id: 14, category: "Central Leaders", name: "Apt. Sri Wahyuni", role: "Leader SkyWave", image: "/images/id-card/Nuni.webp" },
  { id: 15, category: "Central Leaders", name: "M. Alfi Syahfi, S.Sos.", role: "Leader SkyShow", image: "/images/id-card/alfi syahri.webp" },

  // SkyGen Team
  { id: 16, category: "SkyGen Team", name: "Syahidan Arief", role: "Leader SkyGen", image: "/images/id-card/Syahidan arief.webp" },
  { id: 17, category: "SkyGen Team", name: "Anna Amania Khusnayaini, S.TP, M.Si", role: "Crew", image: "/images/id-card/Anna Amania Khusnayaini.webp" },
  { id: 18, category: "SkyGen Team", name: "Ahmad Fadhil, S.Si.", role: "Crew", image: "/images/id-card/Ahmad Fadhil.webp" },
  { id: 19, category: "SkyGen Team", name: "dr. Nakhwah Hunaifi", role: "Crew" },

  // SkyWave Team
  { id: 20, category: "SkyWave Team", name: "Apt. Sri Wahyuni", role: "Leader SkyWave", image: "/images/id-card/Nuni.webp" },
  { id: 21, category: "SkyWave Team", name: "Masyuni Hutasahut, M.S.Kom.", role: "Crew" },
  { id: 22, category: "SkyWave Team", name: "Rita Septiani, M.Pd.", role: "Crew", image: "/images/id-card/Rita.webp" },
  { id: 23, category: "SkyWave Team", name: "M. Farhan Ramadhan, S.Kom.", role: "Crew", image: "/images/id-card/Farhan Ramadhan.webp" },
  { id: 24, category: "SkyWave Team", name: "Fathi Ahmad", role: "Crew", image: "/images/id-card/fathi ahmad.webp" },
  { id: 25, category: "SkyWave Team", name: "Umar", role: "Crew" },
  { id: 26, category: "SkyWave Team", name: "Maulana", role: "Crew", image: "/images/id-card/Maulana.webp" },

  // SkyStars Team
  { id: 27, category: "SkyStars Team", name: "Habiburrahman, Lc., Al Hafidz", role: "Leader SkyStars" },
  { id: 28, category: "SkyStars Team", name: "Yusuf Al Hafidz", role: "Crew" },
  { id: 29, category: "SkyStars Team", name: "Iklil Al Hafidz", role: "Crew" },
  { id: 30, category: "SkyStars Team", name: "Etika Fitriasih, SE.", role: "Crew", image: "/images/id-card/Etika Fitriasih.webp" },
];

const categories = ["Executive Board", "Central Leaders", "SkyGen Team", "SkyWave Team", "SkyStars Team"];

const CustomDropdown = ({ selectedCategory, onCategoryChange }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full max-w-xs lg:hidden mb-8 z-20">
      <button
        className="flex items-center justify-between w-full px-6 py-4 bg-neutral-white border border-neutral-1 rounded-xl transition-all btn-3d"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-neutral-1">{selectedCategory}</span>
        <MdArrowDropDown className={`text-neutral-1 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-20 mt-2 w-full bg-neutral-white border border-neutral-1 rounded-xl shadow-xl overflow-hidden card-3d border-b-4"
          >
            {categories.map((cat: string, i: number) => (
              <button
                key={i}
                className="w-full text-left px-6 py-3 text-sm text-neutral-2 hover:bg-background hover:text-primary-1 transition-colors"
                onClick={() => {
                  onCategoryChange(cat);
                  setIsOpen(false);
                }}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function OrganizationalStructure() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  const currentMembers = orgData.filter((m) => m.category === selectedCategory);

  const primaryButton = "bg-primary-1 text-neutral-white hover:bg-secondary-2 shadow-[4px_4px_0_0_#001125] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#001125] transition-all";
  const secondaryButton = "bg-neutral-white border-2 border-neutral-1 text-neutral-1 hover:bg-neutral-50 hover:font-bold font-normal transition-all hover:-translate-y-0.5 hover:shadow-[2px_2px_0_0_#001125]";

  return (
    <section className="bg-background py-20 lg:py-32 relative overflow-hidden">
      <Container className="relative z-10 flex flex-col items-center">
        
        {/* Header */}
        <Reveal width="100%" className="text-center mb-12" delay={0.1}>
          <div className="inline-flex items-center gap-2 border border-secondary-1/50 text-secondary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            Struktur Organisasi
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Di Balik Kehebatan <span className="text-primary-1">Skyshare</span>
          </h2>
          <p className="text-neutral-3 text-base md:text-lg max-w-xl mx-auto">
            Mengenal lebih dekat tim yang berdedikasi membangun ekosistem kepemimpinan Nusantara.
          </p>
        </Reveal>

        {/* Filter Desktop */}
        <Reveal width="100%" className="w-full flex justify-center mb-12 hidden lg:flex">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-6 rounded-xl font-bold text-sm ${selectedCategory === cat ? primaryButton : secondaryButton}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Filter Mobile */}
        <CustomDropdown selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

        {/* Members Grid using the 3D Card Style */}
        <div className="w-full flex justify-center min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center items-start content-start self-stretch flex-wrap gap-8"
            >
              {currentMembers.map((staff, index) => (
                <motion.div
                  key={staff.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex flex-col items-center gap-4 group"
                >
                  <div className="w-[210px] h-[349px] bg-neutral-white rounded-[14px] shadow-[4px_4px_0_0_#001125] border-2 border-neutral-1 hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#001125] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-300 ease-in-out relative flex flex-col">
                    
                    {/* Image Area */}
                    <div className="flex-1 w-full bg-blue-bg/20 rounded-t-[12px] flex items-center justify-center relative overflow-hidden">
                        {staff.image ? (
                           <Image 
                             src={staff.image} 
                             alt={staff.name} 
                             fill
                             className="object-cover object-top"
                           />
                        ) : (
                           <>
                             <div className="absolute inset-0 bg-neutral-2/10 mix-blend-multiply" />
                             {/* Generic Person Placeholder */}
                             <div className="w-[110px] h-[110px] rounded-full bg-neutral-white shadow-md flex items-center justify-center border-4 border-secondary-1 z-10">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[60px] h-[60px] text-neutral-3/50" viewBox="0 0 24 24" fill="currentColor">
                                  <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
                                </svg>
                             </div>
                           </>
                        )}
                    </div>

                    {/* Content Area */}
                    <div className="h-[90px] shrink-0 w-full bg-neutral-white flex flex-col justify-center items-center px-4 py-2 border-t-2 border-neutral-1 rounded-b-[12px] z-10">
                        <p className="text-secondary-1 text-[11px] font-bold uppercase tracking-wider mb-1 line-clamp-1 text-center">{staff.role}</p>
                        <h4 className="text-neutral-1 font-bold text-[14px] text-center line-clamp-2 leading-tight">{staff.name}</h4>
                    </div>

                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </Container>
    </section>
  );
}
