import React from "react";
import ArticlePageClient from "./ArticlePageClient";
import skyshareApi from "@/lib/skyshareApi";

// Server-side fetching
async function getArticles() {
  try {
    const response = await skyshareApi.get("/article");
    return response.data.data || [];
  } catch (error) {
    console.error("Error fetching articles on server:", error);
    return [];
  }
}

export const metadata = {
  title: "Artikel - Skyshare Academy",
  description: "Dapatkan artikel terbaru seputar pengembangan diri, karakter, dan minat bakat di Skyshare Academy.",
};

export default async function Article() {
  const articlesData = await getArticles();

  return (
    <div className="article-section">
      <ArticlePageClient initialArticles={articlesData} />
    </div>
  );
}
