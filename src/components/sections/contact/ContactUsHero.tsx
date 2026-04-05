"use client";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";

const contactMethods = [
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1-2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.09 6.09l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    title: "WhatsApp",
    value: "(+62) 8954-1392-8653",
    actionText: "Chat Sekarang",
    href: "https://wa.me/62895413928653",
    color: "bg-[#25D366]",
  },
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    title: "Email",
    value: "msimbusiness@org.com",
    actionText: "Kirim Email",
    href: "mailto:msimbusiness@org.com",
    color: "bg-secondary-1",
  },
];

export default function ContactUsHero() {
  return (
    <section className="relative bg-orange-bg bg-cover bg-center pt-32 lg:pt-48 pb-20 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-neutral-white/90 backdrop-blur-[2px]" />
      
      <Container className="relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-4/60 text-primary-1 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            Hubungi Kami
          </div>
          
          <h1 className="text-neutral-1 font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Punya Pertanyaan <span className="text-primary-1">Lebih Lanjut?</span>
          </h1>
          
          <p className="text-neutral-3 text-base md:text-lg leading-relaxed">
            Kami siap membantu menjawab segala keraguanmu. Layanan kami tersedia <strong>Senin - Minggu</strong> pukul <strong>08.00 - 20.00</strong>.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto relative">
          {contactMethods.map((method, i) => (
            <a
              key={i}
              href={method.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-neutral-white border border-neutral-1 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center card-3d border-b-4"
            >
              <div className={`w-16 h-16 rounded-xl ${method.color} text-neutral-white flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                {method.icon}
              </div>
              <h3 className="text-neutral-1 font-bold text-xl mb-2">{method.title}</h3>
              <p className="text-neutral-3 text-sm mb-6">{method.value}</p>
              <div className="mt-auto inline-flex items-center gap-2 text-primary-1 font-bold text-sm group-hover:gap-3 transition-all">
                {method.actionText}
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </a>
          ))}

          {/* Flooting Mascot */}
          <div className="absolute -right-20 -bottom-10 hidden xl:block animate-bounce-slow pointer-events-none">
            <Image
              src="/images/mascot-icons/pose=9.webp"
              alt="Mascot"
              width={180}
              height={180}
              className="drop-shadow-2xl"
              sizes="180px"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}