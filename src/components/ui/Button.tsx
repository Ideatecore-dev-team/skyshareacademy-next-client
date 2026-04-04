"use client";
import React from "react";

interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

function Button({ children, onClick, className = "" }: ButtonProps) {
  return (
    <button
      className={`text-white lg:text-base xs:text-sm lg:py-4 lg:px-6 xs:px-3 xs:py-3 font-bold flex items-center button ${className}`}
      onClick={onClick}
    >
      <span className="mr-2">{children}</span>
    </button>
  );
}

export default Button;
