"use client";

import React, { useState } from "react";
import Link from "next/link";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(null);

    const toggleDropdown = (index) => {
        setDropdownOpen(dropdownOpen === index ? null : index);
    };

    const closeMenu = () => {
        setMenuOpen(false);
        setDropdownOpen(null);
    };

    return (
        <>
            <header id="header" className="header fixed-top">
                {/* Topbar */}
                <div className="topbar">
                    <div className="container d-flex align-items-center justify-content-center">
                        <p>LIMITED PERIOD OFFER! Grand Travel Sale is LIVE</p>
                        <Link href="#">
                            Book Now <i className="bi bi-chevron-right"></i>
                        </Link>
                    </div>
                    <Link className="top-close" href="#" onClick={(e) => e.preventDefault()}>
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
                                className="logo d-flex align-items-center me-auto me-xl-0 d-xl-none"
                            >
                                <img src="/assets/img/footer-logo.webp" alt="Go4Explore Logo" />
                            </Link>
                        </div>

                        {/* Desktop Navigation & CTA */}
                        <div className="col-lg-10 col-md-10 col-10 d-flex align-items-center justify-content-end">
                            <nav className="navmenu d-none d-xl-block">
                                <ul>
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
                                </ul>
                            </nav>

                            <Link className="btn-getstarted d-none d-xl-block" href="tel:+918700923377">
                                <i className="bi bi-whatsapp"></i> +91 8700923377
                            </Link>
                            <div className="login-div d-none d-xl-flex">
                                <span>|</span>
                                <Link href="#">
                                    <i className="bi bi-person"></i>
                                </Link>
                            </div>

                            {/* Mobile Toggle Button */}
                            <img
                                className="mobile-nav-toggle d-xl-none"
                                src="/assets/img/menu.webp"
                                alt="menu"
                                onClick={() => setMenuOpen(!menuOpen)}
                                style={{ cursor: "pointer", width: "30px", height: "30px" }}
                            />
                        </div>
                    </div>
                </div>

                {/* Desktop Bottom Navigation */}
                <div className="head-botm d-none d-lg-block">
                    <nav id="navmenu" className="navmenu">
                        <ul>
                            <li className="dropdown">
                                <Link href="#">
                                    <img src="/assets/img/head-bottom/1.png" alt="trip icons" /> Upcoming Group Trips
                                </Link>
                                <ul>
                                    <li><Link href="#">September 2025</Link></li>
                                    <li><Link href="#">October 2025</Link></li>
                                    <li><Link href="#">November 2025</Link></li>
                                    <li><Link href="#">December 2025</Link></li>
                                    <li><Link href="#">January 2026</Link></li>
                                    <li><Link href="#">February 2026</Link></li>
                                </ul>
                            </li>

                            <li className="dropdown">
                                <Link href="#">
                                    <img src="/assets/img/head-bottom/2.png" alt="trip icons" /> International Trips
                                </Link>
                                <ul>
                                    <li><Link href="#">Vietnam</Link></li>
                                    <li><Link href="#">Thailand</Link></li>
                                    <li><Link href="#">Kazakhstan</Link></li>
                                    <li><Link href="#">Bali</Link></li>
                                    <li><Link href="#">Dubai</Link></li>
                                    <li><Link href="#">Bhutan</Link></li>
                                </ul>
                            </li>

                            <li className="dropdown">
                                <Link href="#">
                                    <img src="/assets/img/head-bottom/3.png" alt="trip icons" /> Domestic Trips
                                </Link>
                                <ul>
                                    <li><Link href="#">Himachal</Link></li>
                                    <li><Link href="#">Kashmir</Link></li>
                                    <li><Link href="#">Kerala</Link></li>
                                    <li><Link href="#">Rajasthan</Link></li>
                                    <li><Link href="#">Uttarakhand</Link></li>
                                </ul>
                            </li>

                            <li className="dropdown">
                                <Link href="#">
                                    <img src="/assets/img/head-bottom/4.png" alt="trip icons" /> Weekend Trips
                                </Link>
                                <ul>
                                    <li><Link href="#">Chopta Tungnath</Link></li>
                                    <li><Link href="#">Manali Sissu</Link></li>
                                    <li><Link href="#">Manali Sissu Kasol</Link></li>
                                    <li><Link href="#">Jibhi & Tirthan Valley</Link></li>
                                    <li><Link href="#">Kasol Kheerganga</Link></li>
                                    <li><Link href="#">Mcleodganj Triund</Link></li>
                                </ul>
                            </li>

                            <li className="dropdown">
                                <Link href="#">
                                    <img src="/assets/img/head-bottom/5.png" alt="trip icons" /> Backpacking Trips
                                </Link>
                                <ul>
                                    <li><Link href="#">Spiti Valley</Link></li>
                                    <li><Link href="#">Leh & Ladakh</Link></li>
                                    <li><Link href="#">Himachal Backpacking</Link></li>
                                    <li><Link href="#">Meghalaya</Link></li>
                                </ul>
                            </li>

                            <li>
                                <Link href="#">
                                    <img src="/assets/img/head-bottom/6.png" alt="trip icons" /> Corporate Tours
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {menuOpen && (
                <div className="mobile-menu-overlay" onClick={closeMenu}>
                    <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <Link href="/" className="mob-menu-logo">
                                <img src="/assets/img/footer-logo.webp" alt="Go4Explore Logo" />
                            </Link>
                            <i
                                className="bi bi-x-lg"
                                onClick={closeMenu}
                                style={{ cursor: "pointer", fontSize: "24px" }}
                            ></i>
                        </div>

                        <h4 className="mt-3">Categories</h4>
                        <div className="mob-cat">

                            {/* Category 1 */}
                            <div className="dropdown-item">
                                <div
                                    className="d-flex align-items-center justify-content-between"
                                    onClick={() => toggleDropdown(1)}
                                >
                                    <div className="d-flex align-items-center">
                                        <img src="/assets/img/menu/1.png" alt="trip" className="me-2" />
                                        <span>Upcoming Group Trips</span>
                                    </div>
                                    <i className={`bi ${dropdownOpen === 1 ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                </div>
                                {dropdownOpen === 1 && (
                                    <ul className="submenu">
                                        <li><Link href="#" onClick={closeMenu}>September 2025</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>October 2025</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>November 2025</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>December 2025</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>January 2026</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>February 2026</Link></li>
                                    </ul>
                                )}
                            </div>

                            {/* Category 2 */}
                            <div className="dropdown-item">
                                <div
                                    className="d-flex align-items-center justify-content-between"
                                    onClick={() => toggleDropdown(2)}
                                >
                                    <div className="d-flex align-items-center">
                                        <img src="/assets/img/menu/2.png" alt="trip" className="me-2" />
                                        <span>International Trips</span>
                                    </div>
                                    <i className={`bi ${dropdownOpen === 2 ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                </div>
                                {dropdownOpen === 2 && (
                                    <ul className="submenu">
                                        <li><Link href="#" onClick={closeMenu}>Vietnam</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Thailand</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Kazakhstan</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Bali</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Dubai</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Bhutan</Link></li>
                                    </ul>
                                )}
                            </div>

                            {/* Category 3 */}
                            <div className="dropdown-item">
                                <div
                                    className="d-flex align-items-center justify-content-between"
                                    onClick={() => toggleDropdown(3)}
                                >
                                    <div className="d-flex align-items-center">
                                        <img src="/assets/img/menu/3.png" alt="trip" className="me-2" />
                                        <span>Domestic Trips</span>
                                    </div>
                                    <i className={`bi ${dropdownOpen === 3 ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                </div>
                                {dropdownOpen === 3 && (
                                    <ul className="submenu">
                                        <li><Link href="#" onClick={closeMenu}>Himachal</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Kashmir</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Kerala</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Rajasthan</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Uttarakhand</Link></li>
                                    </ul>
                                )}
                            </div>

                            {/* Category 4 */}
                            <div className="dropdown-item">
                                <div
                                    className="d-flex align-items-center justify-content-between"
                                    onClick={() => toggleDropdown(4)}
                                >
                                    <div className="d-flex align-items-center">
                                        <img src="/assets/img/menu/4.png" alt="trip" className="me-2" />
                                        <span>Weekend Trips</span>
                                    </div>
                                    <i className={`bi ${dropdownOpen === 4 ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                </div>
                                {dropdownOpen === 4 && (
                                    <ul className="submenu">
                                        <li><Link href="#" onClick={closeMenu}>Chopta Tungnath</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Manali Sissu</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Manali Sissu Kasol</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Jibhi & Tirthan Valley</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Kasol Kheerganga</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Mcleodganj Triund</Link></li>
                                    </ul>
                                )}
                            </div>

                            {/* Category 5 */}
                            <div className="dropdown-item">
                                <div
                                    className="d-flex align-items-center justify-content-between"
                                    onClick={() => toggleDropdown(5)}
                                >
                                    <div className="d-flex align-items-center">
                                        <img src="/assets/img/menu/5.png" alt="trip" className="me-2" />
                                        <span>Backpacking Trips</span>
                                    </div>
                                    <i className={`bi ${dropdownOpen === 5 ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                </div>
                                {dropdownOpen === 5 && (
                                    <ul className="submenu">
                                        <li><Link href="#" onClick={closeMenu}>Spiti Valley</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Leh & Ladakh</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Himachal Backpacking</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Meghalaya</Link></li>
                                    </ul>
                                )}
                            </div>

                            <div className="dropdown-item">
                                <Link href="#" onClick={closeMenu}>
                                    <img src="/assets/img/head-bottom/6.png" alt="trip" className="me-2" />
                                    Corporate Tours
                                </Link>
                            </div>
                        </div>

                        <h4 className="mt-4">More</h4>
                        <ul className="more-links">
                            <li><Link href="#" onClick={closeMenu}>About Us</Link></li>
                            <li><Link href="#" onClick={closeMenu}>Blogs</Link></li>
                            <li><Link href="/careers" onClick={closeMenu}>Careers</Link></li>
                            <li><Link href="/contact" onClick={closeMenu}>Contact Us</Link></li>
                            <li className="early-btn-mobile">
                                <Link href="#" onClick={closeMenu}>Early Bird Offer</Link>
                            </li>
                        </ul>

                        <div className="menu-cta mt-4">
                            <Link className="menu-call" href="tel:+918700923377">
                                <i className="bi bi-whatsapp"></i> +91 8700923377
                            </Link>
                            <Link className="menu-login" href="#">
                                <i className="bi bi-person"></i> Login/Register
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                .mobile-menu-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.5);
                    z-index: 9999;
                    display: flex;
                    justify-content: flex-end;
                    animation: fadeIn 0.3s ease;
                }

                .mobile-menu-content {
                    background: white;
                    width: 85%;
                    max-width: 320px;
                    height: 100%;
                    overflow-y: auto;
                    padding: 20px;
                    box-shadow: -5px 0 15px rgba(0,0,0,0.1);
                    animation: slideIn 0.3s ease;
                }

                .dropdown-item {
                    border-bottom: 1px solid #eee;
                    padding: 12px 0;
                }

                .submenu {
                    list-style: none;
                    padding-left: 30px;
                    margin: 10px 0 0;
                    background: #f9f9f9;
                    border-radius: 8px;
                }

                .submenu li {
                    padding: 8px 0;
                    font-size: 14px;
                }

                .more-links li {
                    padding: 10px 0;
                    border-bottom: 1px solid #eee;
                }

                .early-btn-mobile a {
                    display: block;
                    background: #ff6b35;
                    color: white;
                    text-align: center;
                    padding: 10px;
                    border-radius: 8px;
                    margin: 15px 0;
                    font-weight: bold;
                }

                .menu-cta a {
                    display: flex;
                    align-items: center;
                    padding: 12px 0;
                    color: #333;
                    font-weight: 500;
                }

                .menu-cta a i {
                    margin-right: 8px;
                    font-size: 18px;
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideIn {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }

                @media (max-width: 480px) {
                    .mobile-menu-content {
                        width: 100%;
                    }
                }
            `}</style>
        </>
    );
};

export default Header;