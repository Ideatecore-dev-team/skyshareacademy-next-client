"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Container from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

export default function Hero() {
  const router = useRouter();
  
  return (
    <section className="bg-hero-bg bg-cover bg-center min-h-screen flex items-center pt-16 lg:pt-20 relative overflow-hidden">
      <Container className="py-20 lg:py-32">
        <Reveal width="100%" staggerChildren={0.2} delay={0.1} y={20}>
          <div className="max-w-3xl w-full overflow-hidden">

            {/* Badge */}
            <RevealItem>
              <div className="inline-flex items-center gap-2 bg-primary-1/20 border border-primary-1/40 text-primary-3 text-xs font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary-1 animate-pulse" />
                Lembaga Mentoring Terpercaya sejak 2006
              </div>
            </RevealItem>

            {/* H1 */}
            <RevealItem>
              <h1 className="text-neutral-white font-bold text-2xl sm:text-3xl md:text-5xl lg:text-[3.5rem] leading-tight mb-6">
                Berkembang Seorang Diri Itu{" "}
                <span className="text-primary-1 block sm:inline">Melelahkan,</span>{" "}
                <br className="hidden md:block" />
                Mari Berkembang{" "}
                <span className="text-primary-2">Bersama.</span>
              </h1>
            </RevealItem>

            {/* Subheadline */}
            <RevealItem>
              <p className="text-neutral-white/85 text-base md:text-lg lg:text-xl font-normal leading-relaxed mb-10 max-w-xl">
                Program mentoring eksklusif untuk remaja dan orang tua demi masa depan yang lebih terarah, bermakna, dan berdaya saing.
              </p>
            </RevealItem>

            {/* Impact Stats */}
            <RevealItem>
              <div className="flex flex-wrap gap-6 mb-10">
                {[
                  { num: "21+", label: "Provinsi" },
                  { num: "55+", label: "Kab/Kota" },
                  { num: "18thn+", label: "Pengalaman" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-primary-1 font-bold text-2xl leading-none">{stat.num}</p>
                    <p className="text-neutral-white/70 text-xs mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </RevealItem>

            {/* CTAs */}
            <RevealItem>
              <div className="flex flex-wrap gap-4">
                <ButtonLink
                  to="/ourprogram/talent"
                  caption="Pilih Program"
                  backgroundColor="bg-primary-1"
                  textColor="text-neutral-white"
                >
                  <svg className="size-5 inline ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </ButtonLink>
                
                <ButtonLink
                  to="/contactus"
                  caption="Konsultasi Gratis"
                  backgroundColor="bg-neutral-white"
                  textColor="text-neutral-1"
                  className="btn-3d active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
                />
              </div>
            </RevealItem>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
