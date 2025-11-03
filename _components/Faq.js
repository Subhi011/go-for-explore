"use client";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

const FaqSection = () => {
  return (
    <section id="faq" className="faq">
      <div className="container">
        <div className="sec-title text-center">
          <h4>FAQs: Have Any Doubts?</h4>
        </div>

        <div className="mt-4 gy-3">
          <div className="faq-list">
            <div className="accordion" id="accordionExample">
              {/* FAQ 1 */}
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
                    accordion-body.
                  </div>
                </div>
              </div>

              {/* FAQ 2 */}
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
                    organization. You can verify this on the official MSME
                    government website. We have been operational for more than 5
                    years and have a strong backend and ground team to provide a
                    hassle-free and amazing travel experience.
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

      {/* Inline CSS for consistency */}
      <style jsx>{`
        .faq {
          padding: 50px 0;
        }
        .sec-title h4 {
          font-size: 29px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        .accordion-button {
          font-weight: 900;
          color: #000;
          background: #f8f9fa;
        }
        .accordion-button:focus {
          box-shadow: none;
        }
        .accordion-body {
          font-size: 15px;
          color: #555;
          background: #fff;
        }
        .view-more-tag a {
          color: #007bff;
          font-weight: 500;
          text-decoration: none;
        }
        .view-more-tag a:hover {
          text-decoration: underline;
        }
      `}</style>
    </section>
  );
};

export default FaqSection;
