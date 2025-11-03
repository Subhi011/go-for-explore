"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Testimonials = () => {
  return (
    <section className="testimonials d-none d-lg-block d-md-block">
      <div className="container">
        <div className="sec-title text-center">
          <h4>Happy Faces & Stories</h4>
        </div>

        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          loop={false}
          allowTouchMove={true}
          className="testi-slider mt-5"
        >
          {/* ===== Slide 1 ===== */}
          <SwiperSlide>
            <div className="row gy-4 testi-container">
              <div className="col-lg-3 col-md-3 col-12">
                <div className="testi-card">
                  <div className="testi-left">
                    <div className="testi-left-title">
                      <div className="testi-icon">
                        <h6>H</h6>
                      </div>
                      <div className="testi-title">
                        <h5>Harshal Rajput</h5>
                        <p>Booked: Spiti Valley Circuit Trip</p>
                      </div>
                    </div>
                    <div className="testi-review">
                      <p>
                        It was a very well planned and smoothly executed trip.
                        All members of our group really enjoyed the trip. We
                        faced no issues throughout the trip.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testi-image tall">
                  <img src="/assets/img/testimonial/3.webp" alt="testimonial" />
                  <div className="testi-location">
                    <i className="bi bi-geo-alt-fill"></i>
                    <h6>Manali</h6>
                  </div>
                </div>
                <div className="testi-card">
                  <div className="testi-left">
                    <div className="testi-left-title">
                      <div className="testi-icon">
                        <h6>H</h6>
                      </div>
                      <div className="testi-title">
                        <h5>Harshal Rajput</h5>
                        <p>Booked: Spiti Valley Circuit Trip</p>
                      </div>
                    </div>
                    <div className="testi-review">
                      <p>
                        It was a very well planned and smoothly executed trip.
                        All members of our group really enjoyed the trip. We
                        faced no issues throughout the trip.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2 */}
              <div className="col-lg-3 col-md-3 col-12">
                <div className="testi-image short">
                  <img src="/assets/img/testimonial/1.webp" alt="testimonial" />
                  <div className="testi-location">
                    <i className="bi bi-geo-alt-fill"></i>
                    <h6>Manali</h6>
                  </div>
                </div>
                <div className="testi-card">
                  <div className="testi-left">
                    <div className="testi-left-title">
                      <div className="testi-icon">
                        <h6>H</h6>
                      </div>
                      <div className="testi-title">
                        <h5>Harshal Rajput</h5>
                        <p>Booked: Spiti Valley Circuit Trip</p>
                      </div>
                    </div>
                    <div className="testi-review">
                      <p>
                        It was a very well planned and smoothly executed trip.
                        All members of our group really enjoyed the trip. We
                        faced no issues throughout the trip.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testi-image short">
                  <img src="/assets/img/testimonial/1.webp" alt="testimonial" />
                  <div className="testi-location">
                    <i className="bi bi-geo-alt-fill"></i>
                    <h6>Manali</h6>
                  </div>
                </div>
              </div>

              {/* Column 3 */}
              <div className="col-lg-3 col-md-3 col-12">
                <div className="testi-card">
                  <div className="testi-left">
                    <div className="testi-left-title">
                      <div className="testi-icon">
                        <h6>H</h6>
                      </div>
                      <div className="testi-title">
                        <h5>Harshal Rajput</h5>
                        <p>Booked: Spiti Valley Circuit Trip</p>
                      </div>
                    </div>
                    <div className="testi-review">
                      <p>
                        It was a very well planned and smoothly executed trip.
                        All members of our group really enjoyed the trip. We
                        faced no issues throughout the trip.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testi-image tall">
                  <img src="/assets/img/testimonial/1.webp" alt="testimonial" />
                  <div className="testi-location">
                    <i className="bi bi-geo-alt-fill"></i>
                    <h6>Manali</h6>
                  </div>
                </div>
                <div className="testi-card">
                  <div className="testi-left">
                    <div className="testi-left-title">
                      <div className="testi-icon">
                        <h6>H</h6>
                      </div>
                      <div className="testi-title">
                        <h5>Harshal Rajput</h5>
                        <p>Booked: Spiti Valley Circuit Trip</p>
                      </div>
                    </div>
                    <div className="testi-review">
                      <p>
                        It was a very well planned and smoothly executed trip.
                        All members of our group really enjoyed the trip. We
                        faced no issues throughout the trip.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 4 */}
              <div className="col-lg-3 col-md-3 col-12">
                <div className="testi-image short">
                  <img src="/assets/img/testimonial/1.webp" alt="testimonial" />
                  <div className="testi-location">
                    <i className="bi bi-geo-alt-fill"></i>
                    <h6>Manali</h6>
                  </div>
                </div>
                <div className="testi-card">
                  <div className="testi-left">
                    <div className="testi-left-title">
                      <div className="testi-icon">
                        <h6>H</h6>
                      </div>
                      <div className="testi-title">
                        <h5>Harshal Rajput</h5>
                        <p>Booked: Spiti Valley Circuit Trip</p>
                      </div>
                    </div>
                    <div className="testi-review">
                      <p>
                        It was a very well planned and smoothly executed trip.
                        All members of our group really enjoyed the trip. We
                        faced no issues throughout the trip.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testi-image short">
                  <img src="/assets/img/testimonial/1.webp" alt="testimonial" />
                  <div className="testi-location">
                    <i className="bi bi-geo-alt-fill"></i>
                    <h6>Manali</h6>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* ===== Slide 2 ===== */}
          <SwiperSlide>
            {/* Copy your second <div class="row gy-4 testi-container"> here */}
          </SwiperSlide>

          {/* ===== Slide 3 ===== */}
          <SwiperSlide>
            {/* Copy your third <div class="row gy-4 testi-container"> here */}
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
