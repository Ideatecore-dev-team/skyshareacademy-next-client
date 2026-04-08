"use client";
import React from "react";
import skyshareApi from "@/lib/skyshareApi";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { createSlug } from "@/lib/slugify";
import { Swiper, SwiperSlide } from "swiper/react";
import Container from "@/components/ui/Container";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

function HomeArticle({ initialArticles = [] }: { initialArticles?: any[] }) {
  const [articles, setArticles] = useState(initialArticles);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (articles.length === 0) {
      const getAllArticle = async function () {
        try {
          const response = await skyshareApi.get("/article");
          setArticles(response.data.data);
        } catch (error) {
          console.log(error);
        }
      };
      getAllArticle();
    }

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 638);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [articles.length]);

  const sortArticles = [...articles]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 3);

  const router = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const extractAndLimitContent = (htmlContent: string, limit: number) => {
    if (!htmlContent) return "";
    let strippedContent = htmlContent.replace(/<[^>]*>/g, "");
    strippedContent = strippedContent.replace(/&nbsp;/g, "");
    strippedContent = strippedContent.trim();
    if (strippedContent.length > limit) {
      return strippedContent.substring(0, limit) + "...";
    }
    return strippedContent;
  };

  return (
    <section className="bg-background py-16 lg:py-24">
      <Container>
        {/* Header Row */}
        <div className="flex flex-col md:flex-row items-center md:justify-between mb-8 lg:mb-12">
          <h2 className="font-bold text-2xl md:text-3xl lg:text-4xl text-neutral-1 text-center md:text-left w-full md:w-auto">
            Artikel Terbaru
          </h2>
          <button
            onClick={() => {
              router.push("/article");
              scrollToTop();
            }}
            className="group hidden md:flex items-center gap-2 border-[1.5px] border-primary-1 bg-primary-1 text-white text-sm px-6 py-3 rounded-xl font-bold transition-all duration-300 btn-3d active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#001125]"
            style={{ boxShadow: `4px 4px 0px 0px #001125` }}
          >
            Lihat Semua
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="transition-transform duration-300"
            >
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>

        {/* Content Area */}
        <div className="article-list">
          {isMobile ? (
            <div className="-mx-4"> {/* Allow swiper to bleed to edge on mobile */}
              <Swiper
                spaceBetween={20}
                slidesPerView={"auto"}
                centeredSlides={true}
                pagination={{ clickable: true }}
                modules={[Pagination]}
                className="pb-[72px] !px-4"
              >
                {sortArticles.map((article) => (
                  <SwiperSlide key={article.id} className="!w-[280px] !h-auto pb-16">
                    <ArticleCard 
                      article={article} 
                      scrollToTop={scrollToTop} 
                      extractContent={extractAndLimitContent} 
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortArticles.map((article) => (
                <ArticleCard 
                  key={article.id}
                  article={article} 
                  scrollToTop={scrollToTop} 
                  extractContent={extractAndLimitContent} 
                />
              ))}
            </div>
          )}
        </div>

        {/* Mobile View More Button */}
        <div className="mt-8 flex justify-center md:hidden">
          <button
            onClick={() => {
              router.push("/article");
              scrollToTop();
            }}
            className="flex items-center justify-center gap-2 border-[1.5px] border-primary-1 bg-primary-1 text-white font-bold text-sm px-10 py-3.5 rounded-xl transition-all duration-300 btn-3d active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#001125] w-max"
            style={{ boxShadow: `4px 4px 0px 0px #001125` }}
          >
            Lihat Semua Artikel
          </button>
        </div>
      </Container>
    </section>
  );
}

function ArticleCard({ article, scrollToTop, extractContent }: any) {
  return (
    <Link
      href={`/article/${article.id}/${createSlug(article.title)}`}
      onClick={scrollToTop}
      className="group flex flex-col bg-neutral-white border border-neutral-1 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 h-full card-3d border-b-4"
    >
      {/* Image Wrapper */}
      <div className="relative h-56 overflow-hidden rounded-t-[15px]">
        <Image
          src={article.image_heading}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4">
          <span 
            style={{ backgroundColor: article.category_color }}
            className="text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg"
          >
            {article.category_name}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-lg text-neutral-1 mb-3 line-clamp-2 group-hover:text-primary-1 transition-colors">
          {article.title}
        </h3>
        <p className="text-neutral-3 text-sm leading-relaxed mb-6 line-clamp-3">
          {extractContent(article.content, 120)}
        </p>
        
        <div className="mt-auto flex items-center gap-2 text-primary-1 font-bold text-sm">
          <span>Baca Selengkapnya</span>
          <svg className="size-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
          </svg>
        </div>
      </div>
    </Link>
  );
}

export default HomeArticle;