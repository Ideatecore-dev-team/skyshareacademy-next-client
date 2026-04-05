import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

/**
 * Standardized Container for the Skyshare Academy project.
 * - Mobile: px-6 (24px)
 * - Desktop (lg): px-10 (40px)
 * - Max Width: 1152px (max-w-nav)
 */
export default function Container({ children, className = "", id }: ContainerProps) {
  return (
    <div 
      id={id}
      className={`max-w-nav mx-auto px-6 lg:px-10 w-full ${className}`}
    >
      {children}
    </div>
  );
}
