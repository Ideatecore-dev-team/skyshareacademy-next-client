"use client";
import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation, Variant } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  staggerChildren?: number;
  className?: string;
}

export const Reveal = ({
  children,
  width = "fit-content",
  delay = 0.2,
  y = 40,
  x = 0,
  duration = 0.6,
  staggerChildren = 0,
  className = "",
}: RevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  const variants = {
    hidden: { opacity: 0, y, x },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
          staggerChildren: staggerChildren || undefined,
        },
    },
  };

  return (
    <div ref={ref} style={{ width, position: "relative", overflow: "hidden" }} className={className}>
      <motion.div
        variants={variants}
        initial="hidden"
        animate={mainControls}
      >
        {children}
      </motion.div>
    </div>
  );
};

// Staggered Child Component
export const RevealItem = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
};
