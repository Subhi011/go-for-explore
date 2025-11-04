"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "bootstrap-icons/font/bootstrap-icons.css";

const Domestic = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const slides = [
    [
      { img1: "/assets/img/domestic/1.webp", title1: "Himachal Pradesh" },
      { img2: "/assets/img/domestic/4.webp", title2: "Rajasthan" },
    ],
    [
      { img1: "/assets/img/domestic/2.webp", title1: "Uttarakhand" },
      { img2: "/assets/img/domestic/5.webp", title2: "Kashmir" },
    ],
    [
      { img1: "/assets/img/domestic/3.webp", title1: "Kerala" },
      { img2: "/assets/img/domestic/6.webp", title2: "Goa" },
    ],
    [
      { img1: "/assets/img/domestic/1.webp", title1: "Phuket" },
      { img2: "/assets/img/domestic/2.webp", title2: "Europe" },
    ],
    [
      { img1: "/assets/img/domestic/3.webp", title1: "Kazakhstan" },
      { img2: "/assets/img/domestic/4.webp", title2: "Vietnam" },
    ],
    [
      { img1: "/assets/img/domestic/5.webp", title1: "Bali" },
      { img2: "/assets/img/domestic/6.webp", title2: "Dubai" },
    ],
  ];

  return (
    <section className="domestic pb-1">
      <div className="container">
        <div className="div-border">
          {/* Header Row */}
          <div className="row d-flex justify-content-between">
            <div className="col-lg-4 col-md-4 col-12">
              <div className="sec-title">
                <h4>Domestic Escapes</h4>
                <p>Explore breathtaking destinations within India.</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-3">
              <div className="owl-carousel__nav domestic-nav">
                <div ref={prevRef} className="domestic owl-carousel__prev">
                  <i className="bi bi-chevron-left"></i>
                </div>
                <div ref={nextRef} className="domestic owl-carousel__next">
                  <i className="bi bi-chevron-right"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Section */}
          <div className="row mt-5">
            {/* Left Background Image */}
            <div className="col-lg-3 col-md-3 d-none d-md-block">
              <div className="inter-bg position-relative w-100 h-100" style={{ minHeight: "500px" }}>
                <Image
                  src="/assets/img/domestic/bg.webp"
                  alt="Domestic Escapes"
                  fill
                  className="object-cover rounded"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
            </div>

            {/* Swiper Section */}
            <div className="col-lg-9 col-md-9 col-12">
              <Swiper
                modules={[Navigation]}
                spaceBetween={20}
                slidesPerView={3}
                breakpoints={{
                  0: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
                navigation={{
                  prevEl: prevRef.current,
                  nextEl: nextRef.current,
                }}
                onInit={(swiper) => {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.init();
                  swiper.navigation.update();
                }}
                className="domestic-slider"
              >
                {slides.map((slide, i) => (
                  <SwiperSlide key={i}>
                    <div className="d-flex flex-column gap-4">
                      {/* First Card */}
                      <div className="inter-div position-relative overflow-hidden rounded shadow-sm">
                        <div className="inter-pic position-relative w-100" style={{ height: "250px" }}>
                          <Image
                            src={slide[0].img1}
                            alt={slide[0].title1}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 400px"
                          />
                        </div>
                        <div className="inter-text p-3 text-center">
                          <h5>{slide[0].title1}</h5>
                          <p>Starting From ₹ 20,000</p>
                        </div>
                        <div className="inter-icon position-absolute top-5 end-1 p-12">
                          <i className="bi bi-arrow-right-short fs-3"></i>
                        </div>
                      </div>

                      {/* Second Card */}
                      <div className="inter-div position-relative overflow-hidden rounded shadow-sm">
                        <div className="inter-pic position-relative w-100" style={{ height: "250px" }}>
                          <Image
                            src={slide[1].img2}
                            alt={slide[1].title2}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 400px"
                          />
                        </div>
                        <div className="inter-text p-3 text-center">
                          <h5>{slide[1].title2}</h5>
                          <p>Starting From ₹ 20,000</p>
                        </div>
                        <div className="inter-icon position-absolute top-0 end-0 p-2">
                          <i className="bi bi-arrow-right-short fs-3"></i>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Domestic;
