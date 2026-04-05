"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";
import { BsBuildingFill } from "react-icons/bs";
import { IoMdSchool } from "react-icons/io";
import Container from "@/components/ui/Container";

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(
          Math.round(latest)
        );
      }
    });
  }, [springValue]);

  return <span ref={ref} />;
}

export default function OurImpact() {
  const stats = [
    {
      label: "Provinsi",
      value: 21,
      icon: <FaMapMarkerAlt className="size-6 text-neutral-white" />,
      color: "bg-primary-1",
    },
    {
      label: "Kabupaten/Kota",
      value: 55,
      icon: <BsBuildingFill className="size-6 text-neutral-white" />,
      color: "bg-primary-1",
    },
    {
      label: "Sekolah",
      value: 3,
      icon: <IoMdSchool className="size-6 text-neutral-white" />,
      color: "bg-primary-1",
    },
  ];

  return (
    <section className="bg-neutral-white py-16 lg:py-24 border-t border-neutral-5">
      <Container className="flex flex-col gap-12">
        {/* Header content */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-bold text-3xl lg:text-4xl text-neutral-1">
              Jangkauan Kami
            </h2>
            <p className="text-neutral-3 text-lg mt-4">
              <strong>Sejak 2006</strong>, Skyshare Academy telah berkontribusi dan memperluas dampak positifnya di seluruh pelosok Indonesia.
            </p>
          </div>
          
          <div className="hidden lg:flex items-center gap-4 bg-background p-4 rounded-2xl border border-neutral-5">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="relative size-16"
            >
              <Image
                src="/images/mascot-icons/pose=5.webp"
                alt="Mascot"
                fill
                className="object-contain"
              />
            </motion.div>
            <p className="text-xs text-neutral-2 max-w-[140px] leading-relaxed">
              Berkontribusi pada bangsa Indonesia melalui program mentoring berkualitas.
            </p>
          </div>
        </div>

        {/* Map and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Map Container */}
          <div className="lg:col-span-8 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-auto p-4 bg-primary-4/30 rounded-[2rem] border border-primary-4 shadow-inner"
            >
              <Image
                src="/images/idmap.svg"
                alt="Indonesia Map"
                width={800}
                height={400}
                className="w-full h-auto drop-shadow-2xl"
                priority
              />
            </motion.div>
          </div>

          {/* Stats Container */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-5 p-6 bg-neutral-white border border-neutral-1 rounded-2xl shadow-[4px_4px_0px_0px_#001125] lg:hover:translate-x-2 transition-transform duration-300"
              >
                <div className={`${stat.color} p-4 rounded-xl border border-neutral-1 shadow-[2px_2px_0px_0px_#001125]`}>
                  {stat.icon}
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-black text-neutral-1">
                    <Counter value={stat.value} />
                  </div>
                  <p className="text-neutral-3 font-medium text-sm lg:text-base">
                    {stat.label} di seluruh Indonesia
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}