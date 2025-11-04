"use client"
import { useRef } from 'react'
import Header from '@/_components/Header'
import React from 'react'
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/autoplay";
import { Navigation, Autoplay } from "swiper/modules";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "swiper/css";
import "swiper/css/navigation";
import Footer from '../Footer/page';


const page = () => {

const prevRef = useRef(null);
const nextRef = useRef(null);

  const deals = [
    {
      img: "/assets/img/packages/1.webp",
      title: "Leh Ladakh with Turtuk - Backpacking & Bike Trip",
      discount: "₹3000 OFF",
      duration: "5N/6D",
      price: "₹20,000",
      oldPrice: "₹25,000",
    },
    {
      img: "/assets/img/packages/1.webp",
      title: "Spiti Valley – Himalayan Adventure",
      discount: "₹2500 OFF",
      duration: "6N/7D",
      price: "₹22,499",
      oldPrice: "₹25,000",
    },
    {
      img: "/assets/img/packages/1.webp",
      title: "Kedarkantha Trek – Snow Adventure",
      discount: "₹2000 OFF",
      duration: "4N/5D",
      price: "₹14,999",
      oldPrice: "₹17,000",
    },
    {
      img: "/assets/img/packages/1.webp",
      title: "Manali Getaway – Backpacker Special",
      discount: "₹1500 OFF",
      duration: "3N/4D",
      price: "₹9,999",
      oldPrice: "₹11,499",
    },
  ];
   const exploreItems = [
    {
      img: "/assets/img/explore/1.webp",
      title: "Key Monastery",
      desc: "If you are planning a Spiti Valley trip, we recommend that you visit the Key Monastery. Key Monastery is the biggest monastery and a prominent religious training center for lamas in Spiti Valley.",
    },
    {
      img: "/assets/img/explore/2.webp",
      title: "Nako Lake",
      desc: "If you are planning a Spiti Valley trip, we recommend that you visit the Key Monastery. Key Monastery is the biggest monastery and a prominent religious training center for lamas in Spiti Valley.",
    },
    {
      img: "/assets/img/explore/1.webp",
      title: "Langza Village",
      desc: "If you are planning a Spiti Valley trip, we recommend that you visit the Key Monastery. Key Monastery is the biggest monastery and a prominent religious training center for lamas in Spiti Valley.",
    },
    {
      img: "/assets/img/explore/2.webp",
      title: "Tabo Monastery",
      desc: "If you are planning a Spiti Valley trip, we recommend that you visit the Key Monastery. Key Monastery is the biggest monastery and a prominent religious training center for lamas in Spiti Valley.",
    },
    {
      img: "/assets/img/explore/1.webp",
      title: "Chandratal",
      desc: "If you are planning a Spiti Valley trip, we recommend that you visit the Key Monastery. Key Monastery is the biggest monastery and a prominent religious training center for lamas in Spiti Valley.",
    },
    {
      img: "/assets/img/explore/2.webp",
      title: "Chicham Bridge",
      desc: "If you are planning a Spiti Valley trip, we recommend that you visit the Key Monastery. Key Monastery is the biggest monastery and a prominent religious training center for lamas in Spiti Valley.",
    },
  ];
 const blogs = [
    {
      img: "/assets/img/blog/1.webp",
      title: "What makes Udaipur the most Instagramable city of Rajast...",
      date: "Published on 20 Feb, 2024",
    },
    {
      img: "/assets/img/blog/2.webp",
      title: "Top Haunted Places in Himachal Pradesh You must...",
      date: "Published on 20 Feb, 2024",
    },
    {
      img: "/assets/img/blog/3.webp",
      title: "Experience the beauty of Andamans: top beaches and...",
      date: "Published on 20 Feb, 2024",
    },
    {
      img: "/assets/img/blog/4.webp",
      title: "A day in Kaza: best spots for cafe hopping in Spiti Valley...",
      date: "Published on 20 Feb, 2024",
    },
  ];
    const features = [
    {
      img: "/assets/img/why/1.png",
      title: "Handpicked Stays with Friendly Hosts",
      text: "All our accommodations are verified, pre-checked for quality and hygiene.",
    },
    {
      img: "/assets/img/why/2.png",
      title: "2500+ Trips Hosted PAN India & Abroad",
      text: "From group trips to custom tours exploring diverse landscapes, cultures & lots more.",
    },
    {
      img: "/assets/img/why/3.png",
      title: "Solo Travel Friendly Trips for All",
      text: "We provide absolutely safe and comfortable environment for solo travellers.",
    },
    {
      img: "/assets/img/why/4.png",
      title: "Trip Itineraries Curated with Love",
      text: "Trip plans handcrafted by destination experts for hassle-free travel experience.",
    },
    {
      img: "/assets/img/why/5.png",
      title: "Rated 4.8 Stars on Google Reviews",
      text: "Our growth lies in the memorable travel experiences we provide to our travellers.",
    },
    {
      img: "/assets/img/why/6.png",
      title: "Solo Travel Friendly Trips for All",
      text: "We provide absolutely safe and comfortable environment for solo travellers.",
    },
    {
      img: "/assets/img/why/7.png",
      title: "Trip Itineraries Curated with Love",
      text: "Trip plans handcrafted by destination experts for hassle-free travel experience.",
    },
    {
      img: "/assets/img/why/8.png",
      title: "2500+ Trips Hosted PAN India & Abroad",
      text: "Being in Tourism industry for last 8 years, we put our heart in planning your trips.",
    },
    {
      img: "/assets/img/why/9.png",
      title: "Solo Travel Friendly Trips for All",
      text: "We provide absolutely safe and comfortable environment for solo travellers.",
    },
  ];
  return (
    <>
      <Header />
{/* section1  */}
     <section className="inner-banner">
  {/* Swiper Banner Slider */}
  <Swiper
    modules={[Autoplay]}
    autoplay={{ delay: 3000, disableOnInteraction: false }}
    loop={true}
    className="banner-slider"
  >
    <SwiperSlide>
      <div className="inner-banner-box">
        <div className="inner-ban-pic">
          <Image
            src="/assets/img/banner/inner-1.webp"
            alt="slide 1"
            width={1920}
            height={800}
            priority
          />
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="inner-banner-box">
        <div className="inner-ban-pic">
          <Image
            src="/assets/img/banner/inner-2.webp"
            alt="slide 2"
            width={1920}
            height={800}
            priority
          />
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="inner-banner-box">
        <div className="inner-ban-pic">
          <Image
            src="/assets/img/banner/inner-3.webp"
            alt="slide 3"
            width={1920}
            height={800}
            priority
          />
        </div>
      </div>
    </SwiperSlide>
  </Swiper>

  {/* Fixed Text Overlay */}
  <div className="inner-fixed-text">
    <div className="new-container">
      <div className="banner-tour">
        <h1>Spiti Valley Tour Packages</h1>
        <p>
          Embark on a Himalayan Adventures: Explore Spiti Valley with Go4Explore
        </p>
      </div>
      <div className="banner-btn">
        <p>
          Starting Price:<span> ₹ 17,999 per person</span>
        </p>
        <a href="#">Request Callback</a>
      </div>
    </div>
  </div>

  {/* Internal CSS */}
  <style jsx>{`
    .inner-banner {
      position: relative;
      width: 100%;
      overflow: hidden;
      margin-top: 130px;
      margin-right: 40px;
    }

    .inner-ban-pic img {
      width: 100%;
      height: 80vh;
      object-fit: cover;
    }

    .inner-fixed-text {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      background: rgba(0, 0, 0, 0.35);
      color: #fff;
      z-index: 5;
      padding-left: 10px; /* Added left offset */
    }

    .new-container {
      max-width: 1200px;
      margin: 0;
      padding: 20px 10px;
    }

    .banner-tour h1 {
      font-size: 48px;
      font-weight: 700;
      margin-bottom: 10px;
      color: #fff;
      line-height: 1.2;
    }

    .banner-tour p {
      font-size: 18px;
      margin-bottom: 25px;
      color: #f8f9fa;
    }

    .banner-btn p {
      font-size: 18px;
      margin-bottom: 10px;
    }

    .banner-btn span {
      font-weight: 600;
      color: #ffc107;
    }

    .banner-btn a {
      display: inline-block;
      background: #ff6600;
      color: #fff;
      padding: 12px 28px;
      border-radius: 5px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .banner-btn a:hover {
      background: #e55b00;
    }

    @media (max-width: 992px) {
      .banner-tour h1 {
        font-size: 32px;
      }
      .inner-ban-pic img {
        height: 60vh;
      }
    }

    @media (max-width: 576px) {
      .inner-fixed-text {
        justify-content: center;
        text-align: center;
        padding-left: 0; /* reset for mobile */
      }

      .banner-tour h1 {
        font-size: 24px;
      }

      .banner-tour p {
        font-size: 15px;
      }

      .banner-btn a {
        padding: 9px 20px;
        font-size: 14px;
      }
    }
  `}</style>
</section>

      {/* section2  */}
        
    <div className="d-flex flex-column">
      {/* Desktop Section */}
      <section className="upcoming d-none d-lg-block d-md-block first-div">
        <div className="container">
          <div className="row d-flex justify-content-between">
            <div className="col-lg-10 col-md-10 col-12">
              <div className="sec-title">
                <h4>Upcoming Trips</h4>
                <div className="month-btns">
                  <ul>
                    <li><a href="#" className="month-btn">June 2024</a></li>
                    <li><a href="#" className="month-btn">July 2024</a></li>
                    <li><a href="#" className="month-btn">Aug 2024</a></li>
                    <li><a href="#" className="month-btn">Sept 2024</a></li>
                    <li><a href="#" className="month-btn">Oct 2024</a></li>
                    <li><a href="#" className="month-btn">Nov 2024</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-2 col-12 d-flex align-items-center justify-content-end">
              <a href="#" className="more-month">
                <i className="bi bi-arrow-up-right-circle"></i> View More
              </a>
            </div>
          </div>

          {/* Featured Tours Section */}
          <div className="featured-tours mt-5">
            <div className="row gy-4">
              {[1, 2, 3, 4, 1, 2, 3, 4].map((num, index) => (
                <div key={index} className="col-xl-3 col-lg-4 col-md-6">
                  <div className="destination-card">
                    <div className="destination-overlay">
                      <Image
                        src={`/assets/img/packages/${num}.webp`}
                        alt="Mountain Adventure"
                        className="img-fluid"
                        width={400}
                        height={300}
                        loading="lazy"
                      />
                      <div className="badge-container">
                        <span className="featured-badge">Discount: ₹3000 OFF</span>
                        <span className="price-tag">5N/6D</span>
                      </div>
                      <div className={`card-details ${index % 3 === 0 ? "bg-brown" : index % 3 === 1 ? "bg-mustard" : "bg-blue"}`}>
                        <h5>Leh Ladakh with Turtuk - Backpacking &amp; Bike Trip</h5>
                        <div className="d-flex justify-content-between">
                          <div className="tour-pricing">
                            <span className="price">₹ 20,000</span>
                            <span className="per">₹ 25,000</span>
                            <em className="d-block">per person</em>
                          </div>
                          <div className="tour-connect">
                            <div className="tour-btnicon"><i className="bi bi-telephone"></i></div>
                            <a href="#">Trip Details</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Section */}
      <section className="upcoming d-xl-none d-md-none d-sm-block mob-upcoming first-div">
        <div className="container">
          <div className="sec-title mb-3">
            <h4>Bestsellers : Top Picks</h4>
          </div>

          {/* Mobile Month Carousel */}
          <div id="mob-upcoming-month" className="owl-carousel owl-theme mob-upcoming-month">
            {["June 2024", "July 2024", "Aug 2024", "Sept 2024", "Oct 2024", "Nov 2024", "Dec 2024", "Jan 2025"].map((month, i) => (
              <div key={i} className="item">
                <a href="#" className="month-btn">{month}</a>
              </div>
            ))}
          </div>

          {/* Mobile Featured Tours */}
          <div className="featured-tours mt-5">
            <div id="mob-upcoming-carousel" className="owl-carousel owl-theme mob-upcoming-slider">
              {[1, 2, 3, 4, 1, 2].map((num, index) => (
                <div key={index} className="item">
                  <div className="destination-card">
                    <div className="destination-overlay">
                      <Image
                        src={`/assets/img/packages/${num}.webp`}
                        alt="Mountain Adventure"
                        className="img-fluid"
                        width={400}
                        height={300}
                        loading="lazy"
                      />
                      <div className="badge-container">
                        <span className="featured-badge">Discount: ₹3000 OFF</span>
                        <span className="price-tag">5N/6D</span>
                      </div>
                      <div className={`card-details ${index % 3 === 0 ? "bg-brown" : index % 3 === 1 ? "bg-mustard" : "bg-blue"}`}>
                        <h5>Leh Ladakh with Turtuk - Backpacking &amp; Bike Trip</h5>
                        <div className="d-flex justify-content-between">
                          <div className="tour-pricing">
                            <span className="price">₹ 20,000</span>
                            <span className="per">₹ 25,000</span>
                            <em className="d-block">per person</em>
                          </div>
                          <div className="tour-connect">
                            <div className="tour-btnicon"><i className="bi bi-telephone"></i></div>
                            <a href="#">Trip Details</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex align-items-center justify-content-center mt-4">
              <a href="#" className="more-month">
                <i className="bi bi-arrow-up-right-circle"></i> Explore More Packages
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-div pt-1 second-div">
        <div className="container">
          <div className="inner-cta div-border">
            <div className="row">
              <div className="col-md-6 inner-cta-left">
                <h5>Let's plan your next trip</h5>
                <p>Make your move, fill out your details now!</p>
              </div>
              <div className="col-md-6">
                <form className="cta-form">
                  <div className="row">
                    <div className="col-md-6 col-12">
                      <div className="input-div">
                        <div className="input-icon"><i className="bi bi-person-fill"></i></div>
                        <input className="form-control" type="text" placeholder="Enter Full Name" />
                      </div>
                    </div>
                    <div className="col-md-6 col-12">
                      <div className="input-div">
                        <div className="input-icon"><i className="bi bi-envelope-fill"></i></div>
                        <input className="form-control" type="email" placeholder="Enter Email ID" />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-4 col-12">
                      <div className="input-div">
                        <div className="input-icon"><i className="bi bi-telephone-fill"></i></div>
                        <input className="form-control" type="tel" placeholder="Enter Mobile No." />
                      </div>
                    </div>
                    <div className="col-md-4 col-6">
                      <div className="select-div">
                        <div className="select-icon"><i className="bi bi-chevron-down"></i></div>
                        <select className="form-select">
                          <option>Travellers Count</option>
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4 col-6">
                      <div className="select-div">
                        <div className="select-icon"><i className="bi bi-chevron-down"></i></div>
                        <select className="form-select">
                          <option>Travel Month</option>
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="input-div">
                      <div className="input-icon"><i className="bi bi-chat-dots-fill"></i></div>
                      <textarea className="form-control" placeholder="Destination / Message (Optional)"></textarea>
                    </div>
                  </div>
                  <div className="col-md-12 d-flex justify-content-center">
                    <button className="cta-submit-btn" type="submit">Enquire Now</button>
                  </div>
                </form>
              </div>
            </div>
            <div className="cta-botm col-md-12">
              <ul>
                <li><i className="bi bi-check2-circle"></i> 100% Privacy Guaranteed</li>
                <li><i className="bi bi-check2-circle"></i> No Spam Calls/Messages</li>
                <li><i className="bi bi-check2-circle"></i> Quick Response within 24 hrs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
    {/* section3  */}
<section className="upcoming pt-0 d-none d-lg-block d-md-block">
  <div className="container">
    {/* Header Row */}
    <div className="row d-flex justify-content-between pb-5">
      <div className="col-lg-9 col-md-9 col-6">
        <div className="sec-title">
          <h4>Best Deals</h4>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-6">
        <div className="carousel-nav">
          <div ref={prevRef} className="carousel-prev">
            <i className="bi bi-chevron-left"></i>
          </div>
          <div ref={nextRef} className="carousel-next">
            <i className="bi bi-chevron-right"></i>
          </div>
        </div>
      </div>
    </div>

    {/* Swiper Slider */}
    <Swiper
      modules={[Navigation, Autoplay]}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      loop={true}
      spaceBetween={20}
      slidesPerView={4}
      navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
      onBeforeInit={(swiper) => {
        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;
      }}
      breakpoints={{
        320: { slidesPerView: 1.1 },
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 4 },
      }}
      className="best-deal-slider"
    >
      {deals.map((deal, index) => (
        <SwiperSlide key={index}>
          <div className="inner-tour-card">
            <div className="in-tour-head">
              <div className="in-tour-img">
                <Image
                  src={deal.img}
                  alt={deal.title}
                  width={400}
                  height={250}
                />
              </div>
              <div className="top-badge">
                <span className="featured-badge">
                  Discount: {deal.discount}
                </span>
              </div>
              <div className="botm-badge">
                <span className="price-tag">{deal.duration}</span>
              </div>
            </div>
            <div className="in-tour-body">
              <h5>{deal.title}</h5>
              <div className="d-flex justify-content-between align-items-center">
                <div className="tour-pricing">
                  <span className="price">{deal.price}</span>{" "}
                  <span className="per">{deal.oldPrice}</span>
                  <em className="d-block">per person</em>
                </div>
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

  {/* Internal CSS */}
  <style jsx>{`
    .sec-title h4 {
      font-weight: 700;
      font-size: 28px;
      color: #2755b0; /* heading color updated */
    }

    .carousel-nav {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }

    .carousel-prev,
    .carousel-next {
      width: 40px;
      height: 40px;
      border: 1px solid #2755b0;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      background: #2755b0;
      color: #fff;
    }

    .inner-tour-card {
      background: #fff;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }

    .inner-tour-card:hover {
      transform: translateY(-5px);
    }

    .in-tour-img img {
      width: 100%;
      height: 250px;
      object-fit: cover;
    }

    .top-badge,
    .botm-badge {
      position: absolute;
      left: 15px;
      color: #fff;
      padding: 5px 10px;
      border-radius: 5px;
      font-size: 13px;
    }

    .top-badge {
      top: 15px;
    }

    .botm-badge {
      bottom: 15px;
    }

    .featured-badge {
      color: #fff;
      font-weight: 600;
    }

    .price-tag {
      font-weight: 600;
    }

    .in-tour-body {
      padding: 20px;
    }

    .in-tour-body h5 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 10px;
    }

    .tour-pricing .price {
      color: #000;
      font-weight: 700;
      font-size: 18px;
    }

    .tour-pricing .per {
      margin-left: 8px;
      color: #999;
    }

    /* ✅ Phone Icon Style */
    .tour-btnicon {
      background: #fff; /* white background */
      color: #2755b0; /* blue icon */
      border-radius: 50%;
      padding: 7px;
      margin-right: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      font-size: 16px;
      border: 1px solid #2755b0;
    }

    .tour-btnicon i {
      color: #2755b0;
      transition: all 0.3s ease;
    }

    .tour-btnicon:hover {
      background: #2755b0;
    }

    .tour-btnicon:hover i {
      color: #fff;
    }

    /* ✅ Trip Details Link */
    .tour-connect a {
      color: #fff;
      font-weight: 600;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .tour-connect a:hover {
      color: #2755b0;
    }
  `}</style>
</section>

{/* section 4 */}
    <section className="explore pt-0 d-none d-lg-block d-md-block">
      <div className="container">
        <div className="sec-title">
          <h4>Explore Spiti Valley</h4>
        </div>

        <div className="row gy-4 mt-3">
          {exploreItems.map((item, index) => (
            <div className="col-lg-4 col-md-6 col-6" key={index}>
              <div className="explore-card">
                <div className="explore-pic">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={400}
                    height={300}
                    className="img-fluid"
                  />
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="view-more-tag col-md-12 d-flex justify-content-center pt-4">
          <a href="#">
            View More <i className="bi bi-chevron-down"></i>
          </a>
        </div>
      </div>

      {/* Internal CSS */}
      <style jsx>{`
        .sec-title h4 {
          font-weight: 700;
          font-size: 28px;
          color: #2755b0;
        }

        .explore-card {
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
          padding: 15px;
          transition: all 0.3s ease;
          height: 100%;
        }

        .explore-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
        }

        .explore-pic {
          border-radius: 10px;
          overflow: hidden;
        }

        .explore-pic img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          border-radius: 10px;
        }

        .explore-card h4 {
          margin-top: 15px;
          font-size: 18px;
          font-weight: 600;
          color: #000;
        }

        .explore-card p {
          font-size: 14px;
          color: #555;
          margin-top: 10px;
          text-align: justify;
        }

        .view-more-tag a {
          color: #2755b0;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .view-more-tag a:hover {
          color: #000;
        }
      `}</style>
    </section>

{/* section5  */}
 
    <section className="go-about p-1">
      <div className="container">
        <div className="go-about-sec div-border">
          <div className="sec-title text-center">
            <h4>About Spiti Valley Tour Packages</h4>
          </div>

          <p>
            Go4explore takes pride in curating meticulous tour packages that
            ensure a thrilling and serene experience. We believe that travelling
            evolves you, the adventure transforms you and the journey traverses
            through every sense to form the tapestry...
          </p>

          <details>
            <summary className="view-more-tag">
              <span id="open">
                View More <i className="bi bi-chevron-down"></i>
              </span>
              <span id="close">Close</span>
            </summary>

            <h4>Lorem ipsum dolor sit amet</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </details>
        </div>
      </div>

      {/* Internal CSS */}
      <style jsx>{`
        .go-about {
          background: #fff;
        }

        .go-about-sec {
          padding: 30px;
          border-radius: 10px;
          background: #f9f9f9;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        .div-border {
          border: 1px solid #e0e0e0;
        }

        .sec-title h4 {
          font-weight: 700;
          font-size: 28px;
          color: #2755b0;
          margin-bottom: 20px;
        }

        p {
          color: #555;
          font-size: 15px;
          line-height: 1.7;
          text-align: justify;
        }

        details {
          margin-top: 15px;
        }

        summary {
          list-style: none;
          cursor: pointer;
          font-weight: 600;
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          color: #2755b0;
          transition: color 0.3s ease;
        }

        summary:hover {
          color: #000;
        }

        #close {
          display: none;
          color: #2755b0;
          font-weight: 600;
        }

        details[open] #open {
          display: none;
        }

        details[open] #close {
          display: inline;
        }

        details h4 {
          margin-top: 15px;
          font-size: 18px;
          font-weight: 600;
          color: #000;
        }

        details p {
          margin-top: 10px;
          color: #555;
        }

        @media (max-width: 768px) {
          .go-about-sec {
            padding: 20px;
          }
          .sec-title h4 {
            font-size: 22px;
          }
        }
      `}</style>
    </section>
    {/* section6  */}
      <section id="faq" className="faq">
      <div className="container">
        <div className="sec-title text-center">
          <h4>FAQs: Spiti Valley Tour Packages</h4>
        </div>

        <div className="mt-4 gy-3">
          <div className="faq-list">
            <div className="accordion" id="accordionExample">
              {/* Accordion Item 1 */}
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
                    hiding via CSS transitions. You can modify any of this with
                    custom CSS or overriding our default variables. It’s also
                    worth noting that just about any HTML can go within the
                    accordion-body, though the transition does limit overflow.
                  </div>
                </div>
              </div>

              {/* Accordion Item 2 */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                    aria-expanded="false"
                    aria-controls="collapseTwo"
                  >
                    I want to book a trip but how can I trust Go4Explore before
                    paying?
                  </button>
                </h2>
                <div
                  id="collapseTwo"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Go4Explore is a registered travel company under the name
                    Wander N Explore Pvt. Ltd. and a MSME registered
                    organization. You can simply have a look about the same on
                    the official MSME government website. We have been
                    operational for more than 5 years and thus have a strong
                    backend and ground team to provide a hassle-free and amazing
                    travel experience.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="view-more-tag col-md-12 d-flex justify-content-center pt-4">
          <a href="#">
            View More <i className="bi bi-chevron-down"></i>
          </a>
        </div>
      </div>

      {/* Internal CSS */}
      <style jsx>{`
        .faq {
          background: #fff;
          padding: 50px 0;
        }

        .sec-title h4 {
          font-size: 28px;
          font-weight: 700;
          color: #2755b0;
          margin-bottom: 25px;
        }

        .accordion-item {
          border: 1px solid #ddd;
          border-radius: 8px;
          margin-bottom: 12px;
          overflow: hidden;
        }

        .accordion-button {
          background-color: #f8f9fa;
          color: #000;
          font-weight: 600;
          font-size: 16px;
          padding: 15px 20px;
          transition: all 0.3s ease;
        }

        .accordion-button:focus {
          box-shadow: none;
          outline: none;
        }

        .accordion-button:not(.collapsed) {
          background-color: #2755b0;
          color: #fff;
        }

        .accordion-body {
          background-color: #fff;
          color: #555;
          font-size: 15px;
          line-height: 1.7;
          padding: 20px;
          text-align: justify;
        }

        .view-more-tag a {
          color: #2755b0;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .view-more-tag a:hover {
          color: #000;
        }

        @media (max-width: 768px) {
          .sec-title h4 {
            font-size: 22px;
          }
          .accordion-button {
            font-size: 15px;
          }
        }
      `}</style>
    </section>
    {/* section 7  */}
   <section className="top-blogs d-none d-md-block pt-0">
  <div className="container">
    {/* Header */}
    <div className="row d-flex justify-content-between align-items-center">
      <div className="col-lg-10 col-md-10 col-6">
        <div className="sec-title">
          <h4>Related Blogs to Spiti Valley</h4>
        </div>
      </div>
      <div className="col-lg-2 col-md-2 col-6 d-flex align-items-center justify-content-end">
        <a href="#" className="more-month">
          <i className="bi bi-arrow-up-right-circle"></i> View More
        </a>
      </div>
    </div>

    {/* Blog Cards */}
    <div className="row mt-5">
      {blogs.map((blog, index) => (
        <div className="col-lg-3 col-md-6" key={index}>
          <div className="blog-card">
            <div className="blog-pic">
              <Image
                src={blog.img}
                alt="blog"
                width={400}
                height={260}
                className="img-fluid"
              />
              <div className="inter-icon">
                <i className="bi bi-arrow-right-short"></i>
              </div>
            </div>
            <div className="blog-text">
              <h5>{blog.title}</h5>
              <p>{blog.date}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Inline CSS */}
  <style jsx>{`
    .sec-title h4 {
      color: #2755b0;
      font-weight: 600;
    }
    .more-month {
      color: #2755b0;
      font-weight: 500;
      text-decoration: none;
      transition: 0.3s;
    }
    .more-month:hover {
      color: #000;
    }

    .blog-card {
      position: relative;
      overflow: hidden;
      border-radius: 10px;
      transition: transform 0.3s ease;
    }
    .blog-card:hover {
      transform: translateY(-5px);
    }

    .blog-pic {
      position: relative;
    }

    /* Centered Circular Icon */
    .inter-icon {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 38px;
      height: 38px;
      background: #2755b0;
      color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      transition: all 0.3s ease;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
    }

    /* Hover Effect */
    .blog-card:hover .inter-icon {
      background: #fff;
      color: #2755b0;
     
    }

    .blog-text {
      margin-top: 10px;
    }

    .blog-text h5 {
      font-size: 15px;
      color: #333;
      font-weight: 500;
      line-height: 1.4;
    }

    .blog-text p {
      font-size: 13px;
      color: #777;
    }
  `}</style>
</section>
{/* section8  */}
 <section className="news p-1">
      <div className="container">
        <div className="news-sec">
          <div className="row d-flex justify-content-between">
            {/* Left Heading */}
            <div className="col-lg-2 col-md-2 col-12">
              <div className="sec-title">
                <h4>As Seen On</h4>
                <p>Featured in News</p>
              </div>
            </div>

            {/* Right Scrolling Logos */}
            <div className="col-lg-10 col-md-10 col-12" style={{ overflow: "hidden" }}>
              <div className="marquee">
                <div className="marquee--inner">
                  {[...Array(2)].map((_, i) => (
                    <span key={i}>
                      <div className="d-flex">
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <div className="news-div" key={num}>
                            <Image
                              src={`/assets/img/news/${num}.webp`}
                              alt={`news feed ${num}`}
                              width={120}
                              height={60}
                              priority
                            />
                          </div>
                        ))}
                      </div>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Internal CSS */}
      <style jsx>{`
        .marquee {
          display: flex;
          white-space: nowrap;
          overflow: hidden;
          position: relative;
        }

        .marquee--inner {
          display: flex;
          animation: scroll 20s linear infinite;
        }

        .news-div {
          display: inline-block;
          padding: 0 20px;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .sec-title h4 {
          font-weight: 600;
          font-size: 20px;
          margin-bottom: 5px;
        }

        .sec-title p {
          color: #555;
          font-size: 14px;
          margin: 0;
        }
      `}</style>
    </section>
    {/* section 9  */}
    <section className="why d-none d-md-block d-lg-block">
      <div className="container">
        {/* Section Title */}
        <div className="sec-title text-center">
          <h4>Why Choose Go4Explore?</h4>
        </div>

        {/* Feature Grid */}
        <div className="row g-4 mt-5">
          {features.map((feature, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="feature-item text-start">
                <div className="feature-icon">
                  <Image
                    src={feature.img}
                    alt={feature.title}
                    width={70}
                    height={70}
                    className="img-fluid"
                  />
                </div>
                <h5>{feature.title}</h5>
                <p>{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Internal Styling */}
      <style jsx>{`
        .why {
          padding: 50px 0;
        }
        .sec-title h4 {
          font-weight: 600;
          font-size: 28px;
          margin-bottom: 10px;
        }
        .feature-item {
          background: #fff;
          border-radius: 12px;
          padding: 25px;
        //   box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          height: 100%;
        }
        .feature-item:hover {
          transform: translateY(-5px);
        //   box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
        }
        .feature-icon {
          margin-bottom: 15px;
        }
        .feature-item h5 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 8px;
          color: #222;
        }
        .feature-item p {
          font-size: 15px;
          color: #666;
          margin: 0;
        }
      `}</style>
    </section>
    <Footer />

    </>
  );
};

export default page;
