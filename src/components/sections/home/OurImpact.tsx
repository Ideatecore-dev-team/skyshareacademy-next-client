"use client";
import React from "react";
import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { BsBuildingFill } from "react-icons/bs";
import { IoMdSchool } from "react-icons/io";
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import ButtonLink from "@/components/ui/ButtonLink";

const ImpactItem = ({ programData }) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <div ref={ref} className="lg:w-[350px] flex flex-col items-start gap-2 lg:gap-3 self-stretch pt-[20px]">
            <div className="program-header flex gap-3 self-stretch items-center">
                <div className="icon flex p-3 items-center justify-center rounded-lg bg-primary-1 hover:bg-primary-2 border border-neutral-900">
                    {programData.icon}
                </div>
                <h1 className="text-4xl font-bold text-neutral-1">
                    {inView && (
                        <CountUp start={0} end={programData.number} duration={2.5} separator="" />
                    )}
                </h1>
            </div>
            <h2 className="lg:text-[16px] text-[14px] font-[400] text-neutral-2">{programData.program} di seluruh Indonesia</h2>
        </div>
    );
};

function OurImpact() {
    const OurProgramData = [
        { 
            program: "provinsi", 
            number: 21, 
            icon: <FaMapMarkerAlt size={32} className="text-white" />, 
        },
        { 
            program: "Kabupaten/Kota", 
            number: 55, 
            icon: <BsBuildingFill size={32} className="text-white" />, 
        },
        { 
            program: "Sekolah", 
            number: 3, 
            icon: <IoMdSchool size={32} className="text-white" />, 
        },
    ];

    const mascotDescription = <span><strong>Sejak 2006</strong> bekerja, berkontribusi pada bangsa indonesia</span>;

    return (
        <>
            <div className="kelebihan-section flex xs:py-12 lg:pt-12 lg:flex-col lg:items-center justify-center items-start gap-gap10 bg-background">
                <div className="kelebihan-container flex w-[312px] lg:w-[1152px] lg:justify-between xs:flex-col items-center lg:gap-12 gap-[46px] xsflex-shrink-0">
                    <div className="video-container flex flex-col items-start gap-4 lg:gap-6 self-stretch lg:w-[1152px] w-[312px] lg:p-[0px]">
                        <h2 className="text-2xl lg:text-[30px] text-left font-bold text-neutral-1 mx-auto">
                            Jangkauan Kami
                        </h2>
                        <div className="flex lg:flex-row flex-col items-center gap-4 lg:gap-8 lg:w-full">
                            <div className="timeline-content-wrapper flex items-center gap-4 lg:gap-0 lg:w-[1152px]">
                                <div className="timeline-img-container flex-grow container">
                                    <Image className="timeline-img w-full lg:rounded-2xl rounded-md" src="/images/idmap.svg" alt="map indonesia" width={1152} height={600} style={{ height: "auto", width:"100%" }} />
                                </div>
                                <div className="mascot-container flex-col items-center justify-center lg:size-[240px] hidden lg:flex">
                                    <Image src="/images/mascot-icons/pose=5.webp" alt="Mascot" width={240} height={240} className="mb-2 hover:animate-ping transition-transform" style={{ height: "auto" }} />
                                    <p className="text-sm text-center text-neutral-2 max-w-[200px]">
                                        {mascotDescription}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="programs lg:pb-0 pb-6 flex flex-col lg:flex-row lg:flex-wrap items-start lg:content-start lg:justify-between xs:gap-8 lg:gap-y-8 self-stretch">
                            {OurProgramData.map((programData, index) => (
                                <ImpactItem key={index} programData={programData} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default OurImpact;