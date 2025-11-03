"use client";
import React, { useRef } from "react";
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
      { img1: "/assets/img/domestic/3.webp", title1: "Rajasthan" },
      { img2: "/assets/img/domestic/6.webp", title2: "Kashmir" },
    ],
    [
      { img1: "/assets/img/domestic/1.webp", title1: "Phuket" },
      { img2: "/assets/img/domestic/2.webp", title2: "Europe" },
    ],
    [
      { img1: "/assets/img/domestic/3.webp", title1: "KazakhstanBali" },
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

          <div className="row mt-5">
            <div className="col-lg-3 col-md-3 col-0">
              <div className="inter-bg">
                <img src="/assets/img/domestic/bg.webp" alt="Domestic Escapes" />
              </div>
            </div>

            <div className="col-lg-9 col-md-9 col-12">
              <Swiper
                modules={[Navigation]}
                spaceBetween={20}
                slidesPerView={3}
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
                      <div className="inter-div">
                        <div className="inter-pic">
                          <img src={slide[0].img1} alt={slide[0].title1} />
                        </div>
                        <div className="inter-text">
                          <h5>{slide[0].title1}</h5>
                          <p>Starting From ₹ 20,000</p>
                        </div>
                        <div className="inter-icon">
                          <i className="bi bi-arrow-right-short"></i>
                        </div>
                      </div>

                      <div className="inter-div">
                        <div className="inter-pic">
                          <img src={slide[0].img2} alt={slide[0].title2} />
                        </div>
                        <div className="inter-text">
                          <h5>{slide[0].title2}</h5>
                          <p>Starting From ₹ 20,000</p>
                        </div>
                        <div className="inter-icon">
                          <i className="bi bi-arrow-right-short"></i>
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
