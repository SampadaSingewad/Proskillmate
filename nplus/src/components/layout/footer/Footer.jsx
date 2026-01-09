import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

import googlePlayIcon from "../../../assets/icons/play_store.svg";
import appStoreIcon from "../../../assets/icons/apple_store.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">

        <div className="row gy-5">

          {/* BRAND */}
          <div className="col-lg-4 col-md-6">
            <h2 className="footer-logo">
              N<span>+</span>
            </h2>
            <p className="footer-sub">
              A Sarder® Company
            </p>

            <p className="footer-desc">
              N+® helps professionals build future-ready skills with
              certification-aligned, self-paced learning.
            </p>

            <div className="footer-social">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaYoutube /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
              <a href="#"><FaTwitter /></a>
            </div>
          </div>

          {/* LINKS */}
          <div className="col-lg-4 col-md-6">
            <h5>Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#">Certifications</a></li>
              <li><a href="#">Learning Paths</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-lg-4 col-md-12">
            <h5>Contact</h5>

            <p className="footer-contact">
              📧 <a href="mailto:support@nplus.global">support@nplus.global</a>
            </p>

            <p className="footer-contact">
              📞 <a href="tel:8885638266">(888) 563-8266</a>
            </p>

            <p className="footer-address">
              1460 Broadway, 8th Floor<br />
              New York, NY 10036
            </p>

            <div className="app-buttons">
              <img src={googlePlayIcon} alt="Google Play" />
              <img src={appStoreIcon} alt="App Store" />
            </div>
          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} N+, Inc. All rights reserved.</p>
          <div className="footer-policy">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
