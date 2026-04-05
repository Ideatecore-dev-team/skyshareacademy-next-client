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
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <Link
        href={to || "#"}
        className={`rounded-2xl shadow-sm hover:shadow-lg flex p-4 px-8 justify-center items-center gap-2 ${backgroundColor} ${textColor} ${className} font-bold transition-shadow duration-300`}
        onClick={scrollToTop}
      >
        {caption && <p>{caption}</p>}
        {children}
      </Link>
    </motion.div>
  );
}

export default ButtonLink;
