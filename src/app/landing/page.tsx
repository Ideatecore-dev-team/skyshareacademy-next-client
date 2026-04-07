"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// ─── Icon Components ────────────────────────────────────────────────────────

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9 12l2 2 4-4"/>
  </svg>
);

const TrendingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5 inline ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.09 6.09l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);

// ─── Data ────────────────────────────────────────────────────────────────────

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Program", href: "#program" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Testimoni", href: "#testimoni" },
];

const programs = [
  {
    id: "talents",
    title: "Talents Academy",
    tagline: "Untuk Remaja & Pelajar",
    description:
      "Temukan bakat tersembunyimu, asah karakter sejati, dan wujudkan potensi terbaik bersama mentor berpengalaman. Program intensif 6 bulan penuh transformasi.",
    highlight: "Attitude · Knowledge · Spiritual",
    bgClass: "bg-talent-bg",
    accentColor: "bg-primary-1",
    textAccent: "text-primary-1",
    borderAccent: "border-primary-1",
    features: ["Mentoring 1-on-1", "Group Activities", "Character Building", "Portfolio Building"],
  },
  {
    id: "mentor",
    title: "Mentor Academy",
    tagline: "Untuk Agen Perubahan",
    description:
      "Jadilah mentor garuda yang menginspirasi generasi berikutnya. Program kepemimpinan intensif berbasis nilai Islami untuk membangun pembimbing teladan.",
    highlight: "Syakhsiyah Islamiyah · Daiyah",
    bgClass: "bg-mentor-bg",
    accentColor: "bg-secondary-1",
    textAccent: "text-secondary-1",
    borderAccent: "border-secondary-1",
    features: ["Leadership Training", "Mentoring Skills", "Islamic Values", "Community Building"],
  },
  {
    id: "parents",
    title: "Parents Academy",
    tagline: "Untuk Orang Tua",
    description:
      "Perkuat koneksi emosional dengan buah hati. Program eksklusif untuk orang tua agar bisa menjadi pendamping terbaik dalam tumbuh kembang anak.",
    highlight: "Connect · Guide · Inspire",
    bgClass: "bg-parent-bg",
    accentColor: "bg-primary-1",
    textAccent: "text-primary-1",
    borderAccent: "border-primary-1",
    features: ["Parenting Workshop", "Family Bonding", "Communication Skills", "Child Psychology"],
  },
];

const benefits = [
  {
    icon: <StarIcon />,
    title: "Mentor Berpengalaman",
    desc: "Dipandu oleh mentor terlatih dengan rekam jejak nyata dalam pengembangan diri remaja dan kepemimpinan.",
  },
  {
    icon: <UsersIcon />,
    title: "Komunitas Positif",
    desc: "Bergabung dengan ribuan alumni sefrekuensi dari seluruh Indonesia yang saling menginspirasi dan mendukung.",
  },
  {
    icon: <ShieldIcon />,
    title: "Kurikulum Teruji",
    desc: "Terinspirasi dari Harvard Mentoring Project (1997), diadaptasi untuk konteks budaya dan nilai Indonesia.",
  },
  {
    icon: <TrendingIcon />,
    title: "Hasil Terukur",
    desc: "Program terstruktur dengan indikator pertumbuhan yang jelas — bukan sekadar workshop biasa.",
  },
];

const testimonials = [
  {
    name: "Nailah Farah Fadhilah",
    role: "Member Group New Orbit · Talents Academy",
    avatar: "/images/mascot-icons/Char-1.webp",
    quote:
      "Aku sangat senang, seru banget bisa kenal sama kakak-kakak di Skyshare Academy dan dapet mentor yang alhamdulillah cocok dan bisa main bareng teman-teman sefrekuensi, nambah ilmu, dan buat aku tetap menjaga apa yang harus dijaga.",
    rating: 5,
  },
  {
    name: "Bunda Annisa Rahmawati",
    role: "Orang Tua Ananda Mecca · Parents Academy",
    avatar: "/images/mascot-icons/Char-2.webp",
    quote:
      "Percaya banget sama Skyshare Academy. Anak saya berubah jauh — lebih mandiri, lebih hormat, dan punya tujuan yang jelas. Investasi terbaik yang pernah kami buat untuk keluarga.",
    rating: 5,
  },
  {
    name: "Muhammad Naufal Laksita",
    role: "Member Group Legacy · Talents Academy",
    avatar: "/images/mascot-icons/Char-2.webp",
    quote:
      "Setelah ikut Skyshare Academy, saya merasa punya teman yang satu frekuensi. Mereka bukan cuma partner berbagi cerita tapi juga penjaga keimanan dan kesadaran saya sebagai manusia.",
    rating: 5,
  },
];

const quickLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Talents Academy", href: "#program" },
  { label: "Mentor Academy", href: "#program" },
  { label: "Parents Academy", href: "#program" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Artikel", href: "/article" },
];

// ─── Sub-Components ───────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="beranda"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-neutral-white shadow-lg" : "bg-neutral-white/95 backdrop-blur-md shadow-sm"
      }`}
    >
      <nav className="max-w-nav mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-primary-1 flex items-center justify-center">
            <span className="text-neutral-white font-bold text-lg">S</span>
          </div>
          <div className="hidden sm:block">
            <p className="font-bold text-neutral-1 text-sm leading-none">Skyshare</p>
            <p className="text-primary-1 text-xs font-semibold">Academy Indonesia</p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-neutral-2 hover:text-neutral-1 font-medium text-sm transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-1 group-hover:w-full transition-all duration-300 rounded-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="#program"
            className="hidden sm:inline-flex items-center gap-2 bg-primary-1 hover:bg-primary-2 text-neutral-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
          >
            Daftar Sekarang
          </a>
          <button
            id="mobile-menu-button"
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg text-neutral-2 hover:text-neutral-1 hover:bg-background transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 origin-top overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-neutral-white border-t border-neutral-5`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-neutral-2 hover:text-neutral-1 font-medium text-sm py-2 border-b border-neutral-5 last:border-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#program"
            onClick={() => setOpen(false)}
            className="inline-flex justify-center bg-primary-1 hover:bg-primary-2 text-neutral-white font-semibold text-sm px-5 py-3 rounded-full transition-all duration-300 mt-2"
          >
            Daftar Sekarang
          </a>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="bg-hero-bg bg-cover bg-center min-h-screen flex items-center pt-20">
      <div className="max-w-nav mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-1/20 border border-primary-1/40 text-primary-3 text-xs font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary-1 animate-pulse" />
            Lembaga Mentoring Terpercaya sejak 2006
          </div>

          {/* Headline */}
          <h1 className="text-neutral-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Berkembang Seorang Diri Itu{" "}
            <span className="text-primary-1 relative">
              Melelahkan,
            </span>{" "}
            <br className="hidden md:block" />
            Mari Berkembang{" "}
            <span className="text-primary-2">Bersama.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-neutral-white/85 text-lg md:text-xl font-normal leading-relaxed mb-10 max-w-xl">
            Program mentoring eksklusif untuk remaja dan orang tua demi masa depan yang lebih terarah, bermakna, dan berdaya saing.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-6 mb-10">
            {[
              { num: "21+", label: "Provinsi" },
              { num: "55+", label: "Kab/Kota" },
              { num: "18thn+", label: "Pengalaman" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-primary-1 font-bold text-2xl leading-none">{stat.num}</p>
                <p className="text-neutral-white/70 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#program"
              className="inline-flex items-center justify-center bg-primary-1 hover:bg-primary-2 text-neutral-white font-bold text-base px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            >
              Pilih Program
              <ArrowRightIcon />
            </a>
            <a
              href="#tentang"
              className="inline-flex items-center justify-center border-2 border-neutral-white/70 hover:border-neutral-white text-neutral-white font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:bg-neutral-white/10 active:scale-95"
            >
              Konsultasi Gratis
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none">
          <path d="M0,60 C360,0 1080,60 1440,20 L1440,60 Z" fill="#EFEFEF" />
        </svg>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="tentang" className="bg-background py-20 lg:py-32">
      <div className="max-w-nav mx-auto px-6 lg:px-8">
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-1 w-8 rounded-full bg-primary-1" />
          <span className="text-primary-1 font-semibold text-sm uppercase tracking-widest">Mengapa Skyshare?</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Column */}
          <div>
            <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[40px] leading-tight mb-6">
              Gen-Z Butuh Lebih dari Sekadar{" "}
              <span className="text-primary-1">Pendidikan Formal</span>
            </h2>
            <p className="text-neutral-3 text-base md:text-lg leading-relaxed mb-6">
              Di era penuh distraksi ini, remaja menghadapi tekanan yang belum pernah ada sebelumnya. Sosial media, ekspektasi keluarga, dan ketidakpastian masa depan berpadu menjadi beban yang berat jika dipikul sendiri.
            </p>
            <p className="text-neutral-3 text-base leading-relaxed mb-8">
              Skyshare Academy hadir sebagai ruang aman — tempat bertumbuh bersama mentor yang tidak hanya mengajar, tapi benar-benar <em>hadir</em> dan <em>peduli</em>.
            </p>

            {/* Problem Points */}
            <div className="flex flex-col gap-4">
              {[
                "Tidak tahu arah tujuan hidup & passion sejati",
                "Kesulitan komunikasi antara remaja dan orang tua",
                "Terpapar konten negatif tanpa filter nilai yang kuat",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-primary-1 flex items-center justify-center">
                    <svg className="size-3 text-neutral-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="text-neutral-2 text-sm leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div className="relative">
            {/* Main card */}
            <div className="relative bg-neutral-white rounded-3xl overflow-hidden shadow-xl">
              <div className="h-64 md:h-80 bg-orange-bg bg-cover bg-center" />
              <div className="p-6">
                <h3 className="text-neutral-1 font-bold text-lg mb-2">Apa itu Skyshare Academy?</h3>
                <p className="text-neutral-3 text-sm leading-relaxed">
                  Lembaga pengembangan potensi diri dan karakter remaja yang terinspirasi dari Harvard Mentoring Project, hadir di Indonesia sejak 2006.
                </p>
              </div>
            </div>

            {/* Floating badge — "Harvard Inspired" */}
            <div className="absolute -top-4 -right-4 bg-secondary-1 text-neutral-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg rotate-3">
              Harvard Inspired
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-neutral-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-neutral-5">
              <div className="w-12 h-12 rounded-xl bg-primary-4 flex items-center justify-center">
                <UsersIcon />
              </div>
              <div>
                <p className="text-neutral-1 font-bold text-xl leading-none">3000+</p>
                <p className="text-neutral-3 text-xs mt-1">Alumni Aktif</p>
              </div>
            </div>

            {/* Decorative dots */}
            <div className="absolute top-1/2 -right-8 grid grid-cols-3 gap-2 hidden lg:grid">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-primary-3/50" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProgramCard({ program }: { program: (typeof programs)[0] }) {
  return (
    <div className="group relative bg-neutral-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col">
      {/* Card Header — Background Image */}
      <div className={`${program.bgClass} bg-cover bg-center h-52 relative flex flex-col justify-end p-6`}>
        {/* Tag */}
        <span className={`absolute top-4 right-4 ${program.accentColor} text-neutral-white text-xs font-semibold px-3 py-1.5 rounded-full shadow`}>
          {program.tagline}
        </span>
        <h3 className="text-neutral-white font-bold text-2xl drop-shadow-md">{program.title}</h3>
        <p className={`${program.textAccent} text-xs font-semibold mt-1 drop-shadow`}>{program.highlight}</p>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-neutral-3 text-sm leading-relaxed mb-5">{program.description}</p>

        {/* Features */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {program.features.map((feature) => (
            <div key={feature} className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${program.accentColor} flex-shrink-0`} />
              <span className="text-neutral-2 text-xs">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-auto">
          <a
            href="/ourprogram"
            className={`group/btn w-full flex items-center justify-center gap-2 border-2 ${program.borderAccent} ${program.textAccent} hover:${program.accentColor} hover:text-neutral-white font-semibold text-sm px-6 py-3 rounded-2xl transition-all duration-300`}
          >
            Pelajari Lebih Lanjut
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </div>
  );
}

function ProgramSection() {
  return (
    <section id="program" className="py-20 lg:py-32 bg-neutral-white">
      <div className="max-w-nav mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-4/50 text-primary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <StarIcon />
            <span>Program Unggulan</span>
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Pilih Jalur{" "}
            <span className="text-primary-1">Pertumbuhanmu</span>
          </h2>
          <p className="text-neutral-3 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Setiap individu punya jalur uniknya sendiri. Temukan program yang paling resonan dengan kebutuhanmu.
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-neutral-3 text-sm mb-4">Butuh bantuan memilih program yang tepat?</p>
          <a
            href="#footer"
            className="inline-flex items-center gap-2 bg-neutral-1 hover:bg-neutral-2 text-neutral-white font-semibold text-sm px-8 py-4 rounded-full transition-all duration-300 shadow hover:shadow-lg"
          >
            Konsultasi Gratis dengan Tim Kami
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

function BenefitSection() {
  return (
    <section className="bg-blue-bg bg-cover bg-center py-20 lg:py-32 relative">
      {/* Overlay */}
      <div className="absolute inset-0 bg-neutral-1/80" />

      <div className="relative z-10 max-w-nav mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 border border-secondary-1/50 text-secondary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <ShieldIcon />
            Mengapa Kami Berbeda
          </div>
          <h2 className="text-neutral-white font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Nilai-Nilai yang Kami Jaga
          </h2>
          <p className="text-neutral-5 text-base md:text-lg max-w-xl mx-auto">
            Bukan sekadar program, tapi ekosistem pertumbuhan yang holistik dan terukur.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="group bg-neutral-white/10 backdrop-blur-sm border border-neutral-white/20 hover:bg-neutral-white/20 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-secondary-1/20 border border-secondary-1/30 flex items-center justify-center text-secondary-1 mb-4 group-hover:bg-secondary-1 group-hover:text-neutral-white transition-all duration-300">
                {b.icon}
              </div>
              <h3 className="text-neutral-white font-bold text-lg mb-3">{b.title}</h3>
              <p className="text-neutral-4 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { num: "21", label: "Provinsi di Indonesia" },
            { num: "55+", label: "Kabupaten/Kota" },
            { num: "3000+", label: "Alumni Aktif" },
            { num: "18thn", label: "Pengalaman" },
          ].map((stat) => (
            <div key={stat.label} className="text-center border-r border-neutral-white/10 last:border-0 px-4">
              <p className="text-primary-1 font-bold text-4xl md:text-5xl leading-none">{stat.num}</p>
              <p className="text-neutral-4 text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="size-4 text-primary-1" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function TestimoniSection() {
  return (
    <section id="testimoni" className="bg-orange-bg bg-cover bg-center py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-neutral-white/90" />
      <div className="relative z-10 max-w-nav mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-4/60 text-primary-1 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <StarIcon />
            <span>Apa Kata Mereka?</span>
          </div>
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            Suara dari Komunitas Kami
          </h2>
          <p className="text-neutral-3 text-base md:text-lg max-w-xl mx-auto">
            Lebih dari 3000 alumni dan keluarga telah merasakan perbedaannya.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-neutral-white border border-neutral-5 rounded-3xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Rating */}
              <StarRating count={t.rating} />

              {/* Quote */}
              <blockquote className="text-neutral-2 text-sm leading-relaxed italic flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Divider */}
              <div className="border-t border-neutral-5" />

              {/* Profile */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-4 overflow-hidden flex-shrink-0 border-2 border-primary-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-neutral-1 font-bold text-sm">{t.name}</p>
                  <p className="text-neutral-3 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof */}
        <div className="text-center mt-12">
          <p className="text-neutral-3 text-sm">
            Bergabunglah bersama{" "}
            <span className="text-neutral-1 font-semibold">3000+ alumni</span>{" "}
            yang telah merasakan manfaatnya.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="footer" className="bg-neutral-1">
      {/* Top CTA Banner */}
      <div className="bg-primary-1 py-10">
        <div className="max-w-nav mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-neutral-white font-bold text-xl md:text-2xl">
              Siap Memulai Perjalananmu?
            </h3>
            <p className="text-neutral-white/80 text-sm mt-1">
              Daftar sekarang dan dapatkan konsultasi gratis bersama tim kami.
            </p>
          </div>
          <a
            href="#program"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-neutral-white hover:bg-neutral-5 text-primary-1 font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-300 shadow hover:shadow-lg"
          >
            Daftar Program
            <ArrowRightIcon />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-nav mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Col 1 — Brand & Contact */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary-1 flex items-center justify-center">
                <span className="text-neutral-white font-bold text-lg">S</span>
              </div>
              <div>
                <p className="font-bold text-neutral-white text-sm leading-none">Skyshare</p>
                <p className="text-primary-1 text-xs font-semibold">Academy Indonesia</p>
              </div>
            </div>
            <p className="text-neutral-4 text-sm leading-relaxed mb-6">
              Lembaga pengembangan potensi diri, karakter, dan mentoring untuk remaja dan pemuda Indonesia sejak 2006.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-neutral-4 hover:text-neutral-white transition-colors group">
                <div className="text-primary-1 flex-shrink-0"><PhoneIcon /></div>
                <span className="text-sm">+62 812-XXXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-4 hover:text-neutral-white transition-colors group">
                <div className="text-primary-1 flex-shrink-0"><MailIcon /></div>
                <span className="text-sm">hello@skyshareacademy.id</span>
              </div>
              <div className="flex items-start gap-3 text-neutral-4 hover:text-neutral-white transition-colors group">
                <div className="text-primary-1 flex-shrink-0 mt-0.5"><MapPinIcon /></div>
                <span className="text-sm">Tangerang Selatan, Banten, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="text-neutral-white font-bold text-base mb-5 relative">
              Tautan Cepat
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primary-1 rounded-full" />
            </h4>
            <ul className="flex flex-col gap-3 mt-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-neutral-4 hover:text-neutral-white text-sm transition-colors group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-1/50 group-hover:bg-primary-1 transition-colors flex-shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Social Media */}
          <div>
            <h4 className="text-neutral-white font-bold text-base mb-5 relative">
              Ikuti Kami
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primary-1 rounded-full" />
            </h4>
            <p className="text-neutral-4 text-sm leading-relaxed mb-6 mt-2">
              Dapatkan inspirasi harian, tips mentoring, dan update program terbaru di semua platform kami.
            </p>
            <div className="flex items-center gap-3">
              {[
                { id: "instagram", icon: <InstagramIcon />, label: "Instagram" },
                { id: "youtube", icon: <YoutubeIcon />, label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.id}
                  id={`social-${social.id}`}
                  href="#"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-neutral-2/50 hover:bg-primary-1 border border-neutral-3/30 hover:border-primary-1 flex items-center justify-center text-neutral-4 hover:text-neutral-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-neutral-5 text-xs font-semibold uppercase tracking-wider mb-3">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  id="newsletter-email"
                  placeholder="Email kamu..."
                  className="flex-1 bg-neutral-2/50 border border-neutral-3/30 text-neutral-white placeholder:text-neutral-4 text-sm px-4 py-2.5 rounded-xl outline-none focus:border-primary-1 transition-colors"
                />
                <button
                  id="newsletter-submit"
                  type="button"
                  aria-label="Subscribe newsletter"
                  className="bg-primary-1 hover:bg-primary-2 text-neutral-white px-4 py-2.5 rounded-xl transition-colors font-semibold text-sm"
                >
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-3/20">
        <div className="max-w-nav mx-auto px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-neutral-4 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Skyshare Academy Indonesia. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Kebijakan Privasi", "Syarat & Ketentuan"].map((item) => (
              <a key={item} href="#" className="text-neutral-4 hover:text-neutral-white text-xs transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProgramSection />
        <BenefitSection />
        <TestimoniSection />
      </main>
      <Footer />
    </>
  );
}
