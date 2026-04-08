"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { createSlug } from "@/lib/slugify";
import Container from "@/components/ui/Container";

interface Article {
  id?: string | number;
  title?: string;
  category_color?: string;
  category_name?: string;
  image_heading?: string;
  admin_name?: string;
  content?: string;
  updatedAt?: string;
}

interface PageProps {
  article: Article;
  latestArticles: Article[];
}

export default function ArticlePageOpenned({ article = {}, latestArticles = [] }: PageProps) {
  if (!article || Object.keys(article).length === 0) {
    return (
      <div className="py-20 text-center flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-1" />
        <p className="text-neutral-3 animate-pulse">Memuat artikel...</p>
      </div>
    );
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section className="pb-20 lg:pb-32 bg-neutral-white">
      <Container>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12"
        >
          
          {/* ────── MAIN CONTENT (70%) ────── */}
          <div className="lg:col-span-8">
            
            {/* Main Featured Image */}
            <motion.div variants={itemVariants} className="relative rounded-2xl overflow-hidden shadow-2xl mb-12 card-3d border-b-4">
              <Image
                src={article.image_heading || ""}
                alt={article.title || ""}
                width={1200}
                height={675}
                className="w-full h-auto"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 1200px"
              />
            </motion.div>

            {/* Content Meta */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 mb-12 py-6 border-b border-neutral-5 font-jakarta">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-1/10 flex items-center justify-center text-primary-1">
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="8" r="4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-neutral-4 font-bold uppercase tracking-widest leading-none mb-1">Written By</p>
                  <p className="text-neutral-1 font-bold text-sm">{article.admin_name || "Skyshare Admin"}</p>
                </div>
              </div>

              <div className="hidden sm:block w-px h-6 bg-neutral-5" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-neutral-5 flex items-center justify-center text-neutral-3">
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-neutral-4 font-bold uppercase tracking-widest leading-none mb-1">Published on</p>
                  <p className="text-neutral-1 font-bold text-sm">
                    {article.updatedAt ? new Date(article.updatedAt).toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' }) : "-"}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Article Content */}
            <motion.div 
              variants={itemVariants}
              className="prose prose-lg prose-neutral max-w-none 
                prose-headings:text-neutral-1 prose-headings:font-bold prose-headings:font-jakarta
                prose-p:text-neutral-2 prose-p:leading-relaxed prose-p:text-lg lg:prose-p:text-xl
                prose-strong:text-neutral-1
                prose-img:rounded-3xl prose-img:shadow-xl
                prose-blockquote:border-primary-1 prose-blockquote:bg-background/40 prose-blockquote:rounded-3xl prose-blockquote:p-8
                prose-a:text-primary-1 prose-a:no-underline hover:prose-a:underline
              "
            >
              <div dangerouslySetInnerHTML={{ __html: article.content || "" }} />
            </motion.div>

            {/* Bottom Decoration */}
            <div className="mt-20 pt-10 border-t border-neutral-5 flex justify-between items-center opacity-40 grayscale hover:opacity-100 transition-all">
              <Image src="/images/mascot-icons/pose=5.webp" alt="" width={100} height={100} className="w-24 animate-float" />
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-right text-neutral-1">Happy Reading!</p>
            </div>
          </div>

          {/* ────── SIDEBAR (30%) ────── */}
          <aside className="lg:col-span-4 space-y-12">
            
            {/* Latest Articles Sidebar */}
            <motion.div variants={itemVariants} className="bg-background/50 border border-neutral-1 rounded-2xl p-8 card-3d border-b-4">
              <h3 className="text-neutral-1 font-bold text-xl mb-8 flex items-center gap-3">
                <span className="w-6 h-1 rounded-full bg-primary-1" />
                Artikel Terkait
              </h3>
              
              <div className="space-y-6">
                {(
                  latestArticles.filter(a => a.id !== article.id && a.category_name === article.category_name).length > 0
                  ? latestArticles.filter(a => a.id !== article.id && a.category_name === article.category_name)
                  : latestArticles.filter(a => a.id !== article.id)
                ).slice(0, 4).map((a) => (
                  <Link 
                    key={a.id} 
                    href={`/article/${a.id}/${createSlug(a.title || "")}`}
                    className="group flex gap-4 items-start"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                      <Image 
                        src={a.image_heading || ""} 
                        alt="" 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-500" 
                        sizes="80px"
                      />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-neutral-1 font-bold text-sm line-clamp-2 leading-tight group-hover:text-primary-1 transition-colors mb-1">
                        {a.title}
                      </h4>
                      <p className="text-neutral-4 text-[10px] font-bold uppercase tracking-widest">
                        {a.category_name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <Link 
                href="/article"
                className="inline-flex items-center gap-2 text-primary-1 font-bold text-xs uppercase tracking-widest mt-10 hover:gap-4 transition-all"
              >
                Lihat Semua Artikel
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </motion.div>

            {/* Sidebar CTA */}
            <motion.div variants={itemVariants} className="bg-neutral-white border border-neutral-1 rounded-2xl p-8 text-neutral-1 overflow-hidden relative group card-3d border-b-8 border-primary-1">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-1/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <h4 className="text-xl font-extrabold mb-4 relative z-10">Mulai Langkahmu Bersama Kami!</h4>
              <p className="text-neutral-2 text-sm mb-8 relative z-10 leading-relaxed font-medium">Bergabung dalam ekosistem mentoring terbesar untuk masa depan yang lebih bermakna.</p>
              <Link 
                href="/contactus"
                className="w-full inline-flex items-center justify-center bg-primary-1 hover:bg-primary-2 py-4 rounded-xl font-bold text-sm transition-all btn-3d text-neutral-white relative z-10"
              >
                Konsultasi Sekarang
              </Link>
            </motion.div>

          </aside>

        </motion.div>
      </Container>
    </section>
  );
}