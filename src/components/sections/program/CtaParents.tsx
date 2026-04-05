"use client";
import React from "react";
import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";

interface ParentsCtaProps {
  parents: any;
}

export default function ParentsCta({ parents }: ParentsCtaProps) {
  const data = parents;

  return (
    <section className="relative min-h-screen flex items-center bg-parent-bg bg-cover bg-center pt-32 pb-20 overflow-hidden">
      {/* Dark Overlay with blue tint to match Parents theme */}
      <div className="absolute inset-0 bg-neutral-1/70 backdrop-blur-[2px]" />
      
      <Container className="relative z-10 w-full">
        <div className="max-w-3xl">
          
          {/* Logo & Headline Container */}
          <div className="flex flex-col items-start gap-6 mb-8">
            <div className="bg-neutral-white/10 backdrop-blur-md p-4 rounded-3xl border border-neutral-white/10 shadow-2xl">
              <Image 
                src="/images/Parents-logo.png" 
                alt="Parents Academy Logo" 
                width={120} 
                height={120} 
                className="w-24 lg:w-32 h-auto drop-shadow-xl"
              />
            </div>
            
            <div className="inline-flex items-center gap-2 bg-secondary-1/20 border border-secondary-1/40 text-secondary-3 text-xs font-semibold px-4 py-2 rounded-full mb-2">
              <span className="w-2 h-2 rounded-full bg-secondary-1 animate-pulse" />
              Pendaftaran Season 6 Dibuka
            </div>

            <h1 className="text-neutral-white font-bold text-4xl md:text-6xl lg:text-7xl leading-tight">
              Parents <span className="text-secondary-1">Academy</span>
            </h1>
          </div>

          <p className="text-neutral-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            Sinergi sempurna antara orang tua dan lembaga untuk mencetak generasi bertaqwa, berkarakter, dan berdaya saing. Mari membangun masa depan terbaik bagi putra-putri kita.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <ButtonLink
              to={data.link_join_program}
              caption={data.link_cta || "Daftar Sekarang"}
              backgroundColor={"bg-primary-1"}
              textColor={"text-white"}
            >
              <svg
                width="24"
                height="25"
                viewBox="0 0 24 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="inline ml-2 transition-transform group-hover:translate-x-1"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M20.749 13.3037L3.24926 13.3037L3.24926 11.8037L20.749 11.8037L20.749 13.3037Z"
                  fill="white"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M19.9994 11.8037C16.4718 11.8037 13.5894 14.9059 13.5894 18.2138L13.5894 18.9638L15.0894 18.9638L15.0894 18.2138C15.0894 15.7022 17.332 13.3037 19.9994 13.3037L20.7494 13.3037L20.7494 11.8037L19.9994 11.8037Z"
                  fill="white"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M19.9994 13.3037C16.4718 13.3037 13.5894 10.2016 13.5894 6.89366L13.5894 6.14366L15.0894 6.14366L15.0894 6.89366C15.0894 9.40524 17.332 11.8037 19.9994 11.8037L20.7494 11.8037L20.7494 13.3037L19.9994 13.3037Z"
                  fill="white"
                />
              </svg>
            </ButtonLink>
            
            <ButtonLink
              to={data.file_booklet}
              caption="Unduh Booklet"
              backgroundColor={"bg-neutral-white/10"}
              textColor={"text-neutral-white"}
              className="backdrop-blur-md border border-neutral-white/20 hover:bg-neutral-white/20"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="inline ml-2"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M2 8.3042H8.125V9.8042H3.5V19.733H20.5V9.8042H15.875V8.3042H22V21.233H2V8.3042Z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.25 18.2065L11.25 2.76727L12.75 2.76727L12.75 18.2065L11.25 18.2065Z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12.75 17.4564C12.75 14.5114 10.1651 12.1108 7.40449 12.1108L6.65449 12.1108L6.65449 13.6108L7.40449 13.6108C9.36881 13.6108 11.25 15.3715 11.25 17.4564L11.25 18.2064L12.75 18.2064L12.75 17.4564Z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.25 17.4564C11.25 14.5114 13.8349 12.1108 16.5955 12.1108L17.3455 12.1108L17.3455 13.6108L16.5955 13.6108C14.6312 13.6108 12.75 15.3715 12.75 17.4564L12.75 18.2064L11.25 18.2064L11.25 17.4564Z"
                  fill="currentColor"
                />
              </svg>
            </ButtonLink>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 flex items-center gap-8 border-t border-neutral-white/10 pt-8">
            <div>
              <p className="text-secondary-1 font-bold text-xl uppercase tracking-widest">Sinergi</p>
              <p className="text-neutral-white/50 text-xs">Prinsip Utama</p>
            </div>
            <div className="w-px h-10 bg-neutral-white/10" />
            <div>
              <p className="text-secondary-1 font-bold text-xl uppercase tracking-widest">Keluarga</p>
              <p className="text-neutral-white/50 text-xs">Pilar Peradaban</p>
            </div>
          </div>
        </div>
      </Container>

      {/* Decorative element */}
      <div className="absolute -bottom-20 -right-20 size-80 bg-secondary-1/20 blur-[100px] rounded-full" />
    </section>
  );
}
