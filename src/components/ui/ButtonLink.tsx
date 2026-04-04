"use client";
import React from "react";
import Link from "next/link";

interface ButtonLinkProps {
  children?: React.ReactNode;
  to: string;
  caption?: string;
  backgroundColor?: string;
  textColor?: string;
  className?: string; // Menambahkan className sebagai prop opsional
}

function ButtonLink({ children, to, caption, backgroundColor, textColor, className = "" }: ButtonLinkProps) {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <Link
      href={to || "#"}
      className={`rounded-lg shadow-[0px_0px_3px_0px_rgba(0,0,0,0.25)] flex p-3 justify-center items-center gap-2 ${backgroundColor} ${textColor} ${className} font-bold`}
      onClick={scrollToTop}
    >
      {caption && <p>{caption}</p>}
      {children}
    </Link>
  );
}

export default ButtonLink;
