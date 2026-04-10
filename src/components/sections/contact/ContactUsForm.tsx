"use client";
import React from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";

export default function ContactUsForm() {
  return (
    <section className="py-20 lg:py-32 bg-background border-t border-neutral-5">
      <Container>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Apa yang bisa kami <span className="text-primary-1">bantu?</span>
            </h2>
            <p className="text-neutral-3 text-lg">
              Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda.
            </p>
          </div>

          <div className="bg-neutral-white p-8 md:p-12 rounded-2xl shadow-xl border border-neutral-1 card-3d border-b-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* Left Column: Form Fields */}
              <div className="space-y-6">
                <div>
                  <label className="block text-neutral-1 font-bold mb-2 text-sm uppercase tracking-wide" htmlFor="firstname">
                    Nama Depan <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full px-5 py-4 rounded-xl border-2 border-neutral-5 bg-background focus:border-primary-1 focus:ring-0 transition-all outline-none text-neutral-1 placeholder:text-neutral-4"
                    type="text"
                    id="firstname"
                    placeholder="Masukkan nama depan"
                  />
                </div>
                
                <div>
                  <label className="block text-neutral-1 font-bold mb-2 text-sm uppercase tracking-wide" htmlFor="lastname">
                    Nama Belakang <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full px-5 py-4 rounded-xl border-2 border-neutral-5 bg-background focus:border-primary-1 focus:ring-0 transition-all outline-none text-neutral-1 placeholder:text-neutral-4"
                    type="text"
                    id="lastname"
                    placeholder="Masukkan nama belakang"
                  />
                </div>

                <div>
                  <label className="block text-neutral-1 font-bold mb-2 text-sm uppercase tracking-wide" htmlFor="email">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full px-5 py-4 rounded-xl border-2 border-neutral-5 bg-background focus:border-primary-1 focus:ring-0 transition-all outline-none text-neutral-1 placeholder:text-neutral-4"
                    type="email"
                    id="email"
                    placeholder="e.g astronaut@email.com"
                  />
                </div>
              </div>

              {/* Right Column: Message Field */}
              <div className="flex flex-col h-full">
                <label className="block text-neutral-1 font-bold mb-2 text-sm uppercase tracking-wide" htmlFor="message">
                  Berikan Pesan atau Pertanyaan <span className="text-red-500">*</span>
                </label>
                <textarea
                  className="flex-1 w-full px-5 py-4 rounded-xl border-2 border-neutral-5 bg-background focus:border-primary-1 focus:ring-0 transition-all outline-none text-neutral-1 placeholder:text-neutral-4 resize-none min-h-[200px]"
                  id="message"
                  placeholder="Masukkan pesan atau pertanyaan anda"
                />
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <ButtonLink
                caption="Kirim Pesan Sekarang"
                to="#"
                textColor="text-white"
                backgroundColor="bg-primary-1"
                className="w-full md:w-auto px-12 py-5 shadow-lg shadow-primary-1/20"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                >
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
