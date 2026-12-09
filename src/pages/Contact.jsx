import React from "react";
import { useReveal } from "../hooks/useReveal.js";
import Reveal from "../components/Reveal.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

export default function Contact() {
  const containerRef = useReveal();

  return (
    <div ref={containerRef}>
      <div className="page-head">
        <div className="wrap">
          <div className="crumb">HOME / CONTACT US</div>
          <h1>Get in Touch</h1>
          <p>
            Reach our office in Karad, or send us your requirement and we'll respond with
            specifications, pricing and availability.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap contact-grid">
          <Reveal>
            <Reveal className="office-card">
              <h4>Unit 1 — Office</h4>
              <p>Plot No. B-54, Tasawade M.I.D.C.,</p>
              <p>Karad, Satara – 415109 (MH), India</p>
            </Reveal>
            <Reveal className="office-card">
              <h4>Unit 2</h4>
              <p>Plot No. A-7, Shalgaon-Bombalewadi,</p>
              <p>Kadegaon, Sangli – 415304 (MH), India</p>
            </Reveal>

            <Reveal className="contact-line">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.4 2.1L8 9.9a16 16 0 006 6l1.4-1.4a2 2 0 012.1-.4c.9.3 1.8.5 2.7.6a2 2 0 011.8 2.2z" />
              </svg>
              <div>
                <a href="tel:+919552538073">+91 95525 38073</a>
              </div>
            </Reveal>
            <Reveal className="contact-line">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 4h16v16H4z" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              <div>
                <a href="mailto:info@shreevitthalchemicals.com">info@shreevitthalchemicals.com</a>
                <br />
                <a href="mailto:aliyaexpo@shreevitthalchemicals.com">aliyaexpo@shreevitthalchemicals.com</a>
              </div>
            </Reveal>
            <Reveal className="contact-line">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20 21c0-4.4-3.6-8-8-8s-8 3.6-8 8" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <div>
                <a href="https://www.facebook.com/people/Shree-Vitthal-Chemicals/100093441634796/" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>{" "}
                ·{" "}
                <a href="https://www.linkedin.com/company/96477805/admin/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </div>
            </Reveal>

            <Reveal className="map-frame">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15232.293494342097!2d74.1129367!3d17.360202!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1878d1e14683f%3A0x7f22d88080c55e74!2sShree%20vitthal%20chemicals%20B-54%20Tasawade%20M.I.D.C%20Karad!5e0!3m2!1sen!2sin!4v1686746025499!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shree Vitthal Chemicals location map"
              />
            </Reveal>
          </Reveal>

          <Reveal>
            <h3 style={{ marginBottom: 6 }}>Send an Enquiry</h3>
            <p>
              Tell us about your requirement — quantity, packaging and delivery location —
              and our team will respond with specifications and pricing.
            </p>
            <EnquiryForm variant="full" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
