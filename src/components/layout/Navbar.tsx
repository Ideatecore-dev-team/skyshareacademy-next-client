"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";

const programs = [
  { label: "Talents Academy", href: "/ourprogram/talent" },
  { label: "Mentor Academy", href: "/ourprogram/mentor" },
  { label: "Parents Academy", href: "/ourprogram/parents" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [programOpen, setProgramOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isOpen) setIsOpen(false);
      if (programOpen) setProgramOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname, isOpen, programOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-neutral-white shadow-lg" : "bg-neutral-white/95 backdrop-blur-md shadow-sm"
      }`}
    >
      <Container className="flex items-center justify-between h-16 lg:h-20">

        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <Image
            src="/images/logo placeholder.png"
            alt="Skyshare Academy"
            width={140}
            height={44}
            priority
            style={{ objectFit: "contain", height: "auto" }}
            className="w-[120px] lg:w-[140px]"
          />
        </Link>

        {/* ── Desktop Links ── */}
        <ul className="hidden lg:flex items-center gap-8">
          <li>
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${pathname === "/" ? "text-primary-1 font-semibold" : "text-neutral-2 hover:text-neutral-1"}`}
            >
              Beranda
            </Link>
          </li>

          {/* Program Dropdown */}
          <li className="relative group">
            <button
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${pathname.startsWith("/ourprogram") ? "text-primary-1 font-semibold" : "text-neutral-2 hover:text-neutral-1"}`}
            >
              Program
              <svg className="size-4 transition-transform duration-300 group-hover:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
              <div className="bg-neutral-white border border-neutral-5 rounded-2xl shadow-xl p-2 min-w-[200px]">
                {programs.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-neutral-2 hover:text-neutral-1 hover:bg-background text-sm transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-1 flex-shrink-0" />
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          </li>

          <li>
            <Link
              href="/aboutus"
              className={`text-sm font-medium transition-colors ${pathname === "/aboutus" ? "text-primary-1 font-semibold" : "text-neutral-2 hover:text-neutral-1"}`}
            >
              Tentang Kami
            </Link>
          </li>
          <li>
            <Link
              href="/article"
              className={`text-sm font-medium transition-colors ${pathname === "/article" ? "text-primary-1 font-semibold" : "text-neutral-2 hover:text-neutral-1"}`}
            >
              Artikel
            </Link>
          </li>
        </ul>

        {/* ── CTA + Hamburger ── */}
        <div className="flex items-center gap-3">
          <Link
            href="/contactus"
            className="hidden sm:inline-flex items-center gap-2 bg-primary-1 hover:bg-primary-2 text-neutral-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
          >
            Hubungi Kami
          </Link>
          <button
            id="mobile-menu-button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg text-neutral-2 hover:text-neutral-1 hover:bg-background transition-colors"
          >
            {isOpen ? (
              <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </Container>

      {/* ── Mobile Menu ── */}
      <div
        className={`lg:hidden transition-all duration-300 origin-top overflow-hidden ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } bg-neutral-white border-t border-neutral-5`}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          <Link href="/" className="text-neutral-2 hover:text-neutral-1 font-medium text-sm py-3 border-b border-neutral-5 transition-colors">
            Beranda
          </Link>

          {/* Mobile Program accordion */}
          <div className="border-b border-neutral-5">
            <button
              onClick={() => setProgramOpen(!programOpen)}
              className="w-full flex items-center justify-between text-neutral-2 hover:text-neutral-1 font-medium text-sm py-3 transition-colors"
            >
              Program
              <svg className={`size-4 transition-transform duration-300 ${programOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${programOpen ? "max-h-40" : "max-h-0"}`}>
              <div className="pb-2 pl-4 flex flex-col gap-1">
                {programs.map((p) => (
                  <Link key={p.href} href={p.href} className="text-neutral-3 hover:text-neutral-1 text-sm py-2 flex items-center gap-2 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-1 flex-shrink-0" />
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/aboutus" className="text-neutral-2 hover:text-neutral-1 font-medium text-sm py-3 border-b border-neutral-5 transition-colors">
            Tentang Kami
          </Link>
          <Link href="/article" className="text-neutral-2 hover:text-neutral-1 font-medium text-sm py-3 border-b border-neutral-5 transition-colors">
            Artikel
          </Link>
          <Link
            href="/contactus"
            className="mt-3 flex justify-center bg-primary-1 hover:bg-primary-2 text-neutral-white font-semibold text-sm px-5 py-3 rounded-full transition-all duration-300"
          >
            Hubungi Kami
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
