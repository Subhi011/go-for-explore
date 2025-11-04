"use client";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Footer = () => {
  return (
    <footer id="footer" className="footer position-relative light-background">
      <div className="container">
        <div className="row gy-5 d-flex justify-content-center">
          {/* Company */}
          <div className="col-md-3 col-6">
            <div className="footer-links">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Career With Us</a></li>
                <li><a href="#">Our Blogs</a></li>
                <li><a href="#">Forums</a></li>
              </ul>
            </div>
          </div>

          {/* Weekend Trips + Backpacking Trips */}
          <div className="col-md-3 col-6">
            <div className="footer-links">
              <h4>Weekend Trips</h4>
              <ul>
                <li><a href="#">Chopta Tungnath</a></li>
                <li><a href="#">Manali Sissu</a></li>
                <li><a href="#">Manali Kasol</a></li>
                <li><a href="#">Jibhi & Tirthan Valley</a></li>
                <li><a href="#">Kasol Kheerganga</a></li>
                <li><a href="#">Mcleodganj Triund</a></li>
              </ul>
            </div>

            <div className="footer-links mt-4">
              <h4>Backpacking Trips</h4>
              <ul>
                <li><a href="#">Spiti Valley</a></li>
                <li><a href="#">Leh & Ladakh</a></li>
                <li><a href="#">Himachal Backpacking</a></li>
                <li><a href="#">Meghalaya</a></li>
              </ul>
            </div>
          </div>

          {/* International + Domestic */}
          <div className="col-md-3 col-6">
            <div className="footer-links">
              <h4>International</h4>
              <ul>
                <li><a href="#">Vietnam</a></li>
                <li><a href="#">Thailand</a></li>
                <li><a href="#">Kazakhstan</a></li>
                <li><a href="#">Bali</a></li>
                <li><a href="#">Dubai</a></li>
                <li><a href="#">Bhutan</a></li>
              </ul>
            </div>

            <div className="footer-links mt-4">
              <h4>Domestic</h4>
              <ul>
                <li><a href="#">Himachal</a></li>
                <li><a href="#">Kashmir</a></li>
                <li><a href="#">Kerala</a></li>
                <li><a href="#">Rajasthan</a></li>
                <li><a href="#">Uttarakhand</a></li>
              </ul>
            </div>
          </div>

          {/* Quick Links + Our Presence */}
          <div className="col-md-3 col-6">
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
                <li><a href="#">Cancellation & Refund Policy</a></li>
              </ul>
            </div>

            <div className="footer-links mt-4">
              <h4>Our Presence</h4>
              <ul className="footer-address">
                <li>
                  <p>
                    Building No. 14/4, Girdhar Marg, Landmark: Alternates Ita Legal Partners, 
                    Malviya Nagar, Jaipur, Rajasthan - 302017
                  </p>
                </li>
                <li><a href="tel:+91-8076602635"> +91-8076602635</a></li>
                <li><a href="mailto:contact@go4explore.com"> contact@go4explore.com </a></li>
              </ul>
            </div>
          </div>

          {/* Copyright & Social */}
          <div className="col-md-12 footer-copyright col-11">
            <div className="row align-items-center">
              <div className="col-md-2 col-12 text-center text-md-start mb-2 mb-md-0">
                <a href="#" className="footer-logo">
                  <img src="/assets/img/footer-logo.webp" alt="Go4Explore logo" />
                </a>
              </div>

              <div className="col-md-8 text-center">
                <a href="#" className="payment d-inline-block mb-1">
                  <img src="/assets/img/payment.webp" alt="Go4Explore payment" />
                </a>
                <p>2017-2025 Go4Explore Community Private Limited. All Rights Reserved.</p>
              </div>

              <div className="col-md-2 d-flex justify-content-center justify-content-md-end">
                <div className="social-grup d-flex gap-2">
                  <a href="#" className="footer-social">
                    <img src="/assets/img/social/1.webp" alt="social icon" />
                  </a>
                  <a href="#" className="footer-social">
                    <img src="/assets/img/social/2.webp" alt="social icon" />
                  </a>
                  <a href="#" className="footer-social">
                    <img src="/assets/img/social/3.webp" alt="social icon" />
                  </a>
                  <a href="#" className="footer-social">
                    <img src="/assets/img/social/4.webp" alt="social icon" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Inline CSS */}
      <style jsx>{`
        .footer {
          background: #ffffff;
          color: #333;
          padding: 40px 0 10px;
          font-size: 15px;
          line-height: 1.7;
          border-top: 1px solid #e5e5e5;
        }
        .footer-links h4 {
          font-size: 17px;
          font-weight: 600;
          color: #222;
          margin-bottom: 12px;
          text-transform: capitalize;
        }
        .footer-links ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-links ul li {
          margin-bottom: 6px;
        }
        .footer-links ul li a {
          color: #555;
          text-decoration: none;
          transition: 0.3s;
        }
        .footer-links ul li a:hover {
          color: #007bff;
        }
        .footer-address p {
          margin: 0 0 4px;
          color: #666;
          font-size: 14px;
        }
        .footer-logo img,
        .payment img {
          max-width: 60%;
          height: auto;
        }
        .social-grup img {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        .social-grup img:hover {
          transform: scale(1.1);
        }
        .footer-copyright {
          border-top: 1px solid #ddd;
          padding-top: 10px;
          margin-top: 25px;
        }
        .footer-copyright p {
          color: #666;
          margin-top: 6px;
          font-size: 13.5px;
        }

        @media (max-width: 768px) {
          .footer-links {
            margin-bottom: 25px;
          }
          .footer {
            padding: 35px 0 10px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
