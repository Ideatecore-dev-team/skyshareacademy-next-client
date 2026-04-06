"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface ButtonLinkProps {
  children?: React.ReactNode;
  to: string;
  caption?: string;
  backgroundColor?: string;
  textColor?: string;
  className?: string;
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
      className={`rounded-xl btn-3d inline-flex p-4 px-10 justify-center items-center gap-2 ${backgroundColor} ${textColor} ${className} font-bold transition-all duration-300 w-auto`}
      onClick={scrollToTop}
    >
      {caption && <p>{caption}</p>}
      {children}
    </Link>
  );
}

export default ButtonLink;
