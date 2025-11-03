"use client";

import React, { useState } from "react";
import Link from "next/link";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(null);

    const toggleDropdown = (index) => {
        setDropdownOpen(dropdownOpen === index ? null : index);
    };

    return (
        <header id="header" className="header fixed-top">
            {/* Topbar */}
            <div className="topbar">
                <div className="container d-flex align-items-center justify-content-center">
                    <p>LIMITED PERIOD OFFER! Grand Travel Sale is LIVE</p>
                    <Link href="#">
                        Book Now <i className="bi bi-chevron-right"></i>
                    </Link>
                </div>
                <Link className="top-close" href="#">
                    <i className="bi bi-x-lg"></i>
                </Link>
            </div>

            {/* Main Header */}
            <div className="new-container position-relative">
                <div className="row d-flex align-items-center">
                    {/* Logo */}
                    <div className="col-lg-2 col-md-2 col-2">
                        <Link
                            href="/"
                            className="logo d-flex align-items-center me-auto me-xl-0 d-none d-lg-block d-md-block"
                        >
                            <img src="/assets/img/logo.webp" alt="Go4Explore Logo" />
                        </Link>
                        <Link
                            href="/"
                            className="logo d-flex align-items-center me-auto me-xl-0 d-xl-none d-md-none d-sm-block"
                        >
                            <img src="/assets/img/footer-logo.webp" alt="Go4Explore Logo" />
                        </Link>
                    </div>

                    {/* Navigation */}
                    <div className="col-lg-10 col-md-10 col-10 d-flex align-items-center justify-content-end">
                        <nav className="navmenu">
                            <ul>
                                <h4>Categories</h4>
                                <Link
                                    href="/"
                                    className="mob-menu-logo d-xl-none d-md-none d-sm-block"
                                >
                                    <img
                                        src="/assets/img/footer-logo.webp"
                                        alt="Go4Explore Logo"
                                    />
                                </Link>

                                <div className="mob-cat">
                                    {/* Category 1 */}
                                    <li className="dropdown d-xl-none d-md-none d-sm-block half-categ">
                                        <Link href="#">
                                            <img src="/assets/img/menu/1.png" alt="trip icons" />
                                            <span>Upcoming Group Trips</span>{" "}
                                            <i className="bi bi-chevron-down toggle-dropdown"></i>
                                        </Link>
                                        <ul>
                                            <li>
                                                <Link href="#">September 2025</Link>
                                            </li>
                                            <li>
                                                <Link href="#">October 2025</Link>
                                            </li>
                                            <li>
                                                <Link href="#">November 2025</Link>
                                            </li>
                                            <li>
                                                <Link href="#">December 2025</Link>
                                            </li>
                                            <li>
                                                <Link href="#">January 2026</Link>
                                            </li>
                                            <li>
                                                <Link href="#">February 2026</Link>
                                            </li>
                                        </ul>
                                    </li>

                                    {/* Category 2 */}
                                    <li className="dropdown d-xl-none d-md-none d-sm-block half-categ">
                                        <Link href="#">
                                            <img src="/assets/img/menu/2.png" alt="trip icons" />
                                            <span>International Trips</span>{" "}
                                            <i className="bi bi-chevron-down toggle-dropdown"></i>
                                        </Link>
                                        <ul>
                                            <li>
                                                <Link href="#">Vietnam</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Thailand</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Kazakhstan</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Bali</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Dubai</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Bhutan</Link>
                                            </li>
                                        </ul>
                                    </li>

                                    {/* Category 3 */}
                                    <li className="dropdown d-xl-none d-md-none d-sm-block half-categ">
                                        <Link href="#">
                                            <img src="/assets/img/menu/3.png" alt="trip icons" />
                                            <span>Domestic Trips</span>{" "}
                                            <i className="bi bi-chevron-down toggle-dropdown"></i>
                                        </Link>
                                        <ul>
                                            <li>
                                                <Link href="#">Himachal</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Kashmir</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Kerala</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Rajasthan</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Uttarakhand</Link>
                                            </li>
                                        </ul>
                                    </li>

                                    {/* Category 4 */}
                                    <li className="dropdown d-xl-none d-md-none d-sm-block half-categ">
                                        <Link href="#">
                                            <img src="/assets/img/menu/4.png" alt="trip icons" />
                                            <span>Weekend Trips</span>{" "}
                                            <i className="bi bi-chevron-down toggle-dropdown"></i>
                                        </Link>
                                        <ul>
                                            <li>
                                                <Link href="#">Chopta Tungnath</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Manali Sissu</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Manali Sissu Kasol</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Jibhi & Tirthan Valley</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Kasol Kheerganga</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Mcleodganj Triund</Link>
                                            </li>
                                        </ul>
                                    </li>

                                    {/* Category 5 */}
                                    <li className="dropdown d-xl-none d-md-none d-sm-block half-categ">
                                        <Link href="#">
                                            <img src="/assets/img/menu/5.png" alt="trip icons" />
                                            <span>Backpacking Trips</span>{" "}
                                            <i className="bi bi-chevron-down toggle-dropdown"></i>
                                        </Link>
                                        <ul>
                                            <li>
                                                <Link href="#">Spiti Valley</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Leh & Ladakh</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Himachal Backpacking</Link>
                                            </li>
                                            <li>
                                                <Link href="#">Meghalaya</Link>
                                            </li>
                                        </ul>
                                    </li>

                                    <li className="d-xl-none d-md-none d-sm-block">
                                        <Link href="#">Corporate Tours</Link>
                                    </li>
                                </div>

                                <h4>More</h4>
                                <li>
                                    <Link href="#">About Us</Link>
                                </li>
                                <li>
                                    <Link href="#">Blogs</Link>
                                </li>
                                <li>
                                    <Link href="/careers">Careers</Link>
                                </li>
                                <li>
                                    <Link href="/contact">Contact Us</Link>
                                </li>
                                <li className="early-btn">
                                    <Link href="#">Early Bird Offer</Link>
                                </li>

                                <li className="menu-cta d-xl-none d-md-none d-sm-block">
                                    <Link className="menu-call" href="tel:+918700923377">
                                        <i className="bi bi-whatsapp"></i> +91 8700923377
                                    </Link>
                                    <Link className="menu-login" href="#">
                                        <i className="bi bi-person"></i> Login/Register
                                    </Link>
                                </li>
                            </ul>

                            <img
                                className="mobile-nav-toggle d-xl-none bi bi-list"
                                src="/assets/img/menu.webp"
                                alt="go4menu"
                            />
                        </nav>

                        <Link className="btn-getstarted" href="tel:+918700923377">
                            <i className="bi bi-whatsapp"></i> +91 8700923377
                        </Link>
                        <div className="login-div">
                            <span>|</span>
                            <Link href="#">
                                <i className="bi bi-person"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

      
            <div className="head-botm d-none d-lg-block d-md-block">
                <nav id="navmenu" className="navmenu">
                    <ul>
                        <li className="dropdown">
                            <Link href="#">
                                <img src="/assets/img/head-bottom/1.png" alt="trip icons" />{" "}
                                Upcoming Group Trips
                            </Link>
                            <ul>
                                <li>
                                    <Link href="#">September 2025</Link>
                                </li>
                                <li>
                                    <Link href="#">October 2025</Link>
                                </li>
                                <li>
                                    <Link href="#">November 2025</Link>
                                </li>
                                <li>
                                    <Link href="#">December 2025</Link>
                                </li>
                                <li>
                                    <Link href="#">January 2026</Link>
                                </li>
                                <li>
                                    <Link href="#">February 2026</Link>
                                </li>
                            </ul>
                        </li>

                        <li className="dropdown">
                            <Link href="#">
                                <img src="/assets/img/head-bottom/2.png" alt="trip icons" />{" "}
                                International Trips
                            </Link>
                            <ul>
                                <li>
                                    <Link href="#">Vietnam</Link>
                                </li>
                                <li>
                                    <Link href="#">Thailand</Link>
                                </li>
                                <li>
                                    <Link href="#">Kazakhstan</Link>
                                </li>
                                <li>
                                    <Link href="#">Bali</Link>
                                </li>
                                <li>
                                    <Link href="#">Dubai</Link>
                                </li>
                                <li>
                                    <Link href="#">Bhutan</Link>
                                </li>
                            </ul>
                        </li>

                        <li className="dropdown">
                            <Link href="#">
                                <img src="/assets/img/head-bottom/3.png" alt="trip icons" />{" "}
                                Domestic Trips
                            </Link>
                            <ul>
                                <li>
                                    <Link href="#">Himachal</Link>
                                </li>
                                <li>
                                    <Link href="#">Kashmir</Link>
                                </li>
                                <li>
                                    <Link href="#">Kerala</Link>
                                </li>
                                <li>
                                    <Link href="#">Rajasthan</Link>
                                </li>
                                <li>
                                    <Link href="#">Uttarakhand</Link>
                                </li>
                            </ul>
                        </li>

                        <li className="dropdown">
                            <Link href="#">
                                <img src="/assets/img/head-bottom/4.png" alt="trip icons" />{" "}
                                Weekend Trips
                            </Link>
                            <ul>
                                <li>
                                    <Link href="#">Chopta Tungnath</Link>
                                </li>
                                <li>
                                    <Link href="#">Manali Sissu</Link>
                                </li>
                                <li>
                                    <Link href="#">Manali Sissu Kasol</Link>
                                </li>
                                <li>
                                    <Link href="#">Jibhi & Tirthan Valley</Link>
                                </li>
                                <li>
                                    <Link href="#">Kasol Kheerganga</Link>
                                </li>
                                <li>
                                    <Link href="#">Mcleodganj Triund</Link>
                                </li>
                            </ul>
                        </li>

                        <li className="dropdown">
                            <Link href="#">
                                <img src="/assets/img/head-bottom/5.png" alt="trip icons" />{" "}
                                Backpacking Trips
                            </Link>
                            <ul>
                                <li>
                                    <Link href="#">Spiti Valley</Link>
                                </li>
                                <li>
                                    <Link href="#">Leh & Ladakh</Link>
                                </li>
                                <li>
                                    <Link href="#">Himachal Backpacking</Link>
                                </li>
                                <li>
                                    <Link href="#">Meghalaya</Link>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <Link href="#">
                                <img src="/assets/img/head-bottom/6.png" alt="trip icons" />{" "}
                                Corporate Tours
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
