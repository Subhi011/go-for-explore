"use client";
import React from "react";

const GoFeatures = () => {
  return (
    <section
      className="go-features"
      style={{
        background: "url('/assets/img/features/bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container">
        <div className="row align-items-start">
          {/* Left Video Section */}
          <div className="col-lg-5 col-md-6 col-12">
            <div className="feature-left">
              <video
                src="/assets/img/plan-trip.mp4"
                muted
                autoPlay
                loop
                playsInline
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  objectFit: "cover",
                }}
              ></video>
            </div>
          </div>

          {/* Right Text Section */}
          <div className="col-lg-6 col-md-6 col-12 offset-lg-1">
            <div className="feature-rt">
              <h3>Planning Stress-Free Trips!</h3>

              {[ 
                {
                  img: "/assets/img/features/1.png",
                  title: "Choose Your Travel Destination",
                  text: "From a buffet of trip itineraries handcrafted by our travel experts.",
                },
                {
                  img: "/assets/img/features/2.png",
                  title: "Ask Queries & Book Your Trip!",
                  text: "Connect with us over a call, solve your queries and book your trip.",
                },
                {
                  img: "/assets/img/features/3.png",
                  title: "Ohai, Your Trip Day Has Arrived",
                  text: "Keep your spirit high & pack your bags for a lifetime experience.",
                },
                {
                  img: "/assets/img/features/4.png",
                  title: "Share #InstaPerfect Memories...",
                  text: "Flaunt your travel memories over social media with your dear ones.",
                },
              ].map((item, index) => (
                <div className="feature-card" key={index}>
                  <div className="fea-icon">
                    <img src={item.img} alt={`feature-${index}`} />
                  </div>
                  <div className="fea-text">
                    <h5>{item.title}</h5>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .go-features {
          padding: 70px 0;
          color: #000;
        }

        .feature-left {
          display: flex;
          justify-content: center;
          margin-bottom: 30px;
        }

        .feature-rt h3 {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 25px;
          color: #fff;
        }

        .feature-card {
          display: flex;
          align-items: center;
          background: #fff;
          padding: 15px;
          border-radius: 12px;
          margin-bottom: 15px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
        }

        .fea-icon img {
          width: 60px;
          height: 60px;
          object-fit: contain;
          margin-right: 15px;
        }

        .fea-text h5 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 5px;
        }

        .fea-text p {
          font-size: 15px;
          color: #555;
          margin: 0;
        }

        @media (max-width: 768px) {
          .go-features {
            padding: 40px 0;
          }

          .feature-rt h3 {
            font-size: 22px;
            text-align: center;
          }

          .feature-card {
            flex-direction: row;
          }

          .fea-icon img {
            width: 50px;
            height: 50px;
          }
        }
      `}</style>
    </section>
  );
};

export default GoFeatures;
