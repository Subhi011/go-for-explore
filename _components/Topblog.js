"use client";
import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

const TopBlogs = () => {
  const blogs = [
    {
      id: 1,
      img: "/assets/img/blog/1.webp",
      title: "What makes Udaipur the most Instagramable city of Rajast...",
      date: "Published on 20 Feb, 2024",
    },
    {
      id: 2,
      img: "/assets/img/blog/2.webp",
      title: "Top Haunted Places in Himachal Pradesh You must...",
      date: "Published on 20 Feb, 2024",
    },
    {
      id: 3,
      img: "/assets/img/blog/3.webp",
      title: "Experience the beauty of Andamans: top beaches and...",
      date: "Published on 20 Feb, 2024",
    },
    {
      id: 4,
      img: "/assets/img/blog/4.webp",
      title: "A day in Kaza: best spots for cafe hopping in Spiti Valley...",
      date: "Published on 20 Feb, 2024",
    },
  ];

  return (
    <section className="top-blogs d-none d-lg-block d-md-block">
      <div className="container">
        <div className="row d-flex justify-content-between">
          <div className="col-lg-10 col-md-10 col-6">
            <div className="sec-title">
              <h4>Top Blog Reads</h4>
            </div>
          </div>
          <div className="col-lg-2 col-md-2 col-6 d-flex align-items-center justify-content-end">
            <a href="#" className="more-month">
              <i className="bi bi-arrow-up-right-circle"></i> View More
            </a>
          </div>
        </div>

        <div className="row mt-5">
          {blogs.map((blog) => (
            <div className="col-lg-3 col-md-6" key={blog.id}>
              <div className="blog-card">
                <div className="blog-pic">
                  <img src={blog.img} alt="blogs" />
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

      <style jsx>{`
        .blog-card {
          background: #fff;
          border-radius: 10px;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        .blog-pic {
          position: relative;
          overflow: hidden;
        }
        .blog-pic img {
          width: 100%;
          height: auto;
          transition: transform 0.3s ease;
        }
        .blog-card:hover img {
          transform: scale(1.05);
        }
        .inter-icon {
          position: absolute;
          bottom: 10px;
          right: 10px;
          background: #fff;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          color: #007bff;
        }
        .blog-text {
          padding: 15px;
        }
        .blog-text h5 {
          font-size: 16px;
          font-weight: 600;
          line-height: 1.4;
        }
        .blog-text p {
          font-size: 13px;
          color: #666;
        }
        .more-month {
          font-weight: 500;
          font-size: 15px;
          color: #000;
          text-decoration: none;
        }
        .more-month i {
          margin-right: 5px;
        }
      `}</style>
    </section>
  );
};

export default TopBlogs;
