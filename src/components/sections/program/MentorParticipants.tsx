"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import MentorCardContents from '@/database/MentorCardContents';
import Container from "@/components/ui/Container";

const SEASON_2_NUMBERS = [
  2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 50, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98
];

const season2Data = SEASON_2_NUMBERS.map(num => ({
  id: `s2-${num}`,
  name: `Participant ${num}`,
  position: "Participants",
  image: `/images/id-card/${num}.webp`,
  link: "#",
  CategoryTeam: { name: "Participants" }
}));

export default function MentorParticipants() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedSeason, setSelectedSeason] = useState("Season 1");

  useEffect(() => {
    const handleResize = () => setItemsPerPage(window.innerWidth >= 1024 ? 5 : 4);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const activeData = selectedSeason === "Season 1" 
    ? MentorCardContents.filter((m) => m.CategoryTeam.name === "Participants") 
    : season2Data;

  const totalPages = Math.ceil(activeData.length / itemsPerPage);
  const currentMembers = activeData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSeasonChange = (season: string) => {
    setSelectedSeason(season);
    setCurrentPage(1);
  };

  const getPaginationRange = () => {
    const delta = 1;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    for (let i of range) {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    }

    return rangeWithDots;
  };

  const paginationRange = getPaginationRange();

  const primaryButton = "bg-primary-1 text-neutral-white shadow-[4px_4px_0_0_#001125]";
  const secondaryButton = "bg-neutral-white border border-neutral-3 text-neutral-1 hover:bg-neutral-50 hover:font-bold font-normal";
  
  const getBtnClass = (disabled: boolean) => 
    disabled 
      ? "bg-secondary-1 text-neutral-white opacity-60 cursor-not-allowed shadow-[2px_2px_0_0_#001125]" 
      : "bg-primary-1 text-neutral-white hover:-translate-y-1 shadow-[4px_4px_0_0_#001125] hover:shadow-[6px_6px_0_0_#001125] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none";

  return (
    <section className="bg-[#b3ecff] relative overflow-hidden flex justify-center pt-[100px] lg:pt-[120px] pb-10 lg:pb-12">
      <Container className="flex justify-center items-start lg:items-center mx-auto gap-2.5 relative z-10 px-4 lg:px-0">
        <div className="flex lg:w-full w-full flex-col items-center gap-6 lg:gap-8 flex-shrink-0">
          
          {/* Header */}
          <div className="w-full max-w-[312px] lg:max-w-[520px] flex flex-col items-center text-center gap-2 relative mx-auto">
            <div className="flex absolute w-[312px] lg:w-[520px] justify-between items-center lg:hidden -top-12">
              <Image src="/images/mascot-icons/pose=3.webp" alt="Mascot" width={70} height={70} className="w-[70px]" />
              <Image src="/images/mascot-icons/pose=4.webp" alt="Mascot" width={70} height={70} className="w-[70px] scale-x-[-1]" />
            </div>

            <h5 className="text-neutral-1 text-sm lg:text-[14px] font-lato font-bold z-10">
              MENTOR ACADEMY NUSANTARA
            </h5>

            <div className="hidden lg:flex absolute w-full lg:w-[600px] justify-between items-center z-[1] top-1/2 -translate-y-1/2">
              <Image src="/images/mascot-icons/pose=3.webp" alt="Mascot" width={100} height={100} className="w-[100px] hover:translate-x-4 transition-transform" />
              <Image src="/images/mascot-icons/pose=4.webp" alt="Mascot" width={100} height={100} className="w-[100px] hover:-translate-x-4 transition-transform scale-x-[-1]" />
            </div>

            <h2 className="self-stretch text-neutral-1 text-[24px] lg:text-[36px] font-lato font-black z-10 uppercase tracking-tight">
              The Participants
            </h2>
          </div>

          {/* Season Selector */}
          <div className="flex items-center gap-4 z-20">
            {["Season 1", "Season 2"].map((season) => (
              <button
                key={season}
                onClick={() => handleSeasonChange(season)}
                className={`px-6 py-2 rounded-xl font-lato font-bold text-sm transition-all duration-300 border-2 border-neutral-1 ${
                  selectedSeason === season ? primaryButton : secondaryButton
                }`}
              >
                {season}
              </button>
            ))}
          </div>

          <div className="w-full flex flex-col items-center lg:gap-0 gap-6 self-stretch">
            
            {/* Pagination Mobile Top */}
            <div className="w-full lg:hidden flex justify-between items-center mb-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`flex p-2 justify-center items-center gap-2 rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === 1)}`}
              >
                <MdKeyboardArrowLeft size={20} className="flex-shrink-0" />
              </button>
              <div className="numbers flex items-center gap-3">
                {paginationRange.map((page, i) => (
                  <p
                    key={i}
                    className={`text-sm font-lato transition-colors duration-200 ${
                      currentPage === page ? "text-primary-1 font-bold scale-110" : "text-neutral-2"
                    } ${page === '...' ? 'cursor-default' : 'cursor-pointer hover:text-primary-1'}`}
                    onClick={() => typeof page === 'number' && setCurrentPage(page)}
                  >
                    {page}
                  </p>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`flex p-2 justify-center items-center gap-2 rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === totalPages)}`}
              >
                <MdKeyboardArrowRight size={20} className="flex-shrink-0" />
              </button>
            </div>

            {/* Members Grid */}
            <div className="w-full flex flex-col items-center self-stretch min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  layout
                  key={`${selectedSeason}-${currentPage}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="w-full flex justify-center items-start content-start self-stretch flex-wrap gap-y-8 gap-x-6"
                >
                  {currentMembers.map((staff, index) => (
                    <motion.div
                      key={staff.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      className="group relative"
                    >
                      <Link href={staff.link || "#"} target="_blank" className="block relative">
                        <div className="relative w-[210px] h-[349px] rounded-2xl overflow-hidden border-2 border-neutral-1 shadow-[6px_6px_0_0_#001125] transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[10px_10px_0_0_#001125] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none">
                          <Image
                            src={staff.image}
                            alt={staff.name}
                            fill
                            className="object-cover"
                            sizes="210px"
                          />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Desktop Bottom */}
            {totalPages > 1 && (
              <div className="w-full max-w-[1146px] hidden lg:flex justify-between items-center">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className={`flex p-2 px-6 justify-center items-center gap-2 rounded-xl transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === 1)}`}
                >
                  <MdKeyboardArrowLeft size={24} className="flex-shrink-0" />
                  <span className="text-sm font-bold">Sebelumnya</span>
                </button>
                
                <div className="flex items-center gap-4">
                  {paginationRange.map((page, i) => (
                    <button
                      key={i}
                      disabled={page === '...'}
                      className={`w-10 h-10 rounded-lg text-sm font-lato transition-all duration-200 border-2 ${
                        currentPage === page 
                        ? "bg-primary-1 text-neutral-white border-neutral-1 shadow-[2px_2px_0_0_#001125] font-black" 
                        : page === '...' 
                        ? "text-neutral-2 border-transparent cursor-default"
                        : "text-neutral-2 border-transparent hover:border-neutral-1 hover:text-neutral-1"
                      }`}
                      onClick={() => typeof page === 'number' && setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className={`flex p-2 px-6 justify-center items-center gap-2 rounded-xl transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === totalPages || totalPages === 0)}`}
                >
                  <span className="text-sm font-bold">Selanjutnya</span>
                  <MdKeyboardArrowRight size={24} className="flex-shrink-0" />
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}