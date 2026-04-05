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
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  useEffect(() => {
    const handleResize = () => setItemsPerPage(window.innerWidth >= 1024 ? 4 : 6);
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

  return (
    <section className="py-20 lg:py-32 bg-blue-bg bg-cover bg-center relative overflow-hidden">
      <div className="absolute inset-0 bg-neutral-white/95" />
      
      <Container className="relative z-10">
        
        {/* Header */}
        <Reveal width="100%" className="relative flex flex-col items-center text-center mb-16" delay={0.1}>
          <div className="absolute -top-10 flex justify-between w-full max-w-lg opacity-20 pointer-events-none">
            <Image src="/images/mascot-icons/pose=3.webp" alt="" width={100} height={100} className="animate-float" />
            <Image src="/images/mascot-icons/pose=4.webp" alt="" width={100} height={100} className="scale-x-[-1] animate-float-delayed" />
          </div>
          
          <div className="inline-flex items-center gap-2 bg-secondary-4/60 text-secondary-1 text-xs font-bold px-4 py-2 rounded-full mb-6 relative">
            OUR TEAM
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-5xl lg:text-6xl mb-4 relative z-10">
            Generasi <span className="text-secondary-1">Penerus</span>
          </h2>
          <p className="text-neutral-3 text-base max-w-xl">
            Bertemu dengan para mentor berdedikasi yang siap membimbingmu menjadi pemimpin masa depan.
          </p>
        </Reveal>

        {/* Filter Desktop */}
        <Reveal width="100%" delay={0.2} y={20}>
          <div className="hidden lg:flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => handleCategoryChange(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 btn-3d ${selectedCategory === cat ? "bg-secondary-1 text-neutral-white translate-x-[4px] translate-y-[4px] shadow-none" : "bg-neutral-white text-neutral-2 hover:text-secondary-1"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Filter Mobile */}
        <Reveal width="100%" delay={0.2} y={20} className="lg:hidden">
          <div className="flex justify-center mb-12">
            <CustomDropdown categories={categories} selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} />
          </div>
        </Reveal>

        {/* Members Grid with Staggered Reveal */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              layout
              key={`${selectedCategory}-${currentPage}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {currentMembers.map((staff, index) => (
                <motion.div
                  key={staff.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group flex flex-col items-center"
                >
                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-neutral-1 shadow-sm group-hover:shadow-2xl transition-all duration-500 card-3d border-b-4">
                    <Link href={staff.link || "#"} target="_blank" className="block w-full h-full">
                      <Image
                        src={staff.image}
                        alt={staff.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </Link>
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-1/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                      <h4 className="text-neutral-white font-bold text-xl">{staff.name}</h4>
                      <p className="text-neutral-white/70 text-sm font-medium">{staff.position || "Mentor"}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Reveal */}
        {totalPages > 1 && (
          <Reveal width="100%" delay={0.5} y={20}>
            <div className="mt-16 flex items-center justify-between border-t border-neutral-5 pt-8">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-neutral-2 hover:text-secondary-1 disabled:opacity-30 transition-all border border-transparent hover:border-secondary-1 active:scale-95"
              >
                <MdKeyboardArrowLeft size={24} />
                <span className="hidden md:inline">Sebelumnya</span>
              </button>
              
              <div className="flex gap-4">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`size-10 rounded-full text-sm font-bold transition-all active:scale-95 ${currentPage === i + 1 ? "bg-secondary-1 text-neutral-white shadow-md transform scale-110" : "text-neutral-3 hover:text-secondary-1"}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-neutral-2 hover:text-secondary-1 disabled:opacity-30 transition-all border border-transparent hover:border-secondary-1 active:scale-95"
              >
                <span className="hidden md:inline">Berikutnya</span>
                <MdKeyboardArrowRight size={24} />
              </button>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}