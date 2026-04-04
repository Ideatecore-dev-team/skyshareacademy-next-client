"use client";
import { useState } from "react";
import ArticleHero from "@/components/sections/article/ArticleHero";
import ArticleList from "@/components/sections/article/ArticleList";

export default function ArticlePageClient({ initialArticles }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);

  const handleSearch = (term, categories, order) => {
    setSearchTerm(term);
    setSelectedCategories(categories);
    setSortOrder(order);
  };

  return (
    <>
      <ArticleHero onSearch={handleSearch} articles={initialArticles} />
      <ArticleList
        searchTerm={searchTerm}
        selectedCategories={selectedCategories}
        sortOrder={sortOrder}
        articles={initialArticles}
      />
    </>
  );
}
