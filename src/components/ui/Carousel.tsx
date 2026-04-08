"use client";
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import Image from "next/image";

import { useMediaQuery } from "react-responsive";
import { testimonialsData } from "@/database/TestimonialsData";

function Carousel() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const testimonials = testimonialsData.filter(t => [1, 2, 3].includes(t.id));

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: isMobile ? 1.3 : 2.1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    arrows: false,
    draggable: false,
    pauseOnHover: false,
  };
  return (
    <div className="h-full -mt-20">
      <div className="flex  absolute z-50 lg:w-slash-w mt-slash-top w-slash-sm -ml-3 justify-between">
        <h1 className=" font-thin slash3">/</h1>
        <h1 className=" font-thin slash4">\</h1>
      </div>
      <div className="  h-full -z-10 -mt-50 ">
        <div className=" lg:w-cover-size1 w-cover-size3">
          <Slider {...settings}>
            {testimonials.map((t) => (
              <div key={t.id} className=" m-auto ml-28 mt-40 ">
                <div className="bg-white rounded-xl card-size border-gray-900 border-2 shadow-md">
                  <div className="rounded-full w-16 h-16 -mt-9 ml-5">
                    <Image
                      className="w-16 h-16 border-2 border-black rounded-full"
                      src={t.avatar}
                      alt="Testimonial User"
                      width={64}
                      height={64}
                    />
                  </div>
                  <div className="">
                    <h4 className="headline-4 ml-6 mt-3">
                      {t.name}
                    </h4>
                    <p className="paragraph mx-6 pb-4 border-b border-black">
                      {t.role}
                    </p>
                    <p className="paragraph mx-5">
                      “{t.quote}”
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
        <div className="flex mt-5 absolute lg:w-slash-w mt-slash w-slash-sm z-40 -ml-3 justify-between">
          <h1 className=" font-thin slash1">\</h1>
          <h1 className=" font-thin slash2">/</h1>
        </div>
      </div>
    </div>
  );
}

export default Carousel;
