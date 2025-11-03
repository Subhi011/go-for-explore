"use client";
import React from "react";

const AsSeenOn = () => {
  return (
    <section className="news p-1">
      <div className="container">
        <div className="news-sec">
          <div className="row d-flex justify-content-between">
            <div className="col-lg-2 col-md-2 col-12">
              <div className="sec-title">
                <h4>As Seen On</h4>
                <p>Featured in News</p>
              </div>
            </div>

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
                      <div className="news-div">
                        <img src={`/assets/img/news/${img}`} alt="news feed" />
                      </div>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline styling for marquee animation */}
      <style jsx>{`
        .marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        .marquee--inner {
          display: flex;
          width: max-content;
          animation: scroll 25s linear infinite;
        }

        .marquee--inner span {
          display: inline-block;
          margin-right: 30px;
        }

        .news-div img {
          height: 60px;
          width: auto;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .news-div img:hover {
          transform: scale(1.1);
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
        }

        .sec-title p {
          margin: 0;
          font-size: 0.9rem;
        }
      `}</style>
    </section>
  );
};

export default AsSeenOn;
