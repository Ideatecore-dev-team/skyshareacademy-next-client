"use client";
import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";

interface Article {
  title?: string;
  category_name?: string;
  category_color?: string;
}

export default function ArticleHeroOpenned({ article = {} }: { article: Article }) {
  return (
    <section className="relative pt-32 pb-12 lg:pt-48 lg:pb-16 bg-neutral-white overflow-hidden">
      {/* Decorative gradient overlay for texture */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-4/10 to-transparent opacity-50" />
      
      <Container className="relative z-10">
        
        {/* Back Button with subtle style */}
        <Link
          href="/article"
          className="inline-flex items-center gap-2 text-neutral-4 hover:text-primary-1 font-bold text-xs uppercase tracking-widest mb-12 transition-all transition-colors group"
        >
          <svg className="size-4 group-hover:-translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Articles
        </Link>

        {/* Content Header */}
        <div className="max-w-4xl">
          {article.category_name && (
            <div className="flex items-center gap-3 mb-6">
              <div 
                className="w-10 h-1 rounded-full" 
                style={{ backgroundColor: article.category_color || "#FEA02F" }} 
              />
              <span className="text-neutral-3 text-xs font-bold uppercase tracking-[0.3em]">
                {article.category_name}
              </span>
            </div>
          )}
          
          <h1 className="text-neutral-1 font-bold text-3xl md:text-5xl lg:text-[72px] leading-[1.1] tracking-tight">
            {article.title || "Untitled Article"}
          </h1>
          
          {/* Subtle separator */}
          <div className="mt-12 w-full h-px bg-neutral-5 opacity-50" />
        </div>
      </Container>
    </section>
  );
}
