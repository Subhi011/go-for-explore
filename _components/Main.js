"use client";
import Image from "next/image";
import React from "react";

export default function HeroBanner() {
  return (
    <section
      className="hero-banner"
      style={{ background: "url('/assets/img/banner/bg.webp')" }}
    >
      <div className="new-container">
        <div className="home">
          <video autoPlay muted loop id="myVideo">
            <source src="/assets/img/hero.mp4" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>

          <div className="banner-text d-flex justify-content-center overlay">
            <div className="home-content text-center">
              <h1>
                Spreading <span>Happiness</span>
                <em className="mob-break">
                  {" "}
                  &amp; crafting <span>Stories</span>
                </em>
              </h1>
              <h2>
                Across Globe{" "}
                <Image
                  src="/assets/img/banner/1.png"
                  alt="banner icon"
                  width={40}
                  height={40}
                />
              </h2>

              <div className="h-search-form text-center">
                <form className="ban-search-form" action="#">
                  <input
                    type="search"
                    name="search"
                    placeholder="Pick Best Suitable Packages, Destinations & More For You"
                  />
                  <button type="submit">
                    <Image
                      src="/assets/img/banner/2.png"
                      alt="search icon"
                      width={20}
                      height={20}
                    />
                  </button>
                </form>
              </div>

              <div className="cta-botm col-md-12 ban-botm-line">
                <ul>
                  <li>
                    <span>
                      <i className="bi bi-check2-circle"></i> 500+
                    </span>
                    Destinations
                  </li>
                  <li>
                    <span>
                      <i className="bi bi-check2-circle"></i> Seamless
                    </span>
                    Booking
                  </li>
                  <li>
                    <span>
                      <i className="bi bi-check2-circle"></i> 8+ Years
                    </span>
                    Experience
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
