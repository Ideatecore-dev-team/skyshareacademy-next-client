import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

/**
 * Standardized Container for the Skyshare Academy project.
 * - Mobile: px-4 (16px) 
 * - Desktop: md:px-6 (24px)
 * - Max Width: 1224px (max-w-container)
 */
export default function Container({ children, className = "", id }: ContainerProps) {
  return (
    <div 
      id={id}
      className={`max-w-container mx-auto px-4 md:px-6 w-full ${className}`}
    >
      {children}
    </div>
  );
}
