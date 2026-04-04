"use client";
import React from "react";
import Image from "next/image";

function BenefitParents() {
    return (
        <>
        <div className="bg-orange-bg bg-cover border-t-2 border-black flex flex-col py-14 lg:py-24 items-center self-stretch">
        <div className="flex flex-col items-center gap-16 lg:gap-20">
            <div className="flex items-center gap-3 lg:gap-4 ">
                <Image className="w-12 h-12" src="/images/mascot-icons/Vector1.png" alt="starts" width={48} height={48} />
                <h2 className="headline-2">Benefit of joining</h2>
            </div>
            <div className="flex lg:flex-row flex-col items-center lg:items-start gap-4 lg:gap-9 flex-wrap">
                <div className="w-[294px] h-[360px] rounded-[16px] border border-[#001125] shadow-[0px_1px_6px_0px_rgba(0,0,0,0.3)] xs:w-[208px] xs:h-[250px] flex flex-col px-4 pb-6 pt-8 lg:px-6 lg:pt-11 lg:pb-6 bg-white gap-4 lg:gap-4 text-center">
                <div className="flex justify-center">
                    <Image
                    className="-mt-[85px] xs:-mt-[64px] size-16 lg:size-20"
                    src="/images/mascot-icons/circle.png"
                    alt="circle icon"
                    width={80}
                    height={80}
                    />
                </div>
                <div className="flex flex-col item self-stretch">
                    <h4 className="headline-4">Personalized Mentorship</h4>
                </div>
                <hr className="border-[#001125] border w-full" />
                <p className="alternative-paragraph">
                    Dapatkan mentor yang disesuaikan dengan kebutuhanmu, mendukungmu
                    dalam menghadapi tantangan akademik, keputusan karier, dan
                    perkembangan pribadi.
                </p>
                </div>
                <div className="w-[294px] h-[360px] rounded-[16px] border border-[#001125] shadow-[0px_1px_6px_0px_rgba(0,0,0,0.3)] xs:w-[208px] xs:h-[250px] flex flex-col px-4 pb-6 pt-8 lg:px-6 lg:pt-11 lg:pb-6 bg-white gap-4 lg:gap-4 text-center mt-10 lg:mt-0">
                <div className="flex justify-center">
                    <Image
                    className="-mt-[85px] xs:-mt-[64px] size-16 lg:size-20"
                    src="/images/mascot-icons/circle.png"
                    alt="circle icon"
                    width={80}
                    height={80}
                    />
                </div>
                <div className="flex flex-col item self-stretch">
                    <h4 className="headline-4">Exclusive Resources</h4>
                </div>
                <hr className="border-[#001125] border w-full" />
                <p className="alternative-paragraph">
                    Akses ke workshop, seminar, kursus online, dan komunitas yang
                    mendukung untuk meningkatkan pengalaman belajarmu dan memperluas
                    wawasan.
                </p>
                </div>
                <div className="w-[294px] h-[360px] rounded-[16px] border border-[#001125] shadow-[0px_1px_6px_0px_rgba(0,0,0,0.3)] xs:w-[208px] xs:h-[250px] flex flex-col px-4 pb-6 pt-8 lg:px-6 lg:pt-11 lg:pb-6 bg-white gap-4 lg:gap-4 text-center mt-10 lg:mt-0">
                <div className="flex justify-center">
                    <Image
                    className="-mt-[85px] xs:-mt-[64px] size-16 lg:size-20"
                    src="/images/mascot-icons/circle.png"
                    alt="circle icon"
                    width={80}
                    height={80}
                    />
                </div>
                <div className="flex flex-col item self-stretch">
                    <h4 className="headline-4">Career Advancement</h4>
                </div>
                <hr className="border-[#001125] border w-full" />
                <p className="alternative-paragraph">
                    Dapatkan konseling karier, kesempatan untuk berjejaring, dan
                    bimbingan untuk menjelajahi magang dan melamar pekerjaan,
                    mempersiapkanmu untuk sukses dalam bidang yang kamu pilih.
                </p>
                </div>
            </div>
            </div>
        </div>
        </>
    );
}
export default BenefitParents;
