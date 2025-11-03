"use client";
import React from "react";

const GoBrands = () => {
  return (
    <section className="brands pb-0">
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
                .map((img, i) => (
                  <span key={`row1-${i}`}>
                    <div className="news-div">
                      <img src={`/assets/img/brands/${img}`} alt="news feed" />
                    </div>
                  </span>
                ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="marquee marquee2">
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
                .map((img, i) => (
                  <span key={`row2-${i}`}>
                    <div className="news-div">
                      <img src={`/assets/img/brands/${img}`} alt="news feed" />
                    </div>
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .brands {
          padding: 60px 0 0;
          background: #fff;
        }

        .sec-title h4 {
          font-size: 26px;
          font-weight: 700;
          color: #000;
          margin-bottom: 30px;
        }

        .brands-sec {
          position: relative;
          overflow: hidden;
        }

        .marquee {
          overflow: hidden;
          white-space: nowrap;
          position: relative;
          margin-bottom: 20px;
        }

        .marquee--inner {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 40s linear infinite;
        }

        .marquee2 .marquee--inner {
          animation: marqueeReverse 40s linear infinite;
        }

        .news-div {
          display: inline-block;
          padding: 10px 25px;
        }

        .news-div img {
          width: 140px;
          height: auto;
          object-fit: contain;
          filter: none;
          opacity: 1;
          transition: transform 0.3s ease;
        }

        .news-div img:hover {
          transform: scale(1.05);
        }

        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes marqueeReverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        @media (max-width: 768px) {
          .news-div img {
            width: 90px;
          }
        }
      `}</style>
    </section>
  );
};

export default GoBrands;
