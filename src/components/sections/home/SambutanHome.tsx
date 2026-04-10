"use client";
import React from "react";
import Image from "next/image";

import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";

const ReligiousUnderstandingSection = () => {
    return (
        <section className="w-full bg-background" >
            {/* Kiri - Teks */}
            <Container className="flex flex-col lg:flex-row items-center justify-between py-16 gap-10">
                <div className="flex flex-col max-w-xl">
                    <h2 className="text-2xl lg:text-3xl font-bold text-neutral-1 leading-snug mb-6">
                        Kefahaman Agama Yang Sempit Atau Ekstrem Boleh Menyebabkan Salah Faham
                        dan Konflik Antara Masyarakat
                    </h2>

                    <p className="text-neutral-2 text-base leading-relaxed text-justify mb-4">
                        Skyshare Academy Indonesia berusaha untuk memberikan kefahaman Islam yang syumul dengan
                        pendekatan wasatiyyah (keseimbangan, keadilan dan kecemerlangan).
                    </p>

                    <p className="text-neutral-2 text-base leading-relaxed text-justify mb-6">
                        Skyshare Academy Indonesia 
                    </p>

                    {/* Tanda tangan */}
                    <div className="mb-6">
                        <Image src="/signature.webp" alt="signature" className="w-32 mb-2" width={128} height={64} style={{ height: "auto" }} />
                        <p className="font-semibold text-neutral-1">
                            Prof Bahlil
                        </p>
                        <p className="text-neutral-3 text-sm">Dewan Penasihat Skyshare Academy indonesia</p>
                    </div>

                    {/* Tombol */}

                    <div className="flex justify-center items-center mx-auto">
                        <ButtonLink
                            caption="Pelajari lebih lanjut"
                            to="/aboutus"
                            backgroundColor="bg-primary-1 hover:bg-primary-2"
                            textColor="text-white"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M20.749 12.75L3.24926 12.75L3.24926 11.25L20.749 11.25L20.749 12.75Z"
                                    fill="white"
                                />
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M19.9994 11.25C16.4718 11.25 13.5894 14.3521 13.5894 17.66L13.5894 18.41L15.0894 18.41L15.0894 17.66C15.0894 15.1485 17.332 12.75 19.9994 12.75L20.7494 12.75L20.7494 11.25L19.9994 11.25Z"
                                    fill="white"
                                />
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M19.9994 12.75C16.4718 12.75 13.5894 9.64786 13.5894 6.33995L13.5894 5.58995L15.0894 5.58995L15.0894 6.33995C15.0894 8.85153 17.332 11.25 19.9994 11.25L20.7494 11.25L20.7494 12.75L19.9994 12.75Z"
                                    fill="white"
                                />
                            </svg>
                        </ButtonLink>
                    </div>
                </div>

                {/* Kanan - Gambar */}
                <div className="shrink-0">
                    <Image
                        src="/images/mascot-icons/pose=7.webp"
                        alt="Religious Understanding"
                        className="w-64 h-64 lg:w-80 lg:h-80 object-contain"
                        width={320}
                        height={320}
                    />
                </div>
            </Container>
        </section>
    );
};

export default ReligiousUnderstandingSection;
