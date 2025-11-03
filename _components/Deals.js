"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "bootstrap-icons/font/bootstrap-icons.css";

const AdSlides = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const slides = [
    { desktop: "/assets/img/slide-1.webp", mobile: "/assets/img/mob-slide-1.webp" },
  ];

  return (
    <section className="ad-slides">
      <div className="container-fluid">
        <Swiper
          modules={[Navigation, Autoplay]}
          loop={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          slidesPerView={1}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          className="slides-slider"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="slides-box">
                <img
                  className="d-none d-md-block"
                  src={slide.desktop}
                  alt={`slide-${index}`}
                />
                <img
                  className="d-md-none"
                  src={slide.mobile}
                  alt={`slide-mobile-${index}`}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="row d-flex justify-content-end">
          <div className="col-lg-3 col-md-3 col-6">
            <div className="slides-nav">
              <div ref={prevRef} className="slidess slides-prev">
                <i className="bi bi-chevron-left"></i>
              </div>
              <div ref={nextRef} className="slidess slides-next">
                <i className="bi bi-chevron-right"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .ad-slides {
          padding: 20px 0;
          text-align: center;
        }

        .slides-box {
          width: 88%;
          margin: 0 auto;
          overflow: hidden;
          border-radius: 15px;
        }

        .slides-box img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 15px;
          transition: transform 0.4s ease;
        }

        .slides-box img:hover {
          transform: scale(1.05);
        }

        .slides-nav {
          display: flex;
          justify-content: flex-start; /* moved arrows slightly to left */
          align-items: center;
          gap: 10px;
          margin-top: 15px;
          margin-left: 140px; /* left shift */
        }

        .slidess {
          background: #003bb2; /* same as hover color */
          color: #fff;
          padding: 10px 14px;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
        }

        .slidess:hover {
          transform: scale(1.1);
        }

        @media (max-width: 768px) {
          .slides-box {
            width: 90%;
          }

          .slides-nav {
            justify-content: center;
            margin-right: 10px;
            margin-top: 10px;
          }
        }
      `}</style>
    </section>
  );
};

export default AdSlides;
