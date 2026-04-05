"use client";
import React, { useState } from "react";
import Image from "next/image";

interface SearchbarArticleProps {
  onSearch: (term: string) => void;
}

export default function SearchbarArticle({ onSearch }: SearchbarArticleProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="group relative w-full flex items-center bg-neutral-white border border-neutral-5 rounded-full px-2 py-2 shadow-sm hover:shadow-xl hover:border-primary-1 transition-all duration-500"
    >
      <div className="pl-6 flex items-center text-neutral-4 group-focus-within:text-primary-1 transition-colors">
        <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </div>
      
      <input
        type="text"
        name="article"
        id="article-search"
        placeholder="Masukkan judul artikel..."
        className="w-full bg-transparent border-none outline-none px-4 text-neutral-1 font-medium placeholder:text-neutral-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
      <button
        type="submit"
        className="bg-primary-1 hover:bg-primary-2 text-neutral-white px-8 py-3 rounded-full font-bold text-sm transition-all shadow-lg active:scale-95 flex items-center gap-2"
      >
        <span>Cari</span>
        <svg className="size-4 hidden sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </form>
  );
}
