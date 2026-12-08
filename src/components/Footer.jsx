import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-logo-frame">
              <img className="brand-logo" src="/images/logo.png" alt="Shree Vitthal Chemicals logo" />
            </span>
          </Link>
          <p>
            Founded in 2011 for the manufacture of di-ethyl phthalate and fine chemicals in
            specialty phthalate chemistry, serving the ever-growing demand of the chemical
            industry worldwide.
          </p>
        </div>

        <div>
          <h5>Useful Links</h5>
          <ul className="footer-links">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/products">Product</Link></li>
            <li><a href="/images/brochure.pdf" target="_blank" rel="noopener noreferrer">E-Brochure</a></li>
            <li><Link to="/certificates">Certificate</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h5>Reach Us</h5>
          <ul className="footer-contact">
            <li><b>Unit 1 — Office</b>Plot No. B-54, Tasawade M.I.D.C., Karad, Satara – 415109 (MH), India</li>
            <li><b>Unit 2</b>Plot No. A-7, Shalgaon-Bombalewadi, Kadegaon, Sangli – 415304 (MH), India</li>
            <li><b>Phone</b><a href="tel:+919552538073">+91 95525 38073</a></li>
            <li><b>Email</b><a href="mailto:info@shreevitthalchemicals.com">info@shreevitthalchemicals.com</a><br /><a href="mailto:aliyaexpo@shreevitthalchemicals.com">aliyaexpo@shreevitthalchemicals.com</a></li>
          </ul>
        </div>

        <div className="footer-map">
          <h5>Location</h5>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15232.293494342097!2d74.1129367!3d17.360202!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1878d1e14683f%3A0x7f22d88080c55e74!2sShree%20vitthal%20chemicals%20B-54%20Tasawade%20M.I.D.C%20Karad!5e0!3m2!1sen!2sin!4v1686746025499!5m2!1sen!2sin"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Shree Vitthal Chemicals location"
          />
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Shree Vitthal Chemicals. All rights reserved.</span>
          <span>ISO 9001:2015 Certified Company</span>
        </div>
      </div>
    </footer>
  );
}
