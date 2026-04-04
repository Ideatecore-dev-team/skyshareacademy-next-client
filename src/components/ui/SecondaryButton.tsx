"use client";
import React from "react";
import Link from "next/link";

interface SecondaryButtonProps {
  children?: React.ReactNode;
  to: string;
  caption?: string;
}

function SecondaryButton({ children, to, caption }: SecondaryButtonProps) {
  const handleClick = function () {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  };
  return (
    <Link
      href={to}
      className="py-1 px-2 flex font-normal justify-center items-center sec-btn gap-2"
      onClick={handleClick}
    >
      {caption && <p className="btn-txt lg:text-base xs:text-sm text-center">{caption}</p>}
      {children}
    </Link>
  );
}

export default SecondaryButton;
