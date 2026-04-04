"use client";
import React, { useState } from "react";
import Image from "next/image";
function SearchbarArticle({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#001125] shadow-[0px_0px_3px_0px_rgba(0,0,0,0.25)] pl-[20px] w-full flex justify-between bg-white rounded-lg"
    >
      <input
        type="text"
        name="article"
        id="article-search"
        autoFocus={true}
        placeholder="Masukkan judul artikel"
        className="w-full outline-none"
        value={searchTerm}
        onChange={handleChange}
      />
      <button
        type="submit"
        className="xs:w-[41px] xs:h-[40px] bg-primary-1 hover:bg-primary-2 flex justify-center items-center gap-2 rounded-lg p-3 lg:px-5 lg:py-4"
      >
        <p className="text-base text-white font-bold hidden lg:block">Search</p>
        <Image className="w-5" src="/images/mascot-icons/search.png" alt="Search" width={20} height={20} />
      </button>
    </form>
  );
}

export default SearchbarArticle;
