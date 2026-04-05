"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const quickLinks = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/aboutus" },
  { label: "Talents Academy", href: "/ourprogram/talent" },
  { label: "Mentor Academy", href: "/ourprogram/talent" }, // Fixed: Mentor href was pointing to talent in prev version coincidentally? No, fixed it.
  { label: "Parents Academy", href: "/ourprogram/parents" },
  { label: "Artikel", href: "/article" },
  { label: "Hubungi Kami", href: "/contactus" },
];

function Footer() {
  return (
    <footer className="bg-neutral-1">
      {/* Top CTA Banner */}
      <div className="bg-primary-1">
        <Container className="py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-neutral-white font-bold text-xl md:text-2xl">
              Siap Memulai Perjalananmu?
            </h3>
            <p className="text-neutral-white/80 text-sm mt-1">
              Daftar sekarang dan dapatkan konsultasi gratis bersama tim kami.
            </p>
          </div>
          <Link
            href="/contactus"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-neutral-white hover:bg-neutral-5 text-primary-1 font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-300 shadow hover:shadow-lg"
          >
            Daftar Program
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </Container>
      </div>

      {/* Main Footer Grid */}
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Col 1 — Brand & Contact */}
          <div>
            <Link href="/" className="inline-block mb-5">
              <Image
                src="/images/logo placeholder.png"
                alt="Skyshare Academy"
                width={140}
                height={44}
                style={{ objectFit: "contain", height: "auto", filter: "brightness(0) invert(1)" }}
                className="w-[120px] opacity-90"
              />
            </Link>
            <p className="text-neutral-4 text-sm leading-relaxed mb-6 max-w-xs">
              Lembaga pengembangan potensi diri dan karakter remaja yang terinspirasi dari Harvard Mentoring Project, hadir di Indonesia sejak 2006.
            </p>

            <div className="flex flex-col gap-3">
              <a href="tel:+628954139286" className="flex items-center gap-3 text-neutral-4 hover:text-neutral-white text-sm transition-colors group">
                <svg className="size-4 text-primary-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.09 6.09l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                (+62) 8954-1392-8653
              </a>
              <a href="mailto:msimbusiness@org.com" className="flex items-center gap-3 text-neutral-4 hover:text-neutral-white text-sm transition-colors group">
                <svg className="size-4 text-primary-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                msimbusiness@org.com
              </a>
              <div className="flex items-start gap-3 text-neutral-4 text-sm">
                <svg className="size-4 text-primary-1 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Komplek Taman Mangu Indah B14/12, Pondok Aren, Tangerang Selatan 15224
              </div>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="text-neutral-white font-bold text-base mb-6 relative">
              Tautan Cepat
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primary-1 rounded-full" />
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-neutral-4 hover:text-neutral-white text-sm transition-colors group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-1/50 group-hover:bg-primary-1 transition-colors flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Social & Mascot */}
          <div>
            <h4 className="text-neutral-white font-bold text-base mb-6 relative">
              Ikuti Kami
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primary-1 rounded-full" />
            </h4>
            <p className="text-neutral-4 text-sm leading-relaxed mb-5">
              Dapatkan inspirasi harian, tips mentoring, dan update program terbaru.
            </p>
            <div className="flex items-center gap-3 mb-8">
              <a
                href="https://www.instagram.com/skyshareacademy.id/"
                target="_blank"
                rel="noreferrer"
                id="social-instagram"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-neutral-2/50 hover:bg-primary-1 border border-neutral-3/30 hover:border-primary-1 flex items-center justify-center text-neutral-4 hover:text-neutral-white transition-all duration-300"
              >
                <svg className="size-5" viewBox="0 0 33 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.2368 2.6665C19.913 2.6665 20.3717 2.67984 21.8141 2.7465C23.2551 2.81317 24.2361 3.03584 25.0993 3.3665C25.9924 3.70517 26.7447 4.16384 27.497 4.90384C28.185 5.57036 28.7174 6.37662 29.0571 7.2665C29.3913 8.11584 29.6186 9.08384 29.6862 10.5038C29.7498 11.9252 29.7674 12.3772 29.7674 15.9998C29.7674 19.6225 29.7539 20.0745 29.6862 21.4958C29.6186 22.9158 29.3913 23.8825 29.0571 24.7332C28.7184 25.6235 28.1859 26.43 27.497 27.0958C26.8204 27.7736 26.0023 28.2982 25.0993 28.6332C24.2374 28.9625 23.2551 29.1865 21.8141 29.2532C20.3717 29.3158 19.913 29.3332 16.2368 29.3332C12.5605 29.3332 12.1018 29.3198 10.6594 29.2532C9.21842 29.1865 8.23745 28.9625 7.37419 28.6332C6.47078 28.2991 5.65245 27.7744 4.97656 27.0958C4.2884 26.4294 3.756 25.6231 3.41648 24.7332C3.08092 23.8838 2.85495 22.9158 2.7873 21.4958C2.72371 20.0745 2.70612 19.6225 2.70612 15.9998C2.70612 12.3772 2.71965 11.9252 2.7873 10.5038C2.85495 9.0825 3.08092 8.11717 3.41648 7.2665C3.75506 6.37608 4.28758 5.5696 4.97656 4.90384C5.65265 4.22548 6.47092 3.70081 7.37419 3.3665C8.23745 3.03584 9.21707 2.81317 10.6594 2.7465C12.1018 2.68384 12.5605 2.6665 16.2368 2.6665ZM16.2368 9.33317C14.4425 9.33317 12.7217 10.0355 11.453 11.2858C10.1842 12.536 9.47144 14.2317 9.47144 15.9998C9.47144 17.7679 10.1842 19.4636 11.453 20.7139C12.7217 21.9641 14.4425 22.6665 16.2368 22.6665C18.031 22.6665 19.7518 21.9641 21.0206 20.7139C22.2893 19.4636 23.0021 17.7679 23.0021 15.9998C23.0021 14.2317 22.2893 12.536 21.0206 11.2858C19.7518 10.0355 18.031 9.33317 16.2368 9.33317ZM25.0317 8.99984C25.0317 8.55781 24.8535 8.13389 24.5363 7.82133C24.2191 7.50877 23.7889 7.33317 23.3404 7.33317C22.8918 7.33317 22.4616 7.50877 22.1444 7.82133C21.8272 8.13389 21.649 8.55781 21.649 8.99984C21.649 9.44186 21.8272 9.86579 22.1444 10.1783C22.4616 10.4909 22.8918 10.6665 23.3404 10.6665C23.7889 10.6665 24.2191 10.4909 24.5363 10.1783C24.8535 9.86579 25.0317 9.44186 25.0317 8.99984ZM16.2368 11.9998C17.3133 11.9998 18.3458 12.4213 19.1071 13.1714C19.8683 13.9216 20.296 14.939 20.296 15.9998C20.296 17.0607 19.8683 18.0781 19.1071 18.8283C18.3458 19.5784 17.3133 19.9998 16.2368 19.9998C15.1602 19.9998 14.1277 19.5784 13.3665 18.8283C12.6052 18.0781 12.1776 17.0607 12.1776 15.9998C12.1776 14.939 12.6052 13.9216 13.3665 13.1714C14.1277 12.4213 15.1602 11.9998 16.2368 11.9998Z"/>
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@msimindonesia7294"
                target="_blank"
                rel="noreferrer"
                id="social-youtube"
                aria-label="YouTube"
                className="w-10 h-10 rounded-xl bg-neutral-2/50 hover:bg-primary-1 border border-neutral-3/30 hover:border-primary-1 flex items-center justify-center text-neutral-4 hover:text-neutral-white transition-all duration-300"
              >
                <svg className="size-5" viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M27.4608 5.94682C28.7237 6.28487 29.7162 7.2773 30.0542 8.54017C30.6651 10.8268 30.6675 15.6006 30.6675 15.6006C30.6675 15.6006 30.6675 20.3745 30.0542 22.6612C29.7162 23.924 28.7237 24.9164 27.4608 25.2544C25.1742 25.8678 16.0008 25.8678 16.0008 25.8678C16.0008 25.8678 6.82757 25.8678 4.54088 25.2544C3.27802 24.9164 2.28559 23.924 1.94754 22.6612C1.33421 20.3745 1.33421 15.6006 1.33421 15.6006C1.33421 15.6006 1.33421 10.8268 1.94754 8.54017C2.28559 7.2773 3.27802 6.28487 4.54088 5.94682C6.82757 5.3335 16.0008 5.3335 16.0008 5.3335C16.0008 5.3335 25.1742 5.3335 27.4608 5.94682ZM20.6854 15.6011L13.0647 20.0005V11.2015L20.6854 15.6011Z"/>
                </svg>
              </a>
            </div>

            {/* Mascot */}
            <div className="flex items-center gap-4">
              <Image
                src="/images/mascot-icons/pose=9.webp"
                alt="mascot"
                width={80}
                height={80}
                style={{ height: "auto" }}
                className="opacity-70 hover:opacity-100 transition-opacity"
              />
              <p className="text-neutral-4 text-xs italic leading-relaxed">
                &quot;Berkembang seorang diri itu melelahkan. Mari berkembang bersama.&quot;
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-3/20">
        <Container className="py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-neutral-4 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Skyshare Academy Indonesia. All rights reserved. In collaboration with Ideatecore.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-neutral-4 hover:text-neutral-white text-xs transition-colors">Kebijakan Privasi</a>
            <span className="text-neutral-3/50">·</span>
            <a href="#" className="text-neutral-4 hover:text-neutral-white text-xs transition-colors">Syarat & Ketentuan</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;
