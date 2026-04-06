"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MdArrowDropDown, MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import MentorCardContents from '@/database/MentorCardContents';
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const CustomDropdown = ({ categories, selectedCategory, onCategoryChange }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full max-w-xs lg:hidden">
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

export default function MentorTeams() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  useEffect(() => {
    const handleResize = () => setItemsPerPage(window.innerWidth >= 1024 ? 5 : 6);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const uniqueCategories = Array.from(new Set(MentorCardContents.map((m) => m.CategoryTeam.name)));
  const categories = ["Semua", ...uniqueCategories];

  const filteredMembers = selectedCategory === "Semua" 
    ? MentorCardContents 
    : MentorCardContents.filter((m) => m.CategoryTeam.name === selectedCategory);

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const currentMembers = filteredMembers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const primaryButton = "bg-primary-1 text-neutral-white hover:bg-secondary-2";
  const secondaryButton = "bg-neutral-white border border-neutral-3 text-neutral-1 hover:bg-neutral-50 hover:font-bold font-normal";
  
  const getBtnClass = (disabled: boolean) => 
    disabled 
      ? "bg-secondary-1 text-neutral-white opacity-60 cursor-not-allowed shadow-[2px_2px_0_0_#001125]" 
      : "bg-primary-1 text-neutral-white hover:-translate-y-1 shadow-[4px_4px_0_0_#001125] hover:shadow-[6px_6px_0_0_#001125] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none";

  return (
    <section className="bg-[#b3ecff] relative overflow-hidden flex justify-center pt-[100px] lg:pt-[120px] pb-10 lg:pb-12">
      <Container className="our-team-section flex justify-center items-start lg:items-center mx-auto gap-2.5 relative z-10 px-4 lg:px-0">
        <div className="our-team-container flex lg:w-full w-full flex-col items-center gap-4 lg:gap-6 flex-shrink-0">
          
          {/* Header */}
          <div className="our-team-heading w-full max-w-[312px] lg:max-w-[520px] flex flex-col items-center text-center gap-1 lg:gap-2 relative mx-auto">
            {/* Mobile Mascots */}
            <div className="flex absolute w-[312px] lg:w-[520px] justify-between items-center lg:hidden mt-[4px]">
              <Image src="/images/mascot-icons/pose=3.webp" alt="Mascot" width={70} height={70} className="w-[70px]" />
              <Image src="/images/mascot-icons/pose=4.webp" alt="Mascot" width={70} height={70} className="w-[70px] scale-x-[-1]" />
            </div>

            <h5 className="text-neutral-1 text-sm lg:text-[14px] font-lato font-bold z-10">
              OUR TEAM
            </h5>

            {/* Desktop Mascots */}
            <div className="hidden lg:flex absolute w-full lg:w-[520px] justify-between items-center z-[1] top-1/2 -translate-y-1/2">
              <Image src="/images/mascot-icons/pose=3.webp" alt="Mascot" width={90} height={90} className="w-[90px] hover:translate-x-4 transition-transform" />
              <Image src="/images/mascot-icons/pose=4.webp" alt="Mascot" width={90} height={90} className="w-[90px] hover:-translate-x-4 transition-transform scale-x-[-1]" />
            </div>

            <h2 className="self-stretch text-neutral-1 text-[20px] lg:text-[28px] font-lato font-bold z-10">
              MANS SEASON 1
            </h2>
          </div>

          <div className="our-team-ctg-and-staff w-full flex flex-col items-center gap-4 lg:gap-6 self-stretch">
            
            {/* Filter Desktop & Mobile */}
            <div className="hidden lg:flex items-center gap-[10px]">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => handleCategoryChange(cat)}
                  className={`w-max h-[30px] py-1 px-4 flex justify-center items-center rounded-md font-lato font-bold text-[13px] transition-colors duration-300 ${selectedCategory === cat ? primaryButton : secondaryButton}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="w-full flex justify-center mb-2 lg:hidden">
              <CustomDropdown categories={categories} selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} />
            </div>

            {/* Pagination Mobile Top */}
            <div className="our-team-btn-container w-full lg:hidden flex justify-between items-center mb-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`flex p-2 justify-center items-center gap-2 rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === 1)}`}
              >
                <MdKeyboardArrowLeft size={20} className="flex-shrink-0" />
              </button>
              <div className="numbers flex items-center gap-3">
                {Array.from({ length: totalPages }, (_, i) => (
                  <p
                    key={i}
                    className={`text-sm font-lato cursor-pointer transition-colors duration-200 ${currentPage === i + 1 ? "text-primary-1 font-bold scale-110" : "text-neutral-2"} hover:text-primary-1`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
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
            <div className="our-team-all-staff flex flex-col items-center self-stretch min-h-[360px]">
              <AnimatePresence mode="wait">
                <motion.div
                  layout
                  key={`${selectedCategory}-${currentPage}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4 }}
                  className="cards-container flex justify-center items-start content-start self-stretch flex-wrap gap-y-6 gap-x-4"
                >
                  {currentMembers.map((staff, index) => (
                    <motion.div
                      key={staff.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      className="staff-card flex w-[210px] flex-col items-start gap-[12px]"
                    >
                      <Link href={staff.link || "#"} target="_blank" className="block w-full">
                        <Image
                          src={staff.image}
                          alt={staff.name}
                          width={210}
                          height={349}
                          className="w-[210px] h-[349px] object-cover rounded-[14px] shadow-[4px_4px_0_0_#001125] border-2 border-neutral-1 hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#001125] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-300 ease-in-out"
                        />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Desktop Bottom */}
            <div className="our-team-btn-container w-full hidden lg:flex justify-between items-center mt-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`flex p-2 px-5 justify-center items-center gap-2 rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === 1)}`}
              >
                <MdKeyboardArrowLeft size={20} className="flex-shrink-0" />
                <p className="text-[14px] font-lato font-bold">Sebelumnya</p>
              </button>
              
              <div className="numbers flex items-center gap-[24px]">
                {Array.from({ length: totalPages || 1 }, (_, i) => (
                  <p
                    key={i}
                    className={`text-sm font-lato cursor-pointer transition-colors duration-200 ${currentPage === i + 1 ? "text-primary-1 font-extrabold text-[16px]" : "text-neutral-2 font-normal"} hover:text-primary-1`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </p>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages || totalPages === 0}
                className={`flex p-2 px-5 justify-center items-center gap-2 rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === totalPages || totalPages === 0)}`}
              >
                <p className="text-[14px] font-lato font-bold">Selanjutnya</p>
                <MdKeyboardArrowRight size={20} className="flex-shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}