"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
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
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleSearchSubmit = (term: string) => {
    onSearch(term, selectedCategory, sortOrder);
  };

  const updateFilters = (cat: any | null, order: string) => {
    setSelectedCategory(cat);
    setSortOrder(order);
    onSearch("", cat, order);
  };

  return (
    <section className="relative bg-orange-bg bg-cover bg-center pt-32 lg:pt-48 pb-16 lg:pb-24">
      <div className="absolute inset-0 bg-neutral-white/90 backdrop-blur-sm" />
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

          <h1 className="text-neutral-1 font-bold text-4xl md:text-5xl lg:text-6xl mb-4">
            Jelajahi <span className="text-primary-1">Artikel Kami</span>
          </h1>
          
          <p className="text-neutral-3 text-base md:text-lg mb-10 max-w-2xl">
            Temukan berbagai tips mentoring, panduan parenting, dan inspirasi pengembangan diri terbaru dari tim ahli Skyshare Academy.
          </p>

          {/* Search & Filter Container */}
          <div className="w-full flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 w-full">
              <SearchbarArticle onSearch={handleSearchSubmit} />
            </div>
            
            {/* Filter Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-2 px-6 py-4 rounded-xl border transition-all duration-300 btn-3d ${isFilterOpen ? "bg-neutral-1 text-neutral-white translate-x-[4px] translate-y-[4px] shadow-none" : "bg-neutral-white text-neutral-1"}`}
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
                <line x1="2" y1="14" x2="6" y2="14" /><line x1="10" y1="8" x2="14" y2="8" /><line x1="18" y1="16" x2="22" y2="16" />
              </svg>
              <span className="font-bold text-sm">Filter</span>
            </button>
          </div>

          {/* Expandable Filter Panel */}
          {isFilterOpen && (
            <div className="w-full mt-6 p-8 bg-neutral-white border border-neutral-1 rounded-2xl shadow-xl animate-in slide-in-from-top-4 duration-300 text-left card-3d border-b-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                
                {/* Categories */}
                <div>
                  <h4 className="text-neutral-1 font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-1" />
                    Kategori
                  </h4>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => updateFilters(null, sortOrder)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all btn-3d ${!selectedCategory ? "bg-primary-1 text-neutral-white translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_0px_#001125]" : "bg-neutral-white text-neutral-3 hover:text-primary-1"}`}
                      >
                        Semua
                      </button>
                      {categories.map((cat) => (
                        <button
                          key={cat.category_id}
                          onClick={() => updateFilters(cat, sortOrder)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all btn-3d ${selectedCategory?.category_id === cat.category_id ? "bg-primary-1 text-neutral-white translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_0px_#001125]" : "bg-neutral-white text-neutral-3 hover:text-primary-1"}`}
                        >
                          {cat.category_name}
                        </button>
                      ))}
                    </div>
                </div>

                {/* Sorting */}
                <div>
                  <h4 className="text-neutral-1 font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary-1" />
                    Urutkan
                  </h4>
                    <div className="flex gap-3">
                      {[
                        { id: "newest", label: "Terbaru" },
                        { id: "oldest", label: "Terlama" },
                      ].map((sort) => (
                        <button
                          key={sort.id}
                          onClick={() => updateFilters(selectedCategory, sort.id)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all btn-3d ${sortOrder === sort.id ? "bg-secondary-1 text-neutral-white translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_0px_#001125]" : "bg-neutral-white text-neutral-3 hover:text-secondary-1"}`}
                        >
                          {sort.label}
                        </button>
                      ))}
                    </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </Container>
    </section>
  );
}
