"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "bootstrap-icons/font/bootstrap-icons.css";

const Gateways = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // Same data you had before
  const slides = [
    [
      { img: "/assets/img/international/1.webp", title: "Thailand", price: "₹ 20,000" },
      { img: "/assets/img/international/2.webp", title: "Europe", price: "₹ 20,000" },
    ],
    [
      { img: "/assets/img/international/3.webp", title: "Kazakhstan", price: "₹ 20,000" },
      { img: "/assets/img/international/4.webp", title: "Vietnam", price: "₹ 20,000" },
    ],
    [
      { img: "/assets/img/international/5.webp", title: "Bali", price: "₹ 20,000" },
      { img: "/assets/img/international/6.webp", title: "Dubai", price: "₹ 20,000" },
    ],
    [
      { img: "/assets/img/international/1.webp", title: "Phuket", price: "₹ 20,000" },
      { img: "/assets/img/international/2.webp", title: "Europe", price: "₹ 20,000" },
    ],
    [
      { img: "/assets/img/international/3.webp", title: "KazakhstanBali", price: "₹ 20,000" },
      { img: "/assets/img/international/4.webp", title: "Vietnam", price: "₹ 20,000" },
    ],
    [
      { img: "/assets/img/international/5.webp", title: "Bali", price: "₹ 20,000" },
      { img: "/assets/img/international/6.webp", title: "Dubai", price: "₹ 20,000" },
    ],
  ];

  return (
    <section className="international p-1">
      <div className="container">
        <div className="div-border">
          <div className="row d-flex justify-content-between">
            <div className="col-lg-4 col-md-4 col-12">
              <div className="sec-title">
                <h4>International Getaways</h4>
                <p>Fly beyond the homeland to create unforgettable memories.</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-3">
              <div className="owl-carousel__nav inter-nav">
                <div ref={prevRef} className="inter owl-carousel__prev">
                  <i className="bi bi-chevron-left"></i>
                </div>
                <div ref={nextRef} className="inter owl-carousel__next">
                  <i className="bi bi-chevron-right"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-3 col-0">
              <div className="inter-bg">
                <img src="/assets/img/international/bg.webp" alt="" />
              </div>
            </div>

            <div className="col-lg-9 col-md-9 col-12">
              <Swiper
                modules={[Navigation]}
                spaceBetween={20}
                slidesPerView={3}
                loop={true}
                onBeforeInit={(swiper) => {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                }}
                navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
                className="inter-slider"
              >
                {slides.map((pair, index) => (
                  <SwiperSlide key={index}>
                    <div className="d-flex flex-column gap-4">
                      {pair.map((item, i) => (
                        <div className="inter-div" key={i}>
                          <div className="inter-pic">
                            <img src={item.img} alt={item.title} />
                          </div>
                          <div className="inter-text">
                            <h5>{item.title}</h5>
                            <p>Starting From {item.price}</p>
                          </div>
                          <div className="inter-icon">
                            <i className="bi bi-arrow-right-short"></i>
                          </div>
                        </div>
                      ))}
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

export default Gateways;
