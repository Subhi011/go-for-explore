"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "bootstrap-icons/font/bootstrap-icons.css";

const Wanderlust = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const slides = [
    "/assets/img/wanderlust/1.webp",
    "/assets/img/wanderlust/2.webp",
    "/assets/img/wanderlust/3.webp",
    "/assets/img/wanderlust/1.webp",
    "/assets/img/wanderlust/2.webp",
    "/assets/img/wanderlust/3.webp",
  ];

  return (
    <section className="wander pb-1">
      <div className="container">
        <div className="div-border">
          {/* Header Row */}
          <div className="row d-flex justify-content-between">
            <div className="col-lg-4 col-md-4 col-12">
              <div className="sec-title">
                <h4>Fuel Your Wanderlust</h4>
                <p>Ever growing travel community of 200K+ Explorers!</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-0">
              <div className="owl-carousel__nav wander-nav">
                <div
                  className="wander owl-carousel__prev"
                  ref={prevRef}
                >
                  <i className="bi bi-chevron-left"></i>
                </div>
                <div
                  className="wander owl-carousel__next"
                  ref={nextRef}
                >
                  <i className="bi bi-chevron-right"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Main Row */}
          <div className="row">
            <div className="col-lg-3 col-md-3 col-0">
              <div className="inter-bg">
                <img
                  src="/assets/img/wanderlust/bg.webp"
                  alt="Wander Escapes"
                  className="img-fluid"
                  style={{ width: "100%" }}
                />
              </div>
            </div>

            <div className="col-lg-9 col-md-9 col-12">
              <Swiper
                modules={[Navigation]}
                slidesPerView={3}
                spaceBetween={15}
                navigation={{
                  prevEl: prevRef.current,
                  nextEl: nextRef.current,
                }}
                onBeforeInit={(swiper) => {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                }}
                breakpoints={{
                  0: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                  992: { slidesPerView: 3 },
                }}
                className="wander-slider"
              >
                {slides.map((img, index) => (
                  <SwiperSlide key={index}>
                    <a href="#" className="wander-div">
                      <div className="wander-pic">
                        <img
                          src={img}
                          alt="International Getaways"
                          className="img-fluid"
                          style={{ width: "100%" }}
                        />
                      </div>
                      <div className="wander-icon">
                        <i className="bi bi-volume-mute-fill"></i>
                      </div>
                    </a>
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

export default Wanderlust;
