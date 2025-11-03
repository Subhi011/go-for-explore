import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

const UpcomingTrips = () => {
  const trips = [
    { id: 1, img: "/assets/img/packages/1.webp", bg: "bg-brown" },
    { id: 2, img: "/assets/img/packages/2.webp", bg: "bg-mustard" },
    { id: 3, img: "/assets/img/packages/3.webp", bg: "bg-blue" },
    { id: 4, img: "/assets/img/packages/4.webp", bg: "bg-blue" },
    { id: 5, img: "/assets/img/packages/1.webp", bg: "bg-brown" },
    { id: 6, img: "/assets/img/packages/2.webp", bg: "bg-mustard" },
    { id: 7, img: "/assets/img/packages/3.webp", bg: "bg-blue" },
    { id: 8, img: "/assets/img/packages/4.webp", bg: "bg-blue" },
  ];

  const months = [
    "June 2024",
    "July 2024",
    "Aug 2024",
    "Sept 2024",
    "Oct 2024",
    "Nov 2024",
  ];

  return (
    <section className="upcoming d-none d-lg-block d-md-block">
      <div className="container">
        {/* Heading Section */}
        <div className="row d-flex justify-content-between">
          <div className="col-lg-10 col-md-10 col-12">
            <div className="sec-title">
              <h4>Upcoming Trips</h4>
              <div className="month-btns">
                <ul>
                  {months.map((month, i) => (
                    <li key={i}>
                      <a href="#" className="month-btn">
                        {month}
                      </a>
                    </li>
                  ))}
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
            {trips.map((trip) => (
              <div
                className="col-xl-3 col-lg-4 col-md-6"
                key={trip.id}
              >
                <div className="destination-card">
                  <div className="destination-overlay">
                    <img
                      src={trip.img}
                      alt="Mountain Adventure"
                      className="img-fluid"
                      loading="lazy"
                    />
                    <div className="badge-container">
                      <span className="featured-badge">Discount: ₹3000 OFF</span>
                      <span className="price-tag">5N/6D</span>
                    </div>
                    <div className={`card-details ${trip.bg}`}>
                      <h5>Leh Ladakh with Turtuk - Backpacking &amp; Bike Trip</h5>
                      <div className="d-flex justify-content-between">
                        <div className="tour-pricing">
                          <span className="price">₹ 20,000</span>
                          <span className="per">₹ 25,000</span>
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingTrips;
