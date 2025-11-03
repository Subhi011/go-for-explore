"use client";
import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

const AboutGo4Explore = () => {
  return (
    <section className="go-about p-1">
      <div className="container">
        <div className="go-about-sec div-border">
          <div className="sec-title text-center">
            <h4>About Go4Explore</h4>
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
              <span id="close">close</span>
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

      <style jsx>{`
        .go-about-sec {
          background: #fff;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
        }
        .sec-title h4 {
          font-size: 30px;
          font-weight: 600;
          margin-bottom: 15px;
        }
        p {
          color: #555;
          line-height: 1.6;
          font-size: 15px;
        }
        details {
          margin-top: 15px;
        }
        summary {
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-weight: 900;
          color: #007bff;
          font-size: 15px;
        }
        summary::-webkit-details-marker {
          display: none;
        }
        #close {
          display: none;
          margin-left: 10px;
        }
        details[open] #open {
          display: none;
        }
        details[open] #close {
          display: inline;
          color: #007bff;
          cursor: pointer;
        }
      `}</style>
    </section>
  );
};

export default AboutGo4Explore;
