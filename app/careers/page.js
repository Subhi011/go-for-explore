"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Header from "@/_components/Header";

const CareerBanner = () => {
  const [activeCategory, setActiveCategory] = useState("Sales");
  const [activeJob, setActiveJob] = useState(0);

  const slides = [
    "/assets/img/career/banner.webp",
    "/assets/img/career/banner.webp",
    "/assets/img/career/banner.webp",
  ];

  const categories = [
    "All Positions",
    "Sales",
    "Operations",
    "Marketing",
    "Human Resource",
    "Others",
  ];

  const jobs = [
    // SALES
    {
      id: 1,
      title: "Sales Executive - Domestic",
      type: "Full Time",
      location: "Noida",
      experience: "1-2 years",
      category: "Sales",
      hiring: true,
      description: [
        "Handling sales queries and suggesting best-suited domestic holiday packages.",
        "Ensuring that all assigned leads are handled properly and meeting monthly sales targets.",
        "Coordinating with the operations team for seamless customer experience and timely refunds/complaints resolution.",
      ],
      skills: [
        "Any graduate/post-graduate; degree in Tourism or Hospitality preferred.",
        "Excellent communication skills in Hindi and English.",
        "Strong negotiation, relationship-building, and closing skills.",
        "Self-motivated, target-driven, and able to handle pressure.",
        "Knowledge of domestic destinations and travel trends is a plus.",
      ],
    },
    {
      id: 2,
      title: "Sales Executive - International",
      type: "Full Time",
      location: "Noida",
      experience: "1-2 years",
      category: "Sales",
      hiring: false,
      description: [
        "Handling international travel inquiries and recommending premium holiday packages.",
        "Achieving sales targets through effective lead conversion and follow-ups.",
        "Collaborating with visa, operations, and marketing teams for smooth customer journeys.",
      ],
      skills: [
        "Graduate in any stream; tourism background preferred.",
        "Fluent in English; additional languages (French/German) are a bonus.",
        "Proven experience in international travel sales.",
        "Excellent presentation and persuasion skills.",
        "Familiarity with global destinations, visas, and forex.",
      ],
    },

    // OPERATIONS
    {
      id: 3,
      title: "Operations Executive",
      type: "Full Time",
      location: "Noida",
      experience: "1-2 years",
      category: "Operations",
      hiring: false,
      description: [
        "End-to-end trip execution: bookings, itineraries, vendor coordination.",
        "Liaising with hotels, transport, guides, and airlines for seamless operations.",
        "Handling customer escalations and ensuring 100% trip satisfaction.",
      ],
      skills: [
        "Graduate; Diploma in Travel & Tourism preferred.",
        "Strong organizational and multitasking skills.",
        "Proficiency in GDS (Amadeus/Galileo) is an advantage.",
        "Problem-solving attitude with attention to detail.",
        "Experience in group tour operations.",
      ],
    },
    {
      id: 4,
      title: "Operations Associate",
      type: "Full Time",
      location: "Noida",
      experience: "0-1 year",
      category: "Operations",
      hiring: false,
      description: [
        "Assist in itinerary planning, vendor confirmations, and trip documentation.",
        "Support senior operations executives in daily coordination and follow-ups.",
        "Maintain trip files, vouchers, and passenger manifests.",
      ],
      skills: [
        "Fresh graduate or 1 year experience in travel ops.",
        "Good knowledge of MS Office, especially Excel.",
        "Quick learner with a positive and proactive attitude.",
        "Basic understanding of travel logistics and documentation.",
      ],
    },

    // MARKETING
    {
      id: 5,
      title: "Video Editor",
      type: "Full Time",
      location: "Noida",
      experience: "1-3 years",
      category: "Marketing",
      hiring: true,
      description: [
        "Create engaging travel reels, vlogs, and promotional videos for social media.",
        "Edit raw footage into high-quality, fast-paced, trendy content.",
        "Collaborate with the content team to align with brand voice and campaigns.",
      ],
      skills: [
        "Proficiency in Adobe Premiere Pro, After Effects, and CapCut.",
        "Strong sense of storytelling, pacing, and music synchronization.",
        "Experience in creating Instagram Reels, YouTube Shorts, and ads.",
        "Basic motion graphics and color grading skills.",
        "Portfolio of travel/lifestyle video edits mandatory.",
      ],
    },
    {
      id: 6,
      title: "Social Media Associate",
      type: "Full Time",
      location: "Noida",
      experience: "1-2 years",
      category: "Marketing",
      hiring: false,
      description: [
        "Manage Instagram, Facebook, and LinkedIn pages with daily posts and stories.",
        "Plan and execute social media calendars and campaign launches.",
        "Engage with audience, respond to DMs, and build community.",
      ],
      skills: [
        "Deep understanding of social media algorithms and trends.",
        "Excellent copywriting skills for captions and ad copies.",
        "Proficiency in Canva, scheduling tools (Buffer/Hootsuite).",
        "Experience running paid ads is a plus.",
        "Creative, trendy, and travel-passionate individual.",
      ],
    },

    // OTHERS
    {
      id: 7,
      title: "Trip Captain",
      type: "Full Time",
      location: "Pan India (Travel Required)",
      experience: "1-3 years",
      category: "Others",
      hiring: true,
      description: [
        "Lead group tours across India and abroad as the face of Go4Explore.",
        "Ensure safety, engagement, and unforgettable experiences for travelers.",
        "Manage on-ground logistics, emergencies, and group dynamics.",
      ],
      skills: [
        "Extrovert, energetic, and passionate about travel.",
        "Prior experience leading groups (treks, backpacking, etc.).",
        "First-aid knowledge and crisis management skills.",
        "Fluent in Hindi & English; regional languages a plus.",
        "Willingness to travel 20+ days a month.",
      ],
    },
  ];

  const filteredJobs =
    activeCategory === "All Positions"
      ? jobs
      : jobs.filter((job) => job.category === activeCategory);

  return (
    <>
      <Header />
      {/* Banner Section */}
      <section className="inner-banner">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="career-page-slider"
        >
          {slides.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="inner-banner-box">
                <div className="inner-ban-pic">
                  <Image
                    src={src}
                    alt="career slide"
                    width={1600}
                    height={600}
                    priority
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="inner-fixed-text">
          <div className="new-container">
            <div className="banner-tour">
              <h1>
                Where Adventures Open
                <br />
                Doors for Opportunities!
              </h1>
              <p>
                A journey from colleagues to a family that loves travel, works &
                vibes together.
              </p>
            </div>
            <div className="banner-btn">
              <p>Want to work with us?</p>
              <a href="#open-positions">Explore Opportunities</a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="shape">
        <div className="container">
          <div className="sec-title mb-5">
            <h4>Shape your Career with Go4Explore</h4>
          </div>
          <div className="row">
            <div className="col-lg-5 col-md-5 col-12">
              <p>
                Here at Go4Explore, we believe that community&apos;s growth depends
                upon perfect leadership, right opportunities and resources. The
                journey starts as an employee to becoming a family loves to
                explore, work, chill and repeat. We are constantly in search of
                travel enthusiasts, dedicated and talented folks to build this
                holistic community. Let&apos;s work together — help people explore
                the diversity, take on some mind-blowing adventures and cherish
                beautiful memories for life!
              </p>
            </div>
            <div className="col-lg-6 col-md-6 col-12 offset-1 d-none d-lg-block d-md-block">
              <div className="row">
                {["Fun Team Outings", "Instilling Leadership", "Rewards & Recognitions", "Peaceful Culture"].map(
                  (title, i) => (
                    <div key={i} className="col-md-3 col-3">
                      <div className="categ-div">
                        <Image
                          src={`/assets/img/category/${i + 1}.png`}
                          alt="category"
                          width={80}
                          height={80}
                        />
                        <h5>{title}</h5>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="life-go4explore">
        <div className="container">
          <div className="sec-title text-center">
            <h4>Life at Go4Explore</h4>
          </div>
          <div className="row gy-4 gx-2 mt-4">
            <div className="col-lg-2 col-md-2 col-12">
              <div
                className="golife-pics long-vertical"
                style={{ backgroundImage: "url('/assets/img/career/golife-1.webp')" }}
              ></div>
            </div>
            <div className="col-lg-4 col-md-4 col-12">
              <div
                className="golife-pics long-horizontal"
                style={{ backgroundImage: "url('/assets/img/career/golife-2.webp')" }}
              ></div>
              <div className="row gy-1 mt-1 gx-2">
                <div className="col-lg-6 col-md-6 col-4">
                  <div
                    className="golife-pics sq-pic"
                    style={{ backgroundImage: "url('/assets/img/career/golife-3.webp')" }}
                  ></div>
                </div>
                <div className="col-lg-6 col-md-6 col-8">
                  <div
                    className="golife-pics sq-pic"
                    style={{ backgroundImage: "url('/assets/img/career/golife-4.webp')" }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-2 col-6">
              <div
                className="golife-pics small-vertical"
                style={{ backgroundImage: "url('/assets/img/career/golife-5.webp')" }}
              ></div>
              <div
                className="golife-pics sq-pic mt-2"
                style={{ backgroundImage: "url('/assets/img/career/golife-6.webp')" }}
              ></div>
            </div>
            <div className="col-lg-4 col-md-4 col-6">
              <div
                className="golife-pics big-square"
                style={{ backgroundImage: "url('/assets/img/career/golife-7.webp')" }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Open Positions */}
      <section className="go4-positions pt-2 second-div" id="open-positions">
        <div className="container">
          <div className="sec-title text-start">
            <h4>Open Positions</h4>
            <p>
              Want to be part of Go4Explore team? Browse our open vacancies below and get ready to live your life Out of the BOX – we’d love to hear from you!
            </p>
          </div>
          <div className="row mt-4">
            {/* Left: Filters */}
            <div className="col-lg-2 col-md-2 col-12">
              <div className="position-list">
                <ul className="list-unstyled">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <a
                        href="#"
                        className={`position-links ${activeCategory === cat ? "active" : ""}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveCategory(cat);
                          setActiveJob(0); // Reset to first job in new category
                        }}
                      >
                        {cat}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Job Listings */}
            <div className="col-lg-10 col-md-10 col-12">
              <div className="position-detail">
                <div className="faq-list">
                  <div className="accordion" id="accordionExample">
                    {filteredJobs.length > 0 ? (
                      filteredJobs.map((job, index) => (
                        <div className="accordion-item" key={job.id}>
                          <h2 className="accordion-header">
                            <button
                              className={`accordion-button ${activeJob === index ? "" : "collapsed"}`}
                              type="button"
                              onClick={() => setActiveJob(activeJob === index ? null : index)}
                            >
                              {job.title}
                            </button>
                            {job.hiring && <div className="hiring-btn">We’re Hiring</div>}
                          </h2>
                          <div
                            id={`collapse${job.id}`}
                            className={`accordion-collapse collapse ${activeJob === index ? "show" : ""}`}
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              <div className="job-description">
                                <div className="row">
                                  <div className="col-lg-6 col-md-6">
                                    <h4><i className="bi bi-briefcase"></i> {job.type} | {job.location}</h4>
                                    <h4><i className="bi bi-person"></i> Experience: <span>{job.experience}</span></h4>
                                    <h4><i className="bi bi-file-text"></i> Job Description:</h4>
                                    <ul>
                                      {job.description.map((desc, i) => (
                                        <li key={i}>{desc}</li>
                                      ))}
                                    </ul>
                                    <h4><i className="bi bi-lightbulb"></i> Desired Skills:</h4>
                                    <ul>
                                      {job.skills.map((skill, i) => (
                                        <li key={i}>{skill}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div className="col-lg-6 col-md-6">
                                    <div className="job-form text-center">
                                      <h5>Make your move, fill out your details now!</h5>
                                      <form>
                                        <div className="col-md-12 col-12">
                                          <div className="input-div">
                                            <div className="input-icon"><i className="bi bi-person-fill"></i></div>
                                            <input className="form-control" type="text" placeholder="Full Name*" required />
                                          </div>
                                        </div>
                                        <div className="row">
                                          <div className="col-md-6 col-12">
                                            <div className="input-div">
                                              <div className="input-icon"><i className="bi bi-telephone-fill"></i></div>
                                              <input className="form-control" type="tel" placeholder="Mobile Number" />
                                            </div>
                                          </div>
                                          <div className="col-md-6 col-12">
                                            <div className="input-div">
                                              <div className="input-icon"><i className="bi bi-envelope-fill"></i></div>
                                              <input className="form-control" type="email" placeholder="Email Address" />
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-md-12 col-12">
                                          <div className="input-div">
                                            <div className="input-icon"><i className="bi bi-browser-chrome"></i></div>
                                            <input className="form-control" type="text" placeholder="Linkedin URL" />
                                          </div>
                                        </div>
                                        <div className="col-md-12 col-12">
                                          <div className="input-div">
                                            <div className="input-icon"><i className="bi bi-briefcase-fill"></i></div>
                                            <input
                                              className="form-control"
                                              type="text"
                                              placeholder={`Role: ${job.title}`}
                                              readOnly
                                            />
                                          </div>
                                        </div>
                                        <div className="col-md-12 col-12">
                                          <div className="input-div">
                                            <div className="input-icon"><i className="bi bi-chat-dots-fill"></i></div>
                                            <textarea className="form-control" placeholder="Message"></textarea>
                                          </div>
                                        </div>
                                        <div className="col-md-12 col-12">
                                          <div className="input-div">
                                            <div className="input-icon"><i className="bi bi-file-earmark-text-fill"></i></div>
                                            <input type="file" className="form-control" />
                                          </div>
                                        </div>
                                        <div className="col-md-12 d-flex justify-content-center">
                                          <button className="cta-submit-btn" type="submit">Apply Now</button>
                                        </div>
                                      </form>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-muted">No open positions in this category.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CareerBanner;