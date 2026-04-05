"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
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
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    setProgramOpen(false);
  }, [pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 pointer-events-none lg:pt-4"
    >
      <div
        className={`mx-auto transition-all duration-500 pointer-events-auto lg:w-[95%] lg:max-w-[1224px] lg:rounded-2xl border border-neutral-1 lg:border-b-4 lg:shadow-[4px_4px_0px_0px_rgba(0,17,37,1)] ${
          scrolled
            ? "bg-neutral-white/80 backdrop-blur-lg shadow-xl"
            : "bg-neutral-white/95 backdrop-blur-md shadow-sm"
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
              sizes="(max-width: 1024px) 120px, 140px"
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
                <div className="bg-neutral-white border border-neutral-1 rounded-2xl shadow-xl p-2 min-w-[200px] border-b-4">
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
              className="hidden sm:inline-flex items-center gap-2 bg-primary-1 text-neutral-white font-bold text-sm px-5 py-2.5 rounded-xl transition-all duration-300 btn-3d"
            >
              Hubungi Kami
            </Link>
            <button
              id="mobile-menu-button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className={`lg:hidden p-2 rounded-xl text-neutral-2 hover:text-neutral-1 bg-neutral-white border border-neutral-1 shadow-[3px_3px_0px_0px_#001125] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all z-[60] ${isOpen ? "translate-x-[1px] translate-y-[1px] shadow-none" : ""}`}
            >
              {isOpen ? (
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </Container>
      </div>

      {/* ── Mobile Menu Dropdown ── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-neutral-1/40 backdrop-blur-sm z-[55] lg:hidden pointer-events-auto"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 right-0 bg-neutral-white z-[56] lg:hidden pt-20 pb-10 px-6 shadow-2xl border-b-[3px] border-neutral-1 rounded-b-[2rem] pointer-events-auto"
            >
              <nav className="flex flex-col gap-2">
                <Link 
                  href="/" 
                  className={`flex items-center justify-between p-4 rounded-xl font-bold text-lg transition-all ${pathname === "/" ? "bg-primary-4 text-primary-1 border-2 border-primary-1" : "text-neutral-2 hover:bg-background"}`}
                >
                  Beranda
                  {pathname === "/" && <span className="w-2 h-2 rounded-full bg-primary-1" />}
                </Link>

                {/* Mobile Program Accordion */}
                <div className="flex flex-col">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setProgramOpen(!programOpen);
                    }}
                    className={`flex items-center justify-between p-4 rounded-xl font-bold text-lg transition-all ${pathname.startsWith("/ourprogram") ? "text-primary-1" : "text-neutral-2 hover:bg-background"}`}
                  >
                    Program
                    <svg className={`size-5 transition-transform duration-300 ${programOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  
                  <AnimatePresence>
                    {programOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-2 p-2 pl-6">
                          {programs.map((p) => (
                            <Link 
                              key={p.href} 
                              href={p.href} 
                              className={`p-3 rounded-xl text-base font-semibold flex items-center gap-3 transition-all ${pathname === p.href ? "text-primary-1 bg-primary-4/50" : "text-neutral-3 hover:text-neutral-1"}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${pathname === p.href ? "bg-primary-1 scale-125" : "bg-neutral-5"}`} />
                              {p.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link 
                  href="/aboutus" 
                  className={`flex items-center justify-between p-4 rounded-xl font-bold text-lg transition-all ${pathname === "/aboutus" ? "bg-primary-4 text-primary-1 border-2 border-primary-1" : "text-neutral-2 hover:bg-background"}`}
                >
                  Tentang Kami
                  {pathname === "/aboutus" && <span className="w-2 h-2 rounded-full bg-primary-1" />}
                </Link>
                
                <Link 
                  href="/article" 
                  className={`flex items-center justify-between p-4 rounded-xl font-bold text-lg transition-all ${pathname === "/article" ? "bg-primary-4 text-primary-1 border-2 border-primary-1" : "text-neutral-2 hover:bg-background"}`}
                >
                  Artikel
                  {pathname === "/article" && <span className="w-2 h-2 rounded-full bg-primary-1" />}
                </Link>

                <div className="mt-6 pt-6 border-t border-neutral-5">
                  <Link
                    href="/contactus"
                    className="w-full flex justify-center bg-primary-1 text-neutral-white font-bold text-lg px-8 py-4 rounded-xl shadow-[4px_4px_0px_0px_#001125] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                  >
                    Hubungi Kami
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
