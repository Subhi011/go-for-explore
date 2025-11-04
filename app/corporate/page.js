"use client";
import React, { useRef,useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Header from "@/_components/Header";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "../Footer/page";


const destinations = [
  { src: "/assets/img/international/i1.webp", name: "Almaty" },
  { src: "/assets/img/international/i2.webp", name: "Australia" },
  { src: "/assets/img/international/i3.webp", name: "Bhutan" },
  { src: "/assets/img/international/i5.webp", name: "Coorg" },
  { src: "/assets/img/international/i6.webp", name: "Georgia" },
  { src: "/assets/img/international/i7.webp", name: "Italy" },
  { src: "/assets/img/international/i9.webp", name: "Japan" },
  { src: "/assets/img/international/i11.webp", name: "Kenya" },
];


const InnerBanner = () => {
const swiperRef = useRef(null);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  
 useEffect(() => {
    // Enable Bootstrap JS (needed for accordion to work)
    if (typeof window !== "undefined" && !window.bootstrapLoaded) {
      import("bootstrap/dist/js/bootstrap.bundle.min.js");
      window.bootstrapLoaded = true;
    }
  }, []);

    
  return (
  <>
  <Header />
  {/* section1  */}
    <section className="inner-banner">
      <div className="container">
        <div className="corporate-banner">
          <div className="row">
            {/* Left Column */}
            <div className="col-md-5 col-12">
              <div className="corpo-left">
                <div className="corpo-text">
                  <h1>
                    Corporate Tours &<br />
                    Team Offsites
                  </h1>
                  <p>
                    Redefine your corporate vibe with handcrafted trip
                    itineraries by Go4Explore
                  </p>

                  <div className="cta-botm d-inline-block">
                    <ul>
                      <li>
                        <i className="bi bi-check2-circle"></i> 100% Privacy
                        Guaranteed
                      </li>
                      <li>
                        <i className="bi bi-check2-circle"></i> No Spam
                        Calls/Messages
                      </li>
                      <li>
                        <i className="bi bi-check2-circle"></i> Quick Response
                        within 24 hrs
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="corpo-btn">
                  <a href="#">Request Callback</a>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-md-7 col-12">
              <div className="row gy-4 gx-2">
                <div className="col-lg-3 col-md-3 col-6">
                  <div
                    className="golife-pics sq-pic"
                    style={{
                      backgroundImage: "url('/assets/img/corporate/1.webp')",
                    }}
                  ></div>
                  <div
                    className="golife-pics sq-pic mt-2"
                    style={{
                      backgroundImage: "url('/assets/img/corporate/3.webp')",
                    }}
                  ></div>
                </div>

                <div className="col-lg-6 col-md-6 col-6">
                  <div
                    className="golife-pics long-vertical"
                    style={{
                      backgroundImage: "url('/assets/img/corporate/2.webp')",
                    }}
                  ></div>
                </div>

                <div className="col-lg-3 col-md-3 col-12">
                  <div
                    className="golife-pics sq-pic"
                    style={{
                      backgroundImage: "url('/assets/img/corporate/1.webp')",
                    }}
                  ></div>
                  <div
                    className="golife-pics sq-pic mt-2"
                    style={{
                      backgroundImage: "url('/assets/img/corporate/3.webp')",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Internal Styles */}
      <style jsx>{`
        .inner-banner {
          padding: 60px 0;
        }
        .corpo-text h1 {
          font-size: 42px;
          font-weight: 700;
          line-height: 1.3;
        }
        .corpo-text p {
          margin-top: 10px;
          font-size: 18px;
          color: #555;
        }
        .cta-botm ul {
          list-style: none;
          padding: 0;
          margin-top: 15px;
        }
        .cta-botm ul li {
          margin-bottom: 8px;
          font-size: 16px;
        }
        .cta-botm i {
          color: #2755b0;
          margin-right: 6px;
        }
        .corpo-btn a {
          display: inline-block;
          background-color: #2755b0;
          color: #fff;
          padding: 10px 24px;
          border-radius: 25px;
          text-decoration: none;
          transition: 0.3s;
        }
        .corpo-btn a:hover {
          background-color: #2755b0;
        }
        .golife-pics {
          background-size: cover;
          background-position: center;
          border-radius: 10px;
        }
        .sq-pic {
          height: 150px;
        }
        .long-vertical {
          height: 310px;
        }
        @media (max-width: 768px) {
          .corpo-text h1 {
            font-size: 28px;
          }
          .sq-pic {
            height: 120px;
          }
          .long-vertical {
            height: 250px;
          }
        }
      `}</style>
    </section>
    {/* section2  */}
     <section className="shape corp-serv">
      <div className="container">
        <div className="sec-title mb-5 text-center">
          <h4>Corporate Services Offered</h4>
        </div>
        <div className="row">
          <div className="col-md-3 col-6">
            <div className="categ-div corp-serv">
              <div className="corp-serv-pic">
                
                <img src="assets/img/category/1.png" alt="category"/>
              </div>
              <h5>Corporate Trips</h5>
              <p>
                Bring your work crew together on a trip to elevate team spirit &
                performances.
              </p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="categ-div corp-serv">
              <div className="corp-serv-pic">
               <img src="assets/img/category/2.png" alt="category"/>
              </div>
              <h5>Team Incentive Travel</h5>
              <p>
                Travel experiences designed to foster team bonding & enjoyment
                outside office.
              </p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="categ-div corp-serv">
              <div className="corp-serv-pic">
               <img src="assets/img/category/3.png" alt="category"/>
              </div>
              <h5>MICE</h5>
              <p>
                Transform ordinary Meetings, Incentives, Conferences & Events
                into extraordinary.
              </p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="categ-div corp-serv">
              <div className="corp-serv-pic">
               <img src="assets/img/category/4.png" alt="category"/>
              </div>
              <h5>Vendor Incentive Plan</h5>
              <p>
                Experiences designed to motivate & reward vendors, suppliers or
                channel partners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* section3  */}
     
<section className="trending-places pt-0">
  <div className="container">
    <div className="div-border">
      {/* Header */}
      <div className="row align-items-center">
        <div className="col-md-9">
          <div className="sec-title">
            <h4>Popular Corporate Destinations</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="trending-nav d-flex justify-content-end gap-3">
            <div
              className="trending-prev"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <i className="bi bi-chevron-left"></i>
            </div>
            <div
              className="trending-next"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <i className="bi bi-chevron-right"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Swiper Carousel */}
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={8}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        breakpoints={{
          0: { slidesPerView: 1 },
          576: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          992: { slidesPerView: 8 },
        }}
        className="trending-slider mt-4"
      >
        {destinations.map((place, index) => (
          <SwiperSlide key={index}>
            <div className="trending-div text-center">
              <a href="#">
                <div className="zoom-pic">
                  <Image
                    src={place.src}
                    alt={place.name}
                    width={400}
                    height={300}
                    className="img-fluid rounded"
                  />
                </div>
                <h5 className="mt-2 text-capitalize">{place.name}</h5>
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </div>

  {/* Internal Styling */}
  <style jsx>{`
    .div-border {
      border-top: 1px solid #ddd;
      padding-top: 20px;
    }

    .trending-nav div {
      width: 40px;
      height: 40px;
      background-color: #2755b0;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.3s ease, transform 0.3s ease;
    }

    .trending-nav div:hover {
      background-color: #1f4796;
      transform: scale(1.1);
    }

    .trending-nav i {
      color: #fff;
      font-size: 1.2rem;
    }

    .zoom-pic {
      overflow: hidden;
      border-radius: 70px;
    }

    .zoom-pic img {
      transition: transform 0.4s ease;
    }

    .zoom-pic:hover img {
      transform: scale(1.1);
    }

    h5 {
      text-transform: capitalize;
      font-size: 1rem;
      margin-top: 10px;
    }
  `}</style>
</section>
{/* section4  */}
 <section className="shape corp-serv pt-0">
      <div className="container">
        {/* Section Title */}
        <div className="sec-title mb-5 text-center">
          <h4>Why Choose Go4Explore?</h4>
        </div>

        <div className="row">
          {/* Left Image */}
          <div className="col-md-6 col-12">
            <div className="corp-why-pic">
              <Image
                src="/assets/img/corporate/4.webp"
                alt="category"
                width={600}
                height={500}
                className="img-fluid"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="col-md-6 col-12">
            <div className="corp-why-data">
              {[
                {
                  icon: "/assets/img/corporate/why-1.webp",
                  title: "Group Bonding Activities",
                  text: "Fun-filled team engaging games & ice-breaking sessions, improving team’s strength & productivity.",
                },
                {
                  icon: "/assets/img/corporate/why-2.webp",
                  title: "All Inclusive Itineraries",
                  text: "From meals to explorations, we plan all-inclusive travel packages, with handpicked stays & transportation.",
                },
                {
                  icon: "/assets/img/corporate/why-3.webp",
                  title: "Team Award & Recognitions",
                  text: "Acknowledging team’s achievements, celebrating efforts, improves retention & boosts morale.",
                },
                {
                  icon: "/assets/img/corporate/why-4.webp",
                  title: "DJ Night & Galla Dinner",
                  text: "An unforgettable evening of entertainment, team celebrations & networking with dine & dance.",
                },
                {
                  icon: "/assets/img/corporate/why-5.webp",
                  title: "International Summit",
                  text: "Your one-stop business travel assistance for VISA, flights, hotels, local transfers & sightseeing.",
                },
                {
                  icon: "/assets/img/corporate/why-6.webp",
                  title: "Advertising Trips",
                  text: "Outshine with your product by choosing the travel destination & let us do the arrangements for you.",
                },
              ].map((item, index) => (
                <div className="corpo-y-card text-start" key={index}>
                  <div className="y-icon">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={60}
                      height={60}
                      className="img-fluid"
                    />
                  </div>
                  <h5>{item.title}</h5>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* section5  */}
    <section className="news pt-0">
      <div className="container">
        <div className="news-sec">
          <div className="row d-flex justify-content-between">
            {/* Left Title Section */}
            <div className="col-lg-2 col-md-2 col-12">
              <div className="sec-title">
                <h4>As Seen On</h4>
                <p>Featured in News</p>
              </div>
            </div>

            {/* Right Marquee Section */}
            <div className="col-lg-10 col-md-10 col-12" style={{ overflow: "hidden" }}>
              <div className="marquee">
                <div className="marquee--inner">
                  {[
                    "1.webp",
                    "2.webp",
                    "3.webp",
                    "4.webp",
                    "5.webp",
                    "6.webp",
                    "1.webp",
                    "2.webp",
                    "3.webp",
                    "4.webp",
                    "5.webp",
                    "6.webp",
                  ].map((img, index) => (
                    <span key={index}>
                      <div>
                        <div className="news-div">
                          <img src={`/assets/img/news/${img}`} alt="news feed" />
                        </div>
                      </div>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline CSS for marquee animation */}
      <style jsx>{`
        .marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        .marquee--inner {
          display: flex;
          width: max-content;
          animation: marquee 25s linear infinite;
        }

        .marquee--inner span {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 40px;
        }

        .news-div img {
          height: 60px;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .news-div img:hover {
          transform: scale(1.05);
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 768px) {
          .news-div img {
            height: 45px;
          }
        }
      `}</style>
    </section>
    {/* section6  */}
   
  
<section
  className="corpo-cta"
  style={{
    backgroundImage: "url('/assets/img/corporate/cta-bg.webp')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  <div className="container">
    <div className="corpo-cta-text text-start">
      <h3>
        Rewrite your <span>Corporate Story</span> with us!😉
      </h3>
      <p>
        Let’s craft a corporate travel experience that unites teams, promotes
        work-life balance, and drives employee retention.
      </p>
      <a href="#" className="cta-btn">
        Send Enquiry
      </a>
    </div>
  </div>

  {/* Internal CSS */}
  <style jsx>{`
    .corpo-cta {
      padding: 80px 0;
      color: #fff;
      position: relative;
    }

    .corpo-cta::before {
      content: "";
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      z-index: 1;
    }

    .corpo-cta-text {
      position: relative;
      z-index: 2;
      max-width: 750px;
      margin: 0; 
      text-align: left; 
    }

    .corpo-cta-text h3 {
      font-size: 36px;
      font-weight: 700;
      margin-bottom: 15px;
    }

    .corpo-cta-text h3 span {
      color: #ffd700;
    }

    .corpo-cta-text p {
      font-size: 18px;
      line-height: 1.6;
      margin-bottom: 25px;
    }

    .cta-btn {
      display: inline-block;
      background: #ffd700;
      color: #000;
      padding: 12px 30px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 30px;
      text-decoration: none;
      transition: all 0.3s ease;
      margin-top: -15px;
      margin-bottom: 45px;
    }

    .cta-btn:hover {
      background: #e6c200;
      transform: translateY(-3px);
    }

    @media (max-width: 768px) {
      .corpo-cta {
        padding: 60px 0;
      }

      .corpo-cta-text h3 {
        font-size: 28px;
      }

      .corpo-cta-text p {
        font-size: 16px;
      }
    }
  `}</style>
</section>

{/* seciton7  */}
<section className="corpo-slider-sec pb-1">
      <div className="container">
        <div className="div-border">
          {/* Header */}
          <div className="row d-flex justify-content-between align-items-center">
            <div className="col-lg-4 col-md-4 col-12">
              <div className="sec-title">
                <h4>Corporates We’ve Worked With</h4>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-0 text-end">
              <div className="owl-carousel__nav corpo-nav">
                <div className="corpo owl-carousel__prev corpo-prev">
                  <i className="bi bi-chevron-left"></i>
                </div>
                <div className="corpo owl-carousel__next corpo-next">
                  <i className="bi bi-chevron-right"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="row">
            {/* Left Column */}
            <div className="col-lg-3 col-md-3 col-12 d-flex flex-column justify-content-end">
              <div className="corpo-slide-left">
                <div className="corpo-slide-para">
                  <p>
                    Our handcrafted corporate tour packages allow working
                    professionals to come together and have a fun-filled travel
                    experience out of their cubicles & mundane routine, spend
                    quality time with each other, build interpersonal skills and
                    indulge in team building activities.
                  </p>
                </div>

                <div className="rating-container">
                  <div>
                    <div className="circle" style={{ "--rating": "80" }}>
                      <span>4.7</span>
                    </div>
                    <div className="label">Facilities</div>
                  </div>
                  <div>
                    <div className="circle" style={{ "--rating": "98" }}>
                      <span>4.9</span>
                    </div>
                    <div className="label">Services</div>
                  </div>
                  <div>
                    <div className="circle" style={{ "--rating": "89" }}>
                      <span>4.8</span>
                    </div>
                    <div className="label">Budget-Friendly</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Swiper Carousel */}
            <div className="col-lg-8 col-md-8 col-12 offset-1">
              <Swiper
                modules={[Navigation, Autoplay]}
                navigation={{
                  nextEl: ".corpo-next",
                  prevEl: ".corpo-prev",
                }}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                spaceBetween={20}
                slidesPerView={3}
                loop={true}
                breakpoints={{
                  0: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                  992: { slidesPerView: 3 },
                }}
                className="corpo-slider"
              >
                {[...Array(5)].map((_, index) => (
                  <SwiperSlide key={index}>
                    <div className="corpo-slide-div">
                      <div className="corpo-slide-pic">
                        <img
                          src="/assets/img/corporate/slide-1.webp"
                          alt="corporates work with"
                        />
                      </div>
                      <div className="corpo-slide-text">
                        <div className="corp-brand-icon">
                          <img
                            src="/assets/img/corporate/slide-1a.webp"
                            alt="corporates logo"
                          />
                        </div>
                        <h4>Sigfig</h4>
                        <p>Jim Corbett | hosted 60+ people</p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>

      
      <style jsx>{`
        .circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: conic-gradient(
            #2755b0 calc(var(--rating) * 1%),
            #e6e6e6 0
          );
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: #000;
          position: relative;
          margin: auto;
        }
        .circle span {
          position: absolute;
          font-size: 14px;
        }
        .label {
          text-align: center;
          margin-top: 8px;
          font-size: 14px;
          font-weight: 500;
        }
        .corpo-nav {
          display: flex;
          gap: 10px;
          justify-content: flex-end;
          margin-right: 15px;
          margin-top: -45px;
        }
        .corpo-nav .corpo {
          width: 35px;
          height: 35px;
          border: 1px solid #2755b0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2755b0;
          cursor: pointer;
          transition: 0.3s;
        }
        .corpo-nav .corpo:hover {
          background-color: #2755b0;
          color: #fff;
        }
      `}</style>
    </section>
  {/* section8    */}
  <section className="upcoming pb-0 d-none d-lg-block d-md-block">
      <div className="container">
        {/* Header Row */}
        <div className="row d-flex justify-content-between pb-5">
          <div className="col-lg-9 col-md-9 col-6">
            <div className="sec-title">
              <h4>Domestic Plans</h4>
            </div>
          </div>
          <div className="col-lg-3 col-md-3 col-6">
            <div className="owl-carousel__nav best-deal-nav d-flex justify-content-end">
              <div
                className="best-deal owl-carousel__prev me-3"
                onClick={() => swiperRef.current?.slidePrev()}
                style={{ cursor: "pointer" }}
              >
                <i className="bi bi-chevron-left"></i>
              </div>
              <div
                className="best-deal owl-carousel__next"
                onClick={() => swiperRef.current?.slideNext()}
                style={{ cursor: "pointer" }}
              >
                <i className="bi bi-chevron-right"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Swiper Carousel */}
        <div className="inner-tour-sec">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={4}
            loop={true}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            breakpoints={{
              768: { slidesPerView: 2 },
              992: { slidesPerView: 4 },
            }}
          >
            {/* Slide 1 */}
            <SwiperSlide>
              <div className="inner-tour-card domestic-card">
                <div className="in-tour-head">
                  <div className="in-tour-img">
                    <img src="/assets/img/packages/1.webp" alt="Jim Corbett" />
                  </div>
                  <div className="top-badge">
                    <span className="featured-badge">Jungle Safari</span>
                  </div>
                </div>
                <div className="in-tour-body">
                  <h5>Jim Corbett</h5>
                  <div className="d-flex">
                    <div className="tour-connect">
                      <div className="tour-btnicon">
                        <i className="bi bi-telephone"></i>
                      </div>
                      <a href="#">Trip Details</a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 2 */}
            <SwiperSlide>
              <div className="inner-tour-card domestic-card">
                <div className="in-tour-head">
                  <div className="in-tour-img">
                    <img src="/assets/img/packages/1.webp" alt="Manali" />
                  </div>
                  <div className="top-badge">
                    <span className="featured-badge">Weekend Escape</span>
                  </div>
                </div>
                <div className="in-tour-body">
                  <h5>Manali</h5>
                  <div className="d-flex">
                    <div className="tour-connect">
                      <div className="tour-btnicon">
                        <i className="bi bi-telephone"></i>
                      </div>
                      <a href="#">Trip Details</a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 3 */}
            <SwiperSlide>
              <div className="inner-tour-card domestic-card">
                <div className="in-tour-head">
                  <div className="in-tour-img">
                    <img src="/assets/img/packages/1.webp" alt="Mukteshwar" />
                  </div>
                  <div className="top-badge">
                    <span className="featured-badge">Relaxing Retreat</span>
                  </div>
                </div>
                <div className="in-tour-body">
                  <h5>Mukteshwar</h5>
                  <div className="d-flex">
                    <div className="tour-connect">
                      <div className="tour-btnicon">
                        <i className="bi bi-telephone"></i>
                      </div>
                      <a href="#">Trip Details</a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 4 */}
            <SwiperSlide>
              <div className="inner-tour-card domestic-card">
                <div className="in-tour-head">
                  <div className="in-tour-img">
                    <img src="/assets/img/packages/1.webp" alt="Rishikesh" />
                  </div>
                  <div className="top-badge">
                    <span className="featured-badge">River Rafting</span>
                  </div>
                </div>
                <div className="in-tour-body">
                  <h5>Rishikesh</h5>
                  <div className="d-flex">
                    <div className="tour-connect">
                      <div className="tour-btnicon">
                        <i className="bi bi-telephone"></i>
                      </div>
                      <a href="#">Trip Details</a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
 </section>

 {/* section9  */}
 <section className="upcoming pb-0 d-none d-lg-block d-md-block">
      <div className="container">
        {/* Header Row */}
        <div className="row d-flex justify-content-between pb-5">
          <div className="col-lg-9 col-md-9 col-6">
            <div className="sec-title">
              <h4>International Plans</h4>
            </div>
          </div>
          <div className="col-lg-3 col-md-3 col-6">
            <div className="owl-carousel__nav best-deal-nav d-flex justify-content-end">
              <div
                className="best-deal owl-carousel__prev me-3"
                onClick={() => swiperRef.current?.slidePrev()}
                style={{ cursor: "pointer" }}
              >
                <i className="bi bi-chevron-left"></i>
              </div>
              <div
                className="best-deal owl-carousel__next"
                onClick={() => swiperRef.current?.slideNext()}
                style={{ cursor: "pointer" }}
              >
                <i className="bi bi-chevron-right"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Swiper Section */}
        <div className="inner-tour-sec">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={4}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            loop={true}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              992: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }}
          >
            {[
              { title: "Vietnam", badge: "Timeless Charm" },
              { title: "Thailand", badge: "Kickass Nightlife" },
              { title: "Bali", badge: "Beach Paradise" },
              { title: "Dubai", badge: "Architectural Wonders" },
            ].map((item, index) => (
              <SwiperSlide key={index}>
                <div className="inner-tour-card domestic-card">
                  <div className="in-tour-head">
                    <div className="in-tour-img">
                      <img
                        src="/assets/img/packages/1.webp"
                        alt={item.title}
                        className="img-fluid"
                      />
                    </div>
                    <div className="top-badge">
                      <span className="featured-badge">{item.badge}</span>
                    </div>
                  </div>
                  <div className="in-tour-body">
                    <h5>{item.title}</h5>
                    <div className="d-flex">
                      <div className="tour-connect">
                        <div className="tour-btnicon">
                          <i className="bi bi-telephone"></i>
                        </div>
                        <a href="#">Trip Details</a>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Internal CSS */}
      <style jsx>{`
        .inner-tour-img img {
          width: 100%;
          border-radius: 8px;
        }
        .featured-badge {
          background: #ff6600;
          color: #fff;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 12px;
        }
        .top-badge {
          position: absolute;
          top: 10px;
          left: 10px;
        }
        .tour-connect {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .tour-btnicon {
          color: #ff6600;
        }
      `}</style>
    </section>
    {/* section10  */}
     
    <section className="life-at-go4">
      <div className="container">
        {/* Section Title */}
        <div className="sec-title text-center">
          <h4>Wall of Memories : Faces & Places</h4>
        </div>

        {/* Image Grid */}
        <div className="row gy-4 gx-2 mt-4">
          {/* Column 1 */}
          <div className="col-lg-2 col-md-2 col-12">
            <div
              className="golife-pics long-vertical"
              style={{
                backgroundImage: "url('/assets/img/career/golife-1.webp')",
              }}
            ></div>
          </div>

          {/* Column 2 */}
          <div className="col-lg-4 col-md-4 col-12">
            <div
              className="golife-pics long-horizontal"
              style={{
                backgroundImage: "url('/assets/img/career/golife-2.webp')",
              }}
            ></div>

            <div className="row gy-1 mt-1 gx-2">
              <div className="col-lg-6 col-md-6 col-4">
                <div
                  className="golife-pics sq-pic"
                  style={{
                    backgroundImage: "url('/assets/img/career/golife-3.webp')",
                  }}
                ></div>
              </div>
              <div className="col-lg-6 col-md-6 col-8">
                <div
                  className="golife-pics sq-pic"
                  style={{
                    backgroundImage: "url('/assets/img/career/golife-4.webp')",
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Column 3 */}
          <div className="col-lg-2 col-md-2 col-6">
            <div
              className="golife-pics small-vertical"
              style={{
                backgroundImage: "url('/assets/img/career/golife-5.webp')",
              }}
            ></div>
            <div
              className="golife-pics sq-pic mt-2"
              style={{
                backgroundImage: "url('/assets/img/career/golife-6.webp')",
              }}
            ></div>
          </div>

          {/* Column 4 */}
          <div className="col-lg-4 col-md-4 col-6">
            <div
              className="golife-pics big-square"
              style={{
                backgroundImage: "url('/assets/img/career/golife-7.webp')",
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Inline Styling (Optional) */}
      <style jsx>{`
        .golife-pics {
          background-size: cover;
          background-position: top;
          background-repeat: no-repeat;
          border-radius: 8px;
          object-fit: cover;
        }
        .long-vertical {
          height: 300px;
        }
        .long-horizontal {
          height: 200px;
        }
        .sq-pic {
          height: 150px;
        }
        .small-vertical {
          height: 250px;
        }
        .big-square {
          height: 420px;
        }
      `}</style>
    </section>
    {/* section11 */}
     <section className="cta-div pt-1 second-div">
      <div className="container">
        <div className="inner-cta div-border">
          <div className="row">
            {/* Left Text Section */}
            <div className="col-md-6 inner-cta-left">
              <h5>Let's plan your next trip</h5>
              <p>Make your move, fill out your details now!</p>
            </div>

            {/* Right Form Section */}
            <div className="col-md-6">
              <form className="cta-form">
                <div className="row">
                  <div className="col-md-6 col-12">
                    <div className="input-div">
                      <div className="input-icon">
                        <i className="bi bi-person-fill"></i>
                      </div>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Enter Full Name"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6 col-12">
                    <div className="input-div">
                      <div className="input-icon">
                        <i className="bi bi-envelope-fill"></i>
                      </div>
                      <input
                        className="form-control"
                        type="email"
                        placeholder="Enter Email ID"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-4 col-12">
                    <div className="input-div">
                      <div className="input-icon">
                        <i className="bi bi-telephone-fill"></i>
                      </div>
                      <input
                        className="form-control"
                        type="tel"
                        placeholder="Enter Mobile No."
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-4 col-6">
                    <div className="select-div">
                      <div className="select-icon">
                        <i className="bi bi-chevron-down"></i>
                      </div>
                      <select className="form-select" required>
                        <option>Travellers Count</option>
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                      </select>
                    </div>
                  </div>

                  <div className="col-md-4 col-6">
                    <div className="select-div">
                      <div className="select-icon">
                        <i className="bi bi-chevron-down"></i>
                      </div>
                      <select className="form-select" required>
                        <option>Travel Month</option>
                        <option>January</option>
                        <option>February</option>
                        <option>March</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="input-div">
                    <div className="input-icon">
                      <i className="bi bi-chat-dots-fill"></i>
                    </div>
                    <textarea
                      className="form-control"
                      placeholder="Destination / Message (Optional)"
                      rows="3"
                    ></textarea>
                  </div>
                </div>

                <div className="col-md-12 d-flex justify-content-center">
                  <button className="cta-submit-btn" type="submit">
                    Enquire Now
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="cta-botm col-md-12">
            <ul>
              <li>
                <i className="bi bi-check2-circle"></i> 100% Privacy Guaranteed
              </li>
              <li>
                <i className="bi bi-check2-circle"></i> No Spam Calls/Messages
              </li>
              <li>
                <i className="bi bi-check2-circle"></i> Quick Response within 24 hrs
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    {/* section12  */}
    <section className="brands p-0">
      <div className="container">
        <div className="sec-title text-center">
          <h4>Recognitions & Collaborations</h4>
        </div>

        <div className="brands-sec">
          {/* Row 1 */}
          <div className="marquee">
            <div className="marquee--inner">
              {Array(3)
                .fill([
                  "1.webp",
                  "2.webp",
                  "3.webp",
                  "4.webp",
                  "5.webp",
                ])
                .flat()
                .map((img, index) => (
                  <span key={`brand-row1-${index}`}>
                    <div className="news-div">
                      <Image
                        src={`/assets/img/brands/${img}`}
                        alt="brand logo"
                        width={150}
                        height={100}
                      />
                    </div>
                  </span>
                ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="marquee--inner">
            {Array(3)
              .fill([
                "6.webp",
                "7.webp",
                "8.webp",
                "9.webp",
                "10.webp",
                "11.webp",
              ])
              .flat()
              .map((img, index) => (
                <span key={`brand-row2-${index}`}>
                  <div className="news-div">
                    <Image
                      src={`/assets/img/brands/${img}`}
                      alt="brand logo"
                      width={150}
                      height={100}
                    />
                  </div>
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* Add styles below */}
      <style jsx>{`
        .brands {
          background: #fff;
          overflow: hidden;
        }

        .marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
          margin-bottom: 1.5rem;
        }

        .marquee--inner {
          display: flex;
          animation: scroll-left 25s linear infinite;
          white-space: nowrap;
        }

        .news-div {
          display: inline-block;
          margin: 0 25px;
        }

        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .sec-title h4 {
          font-size: 1.8rem;
          font-weight: 600;
          margin-bottom: 2rem;
        }
      `}</style>
    </section>
    {/* secion12  */}
    <section className="go-about">
        <div className="container">
          <div className="go-about-sec div-border">
            <div className="sec-title text-center">
              <h4>About Corporate Tours by Go4Explore</h4>
            </div>
            <p>
              Escape the urban madness and soak in the charm of the Himalayas
              with Go4Explore’s best-suited Spiti Valley Tour Packages to explore
              one of the most stunning regions nestled in the mighty Himalayas.
              With 7 years of experience, our travel experts leave no stone
              unturned in curating memorable Spiti...
            </p>

            {/* View More Section */}
            <details>
              <summary className="view-more-tag">
                <span id="open">
                  View More <i className="bi bi-chevron-down"></i>
                </span>{" "}
                <span id="close">close</span>
              </summary>
              <h4>Lorem ipsum dolor sit amet</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="faq">
        <div className="container">
          <div className="sec-title text-center">
            <h4>Go4Explore Corporate Tours FAQs</h4>
          </div>

          <div className="mt-4 gy-3">
            <div className="faq-list">
              <div className="accordion" id="accordionExample">
                {/* FAQ Item 1 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      I am a solo traveller, can I join the group trips?
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      This is the first item’s accordion body. It is shown by
                      default, until the collapse plugin adds the appropriate
                      classes that we use to style each element. These classes
                      control the overall appearance, as well as the showing and
                      hiding via CSS transitions.
                    </div>
                  </div>
                </div>

                {/* FAQ Item 2 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                      aria-expanded="false"
                      aria-controls="collapseTwo"
                    >
                      I want to book a trip but how can I trust Go4Explore
                      before paying?
                    </button>
                  </h2>
                  <div
                    id="collapseTwo"
                    className="accordion-collapse collapse show"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      Go4Explore is a registered travel company under the name
                      <strong> Wander N Explore Pvt. Ltd.</strong> and an MSME
                      registered organization. You can verify the same on the
                      official MSME government website. We have been operational
                      for more than 5 years and thus have a strong backend and
                      ground team to provide a hassle-free and amazing travel
                      experience.
                    </div>
                  </div>
                </div>

                {/* FAQ Item 3 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                      aria-controls="collapseThree"
                    >
                      Is it safe for solo female travellers to join a group trip
                      consisting of strangers?
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      Safety is our top priority. We ensure all participants are
                      verified and maintain respectful group dynamics. Our
                      experienced trip leaders and on-ground staff are trained
                      to assist and support solo female travellers at all times.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* View More Link */}
          <div className="view-more-tag col-md-12 d-flex justify-content-center pt-4">
            <a href="#">
              View More <i className="bi bi-chevron-down"></i>
            </a>
          </div>
        </div>
      </section>
      <Footer />



  </>
  );
};

export default InnerBanner;
