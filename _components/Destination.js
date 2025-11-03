"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function TrendingDestinations() {
  const destinations = [
    {
      top: { src: "/assets/img/international/i1.webp", name: "almaty" },
      bottom: { src: "/assets/img/domestic/d1.webp", name: "Andaman" },
    },
    {
      top: { src: "/assets/img/international/i2.webp", name: "australia" },
      bottom: { src: "/assets/img/domestic/d2.webp", name: "Bali" },
    },
    {
      top: { src: "/assets/img/international/i3.webp", name: "bhutan" },
      bottom: { src: "/assets/img/domestic/d3.webp", name: "jaisalmer" },
    },
    {
      top: { src: "/assets/img/international/i5.webp", name: "coorg" },
      bottom: { src: "/assets/img/domestic/d4.webp", name: "Kaziranga" },
    },
    {
      top: { src: "/assets/img/international/i6.webp", name: "georgia" },
      bottom: { src: "/assets/img/domestic/d5.webp", name: "Europe" },
    },
    {
      top: { src: "/assets/img/international/i7.webp", name: "italy" },
      bottom: { src: "/assets/img/domestic/d6.webp", name: "Gujarat" },
    },
    {
      top: { src: "/assets/img/international/i9.webp", name: "japan" },
      bottom: { src: "/assets/img/domestic/d7.webp", name: "himachal pradesh" },
    },
    {
      top: { src: "/assets/img/international/i11.webp", name: "Kenya" },
      bottom: { src: "/assets/img/domestic/d8.webp", name: "karnataka" },
    },
  ];

  return (
    <section className="trending-places">
      <div className="container">
        <div className="div-border">
          <div className="row align-items-center mb-4">
            <div className="col-md-9">
              <div className="sec-title">
                <h4>
                  Trending Destinations{" "}
                  <img
                    src="/assets/img/trending-places/icon.png"
                    alt="trending destination"
                  />
                </h4>
              </div>
            </div>
            <div className="col-md-3">
              <div className="trending-nav">
                <div className="trending-prev">
                  <i className="bi bi-chevron-left"></i>
                </div>
                <div className="trending-next">
                  <i className="bi bi-chevron-right"></i>
                </div>
              </div>
            </div>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={8}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: ".trending-next",
              prevEl: ".trending-prev",
            }}
            breakpoints={{
              0: { slidesPerView: 2 },
              576: { slidesPerView: 3 },
              768: { slidesPerView: 5 },
              1200: { slidesPerView: 8 },
            }}
            className="trending-slider"
          >
            {destinations.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="d-flex flex-column gap-4">
                  {[item.top, item.bottom].map((place, i) => (
                    <div className="trending-div" key={i}>
                      <a href="#">
                        <div className="zoom-pic">
                          <img src={place.src} alt={place.name} />
                          <div className="overlay"></div>
                        </div>
                        <h5>{place.name}</h5>
                      </a>
                    </div>
                  ))}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx>{`
        .trending-places {
          padding: 60px 0;
        }

        .div-border {
          border: 1px solid #ddd;
          border-radius: 12px;
          padding: 25px;
        }

        .sec-title h4 {
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .zoom-pic {
          position: relative;
          overflow: hidden;
          border-radius: 12px;
        }

        .zoom-pic img {
          width: 100%;
          height: 195px;
          object-fit: cover;
          border-radius: 62px;
          transition: transform 0.4s ease;
        }

        .zoom-pic:hover img {
          transform: scale(1.05);
        }

        .trending-div {
          text-align: center;
        }

        .trending-div h5 {
          font-size: 15px;
          font-weight: 500;
          margin-top: 10px;
          text-transform: capitalize;
        }

        .trending-nav {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }

        .trending-prev,
        .trending-next {
          width: 35px;
          height: 35px;
          border: 1px solid #ccc;
          border-radius: 80%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          background: #fff;
        }

        .trending-prev:hover,
        .trending-next:hover {
          background: #007bff;
          color: #fff;
          border-color: #007bff;
        }

        .bi {
          font-size: 18px;
        }

        /* Adjust spacing on small devices */
        @media (max-width: 768px) {
          .zoom-pic img {
            height: 120px;
          }
        }
      `}</style>
    </section>
  );
}
