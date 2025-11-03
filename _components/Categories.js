"use client";
import Image from "next/image";
import React from "react";

export default function Categories() {
  return (
    <section className="categories pt-0">
      <div className="container">
        <div className="row">
          <div className="col-md-3 col-12">
            <div className="sec-title">
              <h4>
                Explore <span>Categories</span>
              </h4>
              <p>
                Discover destinations that match your vibe, Trips tailored to
                your preferences.
              </p>
            </div>
          </div>
          <div className="col-md-9 col-12">
            <div className="row">
              <div className="col-md-2 col-4">
                <div className="categ-div">
                  <Image
                    src="/assets/img/category/1.png"
                    alt="category"
                    width={100}
                    height={100}
                  />
                  <h5>Backpacking Trips</h5>
                </div>
              </div>
              <div className="col-md-2 col-4">
                <div className="categ-div">
                  <Image
                    src="/assets/img/category/2.png"
                    alt="category"
                    width={100}
                    height={100}
                  />
                  <h5>Weekend Getaways</h5>
                </div>
              </div>
              <div className="col-md-2 col-4">
                <div className="categ-div">
                  <Image
                    src="/assets/img/category/3.png"
                    alt="category"
                    width={100}
                    height={100}
                  />
                  <h5>International Trips</h5>
                </div>
              </div>
              <div className="col-md-2 col-4">
                <div className="categ-div">
                  <Image
                    src="/assets/img/category/4.png"
                    alt="category"
                    width={100}
                    height={100}
                  />
                  <h5>Adventure Treks</h5>
                </div>
              </div>
              <div className="col-md-2 col-4">
                <div className="categ-div">
                  <Image
                    src="/assets/img/category/5.png"
                    alt="category"
                    width={100}
                    height={100}
                  />
                  <h5>Honeymoon Trips</h5>
                </div>
              </div>
              <div className="col-md-2 col-4">
                <div className="categ-div">
                  <Image
                    src="/assets/img/category/6.png"
                    alt="category"
                    width={100}
                    height={100}
                  />
                  <h5>Corporate Trips</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
