"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";

export default function ParentsAbout() {
  return (
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 bg-secondary-4/60 text-secondary-1 text-xs font-bold px-4 py-2 rounded-full mb-6">
            SUPPORT SYSTEM
          </div>
          
          <h2 className="text-neutral-1 font-bold text-3xl md:text-5xl mb-8">
            Apa itu <span className="text-secondary-1">Parents Academy?</span>
          </h2>
          
          <div className="bg-neutral-white border border-neutral-5 rounded-[2.5rem] p-8 md:p-12 shadow-xl relative group">
            <div className="absolute -top-10 -right-10 opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <Image src="/images/mascot-icons/pose=2.webp" alt="" width={200} height={200} className="w-32 md:w-48" />
            </div>
            
            <p className="text-neutral-2 text-lg md:text-xl leading-relaxed relative z-10">
              Parents Academy adalah program khusus bagi orang tua member Talents Academy yang bertindak sebagai <strong>support system</strong> utama. Program ini memastikan adanya keselarasan visi dan misi antara orang tua dan lembaga dalam pembentukan karakter serta pengembangan potensi putra-putri tercinta.
            </p>
          </div>

          {/* Decorative element */}
          <div className="mt-12 flex justify-center gap-4 opacity-30">
            <div className="w-12 h-1.5 rounded-full bg-secondary-1" />
            <div className="w-4 h-1.5 rounded-full bg-secondary-4" />
            <div className="w-4 h-1.5 rounded-full bg-secondary-4" />
          </div>
        </div>
      </Container>
    </section>
  );
}
