"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { createSlug } from "@/lib/slugify";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

interface ArticleListProps {
  searchTerm: string;
  articles: any[];
  sortOrder: string | null;
  selectedCategories: any | null;
}

export default function ArticleList({ searchTerm, articles, sortOrder, selectedCategories }: ArticleListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 6;
  const listRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    // Reset to page 1 on filter/search change
    setCurrentPage(1);
  }, [searchTerm, selectedCategories]);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    if (listRef.current) {
        listRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredArticles = React.useMemo(() => {
    let result = [...articles];

    if (selectedCategories) {
      result = result.filter((a) => a.category_id === selectedCategories.category_id);
    }

    if (searchTerm) {
      result = result.filter((a) => a.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (sortOrder) {
      result.sort((a, b) => {
        const dateA = new Date(a.updatedAt).getTime();
        const dateB = new Date(b.updatedAt).getTime();
        return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
      });
    }

    return result;
  }, [articles, searchTerm, selectedCategories, sortOrder]);

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const displayedArticles = filteredArticles.slice((currentPage - 1) * articlesPerPage, currentPage * articlesPerPage);
  
  const getBtnClass = (disabled: boolean) => 
    disabled 
      ? "bg-secondary-1 text-neutral-white opacity-60 cursor-not-allowed shadow-[2px_2px_0_0_#001125]" 
      : "bg-primary-1 text-neutral-white hover:-translate-y-1 shadow-[4px_4px_0_0_#001125] hover:shadow-[6px_6px_0_0_#001125] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none";


  const extractExcerpt = (html: string, limit: number) => {
    const stripped = html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
    return stripped.length > limit ? stripped.substring(0, limit) + "..." : stripped;
  };

  return (
    <section ref={listRef} className="py-16 lg:py-24 bg-background">
      <Container>
        
        {/* Title */}
        <Reveal width="100%" delay={0.1}>
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-12 border-b border-neutral-5 pb-6">
            <h2 className="text-neutral-1 font-bold text-2xl md:text-3xl">
              {searchTerm || selectedCategories ? (
                <span className="flex items-center gap-3">
                  <svg className="size-6 text-primary-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                  Hasil Pencarian
                </span>
              ) : "Artikel Terbaru"}
            </h2>
            <p className="text-neutral-4 text-sm mt-2 md:mt-0">
              Menampilkan <span className="text-neutral-1 font-semibold">{displayedArticles.length}</span> dari <span className="text-neutral-1 font-semibold">{filteredArticles.length}</span> artikel
            </p>
          </div>
        </Reveal>

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <Reveal width="100%" delay={0.2}>
            <div className="flex flex-col items-center text-center py-20 bg-neutral-white rounded-2xl border border-dashed border-neutral-5">
              <Image src="/images/mascot-icons/mascot-404.webp" alt="Not Found" width={240} height={240} className="mb-6 opacity-80" />
              <h3 className="text-neutral-1 font-bold text-xl mb-2">Artikel Tidak Ditemukan</h3>
              <p className="text-neutral-3 text-sm max-w-sm">Coba gunakan kata kunci lain atau hapus filter untuk melihat semua artikel kami.</p>
            </div>
          </Reveal>
        )}

        {/* Pagination Mobile Top */}
        {totalPages > 1 && (
          <div className="flex lg:hidden justify-between items-center mb-8 px-2">
            <button
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`flex p-2 justify-center items-center rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === 1)}`}
            >
              <MdKeyboardArrowLeft size={20} className="flex-shrink-0" />
            </button>
            <div className="flex items-center gap-4">
              {Array.from({ length: totalPages }, (_, i) => (
                <p
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className={`text-sm font-lato cursor-pointer transition-all duration-200 
                              ${currentPage === i + 1 
                                ? "text-primary-1 font-bold scale-110" 
                                : "text-neutral-3"
                              } hover:text-primary-1`}
                >
                  {i + 1}
                </p>
              ))}
            </div>
            <button
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`flex p-2 justify-center items-center rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === totalPages)}`}
            >
              <MdKeyboardArrowRight size={20} className="flex-shrink-0" />
            </button>
          </div>
        )}
 
        {/* Grid with Layout Animation */}
        <div className="min-h-[400px] lg:min-h-[600px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {displayedArticles.map((article, i) => (
                <motion.div
                  layout
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: (i % 6) * 0.1 }}
                >
                  <Link
                    href={`/article/${article.id}/${createSlug(article.title)}`}
                    className="group bg-neutral-white border border-neutral-1 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col card-3d border-b-4 h-full"
                  >
                    {/* Image Container */}
                  <div className="relative h-56 overflow-hidden rounded-t-[15px]">
                    <Image
                      src={article.image_heading}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                      <span 
                        style={{ backgroundColor: article.category_color }}
                        className="px-4 py-1.5 rounded-full text-neutral-white text-[10px] font-bold uppercase tracking-wider shadow-lg"
                      >
                        {article.category_name}
                      </span>
                    </div>
                  </div>
 
                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-neutral-1 font-bold text-lg mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-primary-1 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-neutral-3 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                      {extractExcerpt(article.content || "", 120)}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-neutral-5">
                      <span className="text-neutral-4 text-xs font-medium">
                        {new Date(article.updatedAt).toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                      <div className="flex items-center gap-1.5 text-primary-1 font-bold text-xs uppercase tracking-widest">
                        Baca Selengkapnya
                        <svg className="size-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
 
        {/* Pagination Desktop Bottom */}
        {totalPages > 1 && (
          <Reveal width="100%" className="mt-16 border-t border-neutral-5 pt-10 hidden lg:block" delay={0.2}>
            <div className="flex justify-between items-center">
              {/* Previous Button */}
              <button
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`flex p-2 px-5 justify-center items-center gap-2 rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === 1)}`}
              >
                <MdKeyboardArrowLeft size={20} className="flex-shrink-0" />
                <span className="text-[14px] font-lato font-bold">Sebelumnya</span>
              </button>
 
              {/* Page Numbers */}
              <div className="flex items-center gap-[24px]">
                {Array.from({ length: totalPages }, (_, i) => (
                  <p
                    key={i}
                    onClick={() => handlePageChange(i + 1)}
                    className={`text-sm font-lato cursor-pointer transition-all duration-200 
                                ${currentPage === i + 1 
                                  ? "text-primary-1 font-extrabold text-[16px] scale-110" 
                                  : "text-neutral-3 font-normal"
                                } hover:text-primary-1`}
                  >
                    {i + 1}
                  </p>
                ))}
              </div>
 
              {/* Next Button */}
              <button
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`flex p-2 px-5 justify-center items-center gap-2 rounded-lg transition-all duration-300 border-2 border-neutral-1 ${getBtnClass(currentPage === totalPages)}`}
              >
                <span className="text-[14px] font-lato font-bold">Selanjutnya</span>
                <MdKeyboardArrowRight size={20} className="flex-shrink-0" />
              </button>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}