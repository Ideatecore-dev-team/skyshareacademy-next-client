import React from "react";
import ArticleHeroOpenned from "@/components/sections/article/ArticleHeroOpenned";
import ArticlePageOpenned from "@/components/sections/article/ArticlePageOpenned";
import skyshareApi from "@/lib/skyshareApi";

import HomeArticle from "@/components/sections/home/HomeArticle";

async function getArticle(id) {
  try {
    const response = await skyshareApi.get(`/article/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching article on server:", error);
    return null;
  }
}

async function getLatestArticles() {
  try {
    const response = await skyshareApi.get("/article");
    return response.data.data || [];
  } catch (error) {
    console.error("Error fetching latest articles on server:", error);
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const article = await getArticle(id);
  
  if (article) {
    return {
      title: `${article.title} - Skyshare Academy`,
      description: article.content ? article.content.replace(/<[^>]*>/g, "").substring(0, 160) : "Baca artikel selengkapnya di Skyshare Academy.",
      openGraph: {
        title: article.title,
        description: article.content ? article.content.replace(/<[^>]*>/g, "").substring(0, 160) : "",
        images: [article.image_heading],
        type: 'article',
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
        images: [article.image_heading]
      }
    };
  }
  return {
    title: "Artikel - Skyshare Academy",
  };
}

export default async function ArticleOpennedPage({ params }) {
  const { id } = await params;
  const [article, latestArticles] = await Promise.all([
    getArticle(id),
    getLatestArticles()
  ]);

  return (
    <>
      <ArticleHeroOpenned article={article} />
      <ArticlePageOpenned article={article} latestArticles={latestArticles} />
      <HomeArticle initialArticles={latestArticles} />
    </>
  );
}
