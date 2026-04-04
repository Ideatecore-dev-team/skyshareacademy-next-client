"use client";
import React from "react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import skyshareApi from "@/lib/skyshareApi";

import HomeArticle from "@/components/sections/home/HomeArticle";


interface Article {
  title?: string;
  category_color?: string;
  category_name?: string;
  image_heading?: string;
  admin_name?: string;
  content?: string;
}

function ArticlePageOpenned({ article = {} }: { article: Article }) {
  // We can still use a loading state if we want, but since it's SSR'd,
  // article should already be populated.
  if (!article || Object.keys(article).length === 0) {
    return <div className="p-10 text-center">Memuat artikel...</div>;
  }

  return (
    <>
      <div className="hero flex background flex-col items-center self-stretch">
        <div className="content h-full lg:mt-10">
          <div>
          <h1 className="headline-1 lg:text-[28px] xs:text-[24px] text-center content-center">
            {article.title}
          </h1>

          </div>
          <div className="pt-4 lg:hidden block">
            <h4
              style={{ backgroundColor: `${article.category_color}` }}
              className={`text-white flex justify-center items-center font-bold px-2 py-1 w-[50%] rounded-full mx-auto`}
            >
              {article.category_name}
            </h4>
          </div>
          <div>
            {article.image_heading && (
              <Image
                src={article.image_heading}
                className="mt-4 mx-auto lg:w-[1152px] lg:max-h-[648px]"
                alt={article.title || "Article Image"}
                width={1152}
                height={648}
                style={{ height: "auto" }}
              />
            )}
            <div className="flex w-full mt-10 justify-between">
              <div className="penulis lg:w-[200px]">
                <p className="paragraph">Author:</p>
                <h4 className="headline-4">{article.admin_name}</h4>
              </div>
              <div
                className="hidden lg:block prose lg:prose-lg mx-auto text-justify lg:w-[700px]"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
              <div className="kategori lg:block lg:w-[200px] hidden ">
                <p className="paragraph pl-10 text-right pr-2">Category:</p>
                <h4
                  style={{ backgroundColor: `${article.category_color}` }}
                  className={`text-white flex justify-center items-center font-bold px-2 py-1 w-auto lg:w-max-full rounded-full`}
                >
                  {article.category_name}
                </h4>
              </div>
            </div>
          </div>
          <div
            className="block lg:hidden prose lg:prose-lg mx-auto text-justify lg:w-[600px] xs:pt-4"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
          {/* <div className="w-full flex justify-center mt-10">
            <a
              className="px-5 py-4 items-center gap-2 bg-primary-1 flex hover:bg-primary-2 rounded-lg"
              href={`https://${article.link}`}
              target="_blank" // Tambahkan target="_blank" untuk membuka di tab baru
              rel="noopener noreferrer" // Penting untuk keamanan
            >
              <p className="text-white font-semibold">Learn more</p>
              <img className="w-6 -rotate-90" src={ArrowLeft} alt="" />
            </a>
          </div> */}
        </div>
      </div>
      <HomeArticle />

    </>
  );
}

export default ArticlePageOpenned;