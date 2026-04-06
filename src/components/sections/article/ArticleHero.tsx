import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SearchbarArticle from "@/components/sections/article/SearchbarArticle";
import Container from "@/components/ui/Container";

interface ArticleHeroProps {
  onSearch: (term: string, categories: any | null, sortOrder: string) => void;
  articles: any[];
}

export default function ArticleHero({ onSearch, articles }: ArticleHeroProps) {
  const categories = useMemo(() => {
    const uniqueCategories: any[] = [];
    articles.forEach((article) => {
      if (!uniqueCategories.some((cat) => cat.category_id === article.category_id)) {
        uniqueCategories.push({
          category_id: article.category_id,
          category_name: article.category_name,
          category_color: article.category_color,
        });
      }
    });
    return uniqueCategories;
  }, [articles]);

  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [sortOrder, setSortOrder] = useState("newest");
  
  // Pending states for modal
  const [pendingCategory, setPendingCategory] = useState<any | null>(null);
  const [pendingSortOrder, setPendingSortOrder] = useState("newest");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleOpenFilter = () => {
    setPendingCategory(selectedCategory);
    setPendingSortOrder(sortOrder);
    setIsFilterOpen(true);
  };

  const handleSearchSubmit = (term: string) => {
    onSearch(term, selectedCategory, sortOrder);
  };

  const handleApplyFilters = () => {
    setSelectedCategory(pendingCategory);
    setSortOrder(pendingSortOrder);
    onSearch("", pendingCategory, pendingSortOrder);
    setIsFilterOpen(false);
  };

  return (
    <section className="relative bg-blue-bg bg-cover bg-center pt-32 lg:pt-48 pb-16 lg:pb-24">
      <div className="absolute inset-0 bg-secondary-1/10 backdrop-blur-[2px] transition-all duration-700" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent" />
      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Mascot */}
          <div className="mb-8 transform hover:scale-110 transition-transform duration-500">
            <Image 
              src="/images/mascot-icons/pose=5.webp" 
              alt="Article Mascot" 
              width={160} 
              height={160} 
              className="w-32 lg:w-40 drop-shadow-xl"
              sizes="(max-width: 1024px) 128px, 160px"
            />
          </div>

          <div className="relative mb-10 w-full flex flex-col items-center">
             {/* Float Filter Toggle Button */}
             <div className="absolute -right-4 -top-12 lg:-right-8 lg:-top-16 z-20">
                <button
                    onClick={handleOpenFilter}
                    className="flex items-center justify-center p-3 lg:p-4 rounded-xl border-2 border-neutral-1 bg-neutral-white text-neutral-1 transition-all duration-300 btn-3d shadow-[4px_4px_0_0_#001125]"
                    title="Filter & Urutkan"
                >
                    <svg className="size-5 lg:size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
                        <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
                        <line x1="2" y1="14" x2="6" y2="14" /><line x1="10" y1="8" x2="14" y2="8" /><line x1="18" y1="16" x2="22" y2="16" />
                    </svg>
                </button>
            </div>

            <h1 className="text-neutral-1 font-bold text-4xl md:text-5xl lg:text-6xl mb-6 relative px-8">
              Jelajahi <span className="text-primary-2">Artikel Kami</span>
            </h1>
            
            <p className="text-neutral-3 text-base md:text-lg max-w-2xl text-center">
              Temukan berbagai tips mentoring, panduan parenting, dan inspirasi pengembangan diri terbaru dari tim ahli Skyshare Academy.
            </p>
          </div>

          <div className="w-full max-w-3xl">
              <SearchbarArticle onSearch={handleSearchSubmit} />
          </div>

          {/* Popup Filter Modal */}
          <AnimatePresence>
            {isFilterOpen && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop with Scroll Lock equivalent */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsFilterOpen(false)}
                  className="absolute inset-0 bg-neutral-1/40 backdrop-blur-md"
                />

                {/* Modal Box */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="relative w-full max-w-2xl bg-neutral-white border border-neutral-1 rounded-[32px] shadow-2xl overflow-hidden card-3d border-b-8 p-6 md:p-10"
                >
                  <div className="flex justify-between items-center mb-8 pb-4 border-b border-neutral-5">
                    <h3 className="text-xl font-extrabold text-neutral-1">Pengaturan Filter</h3>
                    <button 
                      onClick={() => setIsFilterOpen(false)}
                      className="p-2 hover:bg-neutral-5 rounded-full transition-colors"
                    >
                      <svg className="size-6 text-neutral-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex flex-col gap-10">
                    {/* Categories */}
                    <div className="text-left">
                      <h4 className="text-neutral-1 font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary-1" />
                        Pilih Kategori
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => setPendingCategory(null)}
                          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all btn-3d ${!pendingCategory ? "bg-primary-1 text-neutral-white translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_0px_#001125]" : "bg-neutral-white text-neutral-3 hover:text-primary-1"}`}
                        >
                          Semua
                        </button>
                        {categories.map((cat) => (
                          <button
                            key={cat.category_id}
                            onClick={() => setPendingCategory(cat)}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all btn-3d ${pendingCategory?.category_id === cat.category_id ? "bg-primary-1 text-neutral-white translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_0px_#001125]" : "bg-neutral-white text-neutral-3 hover:text-primary-1"}`}
                          >
                            {cat.category_name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sorting */}
                    <div className="text-left">
                      <h4 className="text-neutral-1 font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary-1" />
                        Urutan Artikel
                      </h4>
                      <div className="flex gap-4">
                        {[
                          { id: "newest", label: "Terbaru" },
                          { id: "oldest", label: "Terlama" },
                        ].map((sort) => (
                          <button
                            key={sort.id}
                            onClick={() => setPendingSortOrder(sort.id)}
                            className={`px-6 py-3 rounded-xl text-xs font-bold transition-all btn-3d ${pendingSortOrder === sort.id ? "bg-secondary-1 text-neutral-white translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_0px_#001125]" : "bg-neutral-white text-neutral-3 hover:text-secondary-1"}`}
                          >
                            {sort.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-12">
                    <button
                      onClick={handleApplyFilters}
                      className="w-full py-4 bg-primary-1 text-neutral-white font-bold rounded-2xl hover:bg-primary-2 transition-colors btn-3d shadow-[4px_4px_0_0_#001125]"
                    >
                      Terapkan Filter
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>
      </Container>
    </section>
  );
}
