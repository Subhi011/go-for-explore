"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "bootstrap-icons/font/bootstrap-icons.css";

const Gateways = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="international p-1">
      <div className="container">
        <div className="div-border">
          {/* Header Row */}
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

          {/* Slider Row */}
          <div className="row">
            <div className="col-lg-3 col-md-3 col-0">
              <div className="inter-bg">
                <Image
                  src="/assets/img/international/bg.webp"
                  alt="International Background"
                  width={400}
                  height={500}
                  className="w-100 h-auto"
                />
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
                {/* Slide 1 */}
                <SwiperSlide>
                  <div className="d-flex flex-column gap-4">
                    <div className="inter-div">
                      <div className="inter-pic">
                        <Image
                          src="/assets/img/international/1.webp"
                          alt="Thailand"
                          width={400}
                          height={300}
                          className="w-100 h-auto"
                        />
                      </div>
                      <div className="inter-text">
                        <h5>Thailand</h5>
                        <p>Starting From ₹ 20,000</p>
                      </div>
                      <div className="inter-icon">
                        <i className="bi bi-arrow-right-short"></i>
                      </div>
                    </div>

                    <div className="inter-div">
                      <div className="inter-pic">
                        <Image
                          src="/assets/img/international/2.webp"
                          alt="Europe"
                          width={400}
                          height={300}
                          className="w-100 h-auto"
                        />
                      </div>
                      <div className="inter-text">
                        <h5>Europe</h5>
                        <p>Starting From ₹ 20,000</p>
                      </div>
                      <div className="inter-icon">
                        <i className="bi bi-arrow-right-short"></i>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                  <div className="d-flex flex-column gap-4">
                    <div className="inter-div">
                      <div className="inter-pic">
                        <Image
                          src="/assets/img/international/3.webp"
                          alt="Kazakhstan"
                          width={400}
                          height={300}
                          className="w-100 h-auto"
                        />
                      </div>
                      <div className="inter-text">
                        <h5>Kazakhstan</h5>
                        <p>Starting From ₹ 20,000</p>
                      </div>
                      <div className="inter-icon">
                        <i className="bi bi-arrow-right-short"></i>
                      </div>
                    </div>

                    <div className="inter-div">
                      <div className="inter-pic">
                        <Image
                          src="/assets/img/international/4.webp"
                          alt="Vietnam"
                          width={400}
                          height={300}
                          className="w-100 h-auto"
                        />
                      </div>
                      <div className="inter-text">
                        <h5>Vietnam</h5>
                        <p>Starting From ₹ 20,000</p>
                      </div>
                      <div className="inter-icon">
                        <i className="bi bi-arrow-right-short"></i>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                  <div className="d-flex flex-column gap-4">
                    <div className="inter-div">
                      <div className="inter-pic">
                        <Image
                          src="/assets/img/international/5.webp"
                          alt="Bali"
                          width={400}
                          height={300}
                          className="w-100 h-auto"
                        />
                      </div>
                      <div className="inter-text">
                        <h5>Bali</h5>
                        <p>Starting From ₹ 20,000</p>
                      </div>
                      <div className="inter-icon">
                        <i className="bi bi-arrow-right-short"></i>
                      </div>
                    </div>

                    <div className="inter-div">
                      <div className="inter-pic">
                        <Image
                          src="/assets/img/international/6.webp"
                          alt="Dubai"
                          width={400}
                          height={300}
                          className="w-100 h-auto"
                        />
                      </div>
                      <div className="inter-text">
                        <h5>Dubai</h5>
                        <p>Starting From ₹ 20,000</p>
                      </div>
                      <div className="inter-icon">
                        <i className="bi bi-arrow-right-short"></i>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gateways;
