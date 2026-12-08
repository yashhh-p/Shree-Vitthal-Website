import React from "react";
import { useReveal } from "../hooks/useReveal.js";
import Reveal from "../components/Reveal.jsx";

const certs = [
  {
    href: "/images/certificates/uqsr-iso-9001-2015.pdf",
    thumb: "/images/certificates/uqsr-thumb.jpg",
    thumbAlt: "UQSR ISO 9001:2015 certificate preview",
    id: "QMS CERTIFICATION · UQSR GLOBAL",
    title: "ISO 9001:2015",
    text: "Issued by UQSR Global Private Limited, certifying our quality management system for the manufacturing of Diethyl Phthalate at our Tasawade MIDC, Karad facility.",
  },
  {
    href: "/images/certificates/ce-certificate.pdf",
    thumb: "/images/certificates/ce-thumb.jpg",
    thumbAlt: "CE Certificate of Compliance preview",
    id: "CERTIFICATE OF COMPLIANCE",
    title: "CE Certificate",
    text: "Confirms our Di-Ethyl Phthalate (DEP) & fine chemicals meet Medical Device Directive (MDD) 93/42/EEC Class I (Non-Sterile) requirements, assessed by Quality Control Certification, UK.",
  },
];

export default function Certificates() {
  const containerRef = useReveal();

  return (
    <div ref={containerRef}>
      <div className="page-head">
        <div className="wrap">
          <div className="crumb">HOME / CERTIFICATE</div>
          <h1>Certifications &amp; Quality Standards</h1>
          <p>
            Our manufacturing and quality management practices are independently certified
            and benchmarked against international standards.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="cert-grid">
            {certs.map((c) => (
              <Reveal
                key={c.title}
                as="a"
                className="cert-card cert-card-photo"
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="cert-thumb">
                  <img src={c.thumb} alt={c.thumbAlt} />
                </div>
                <span className="cert-id">{c.id}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="view-hint">Open certificate (PDF) →</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="cert-note" as="div">
            <h3>Requesting certificate copies</h3>
            <p>
              Customers and auditors can request digital copies of our ISO 9001:2015
              certificate, Certificate of Analysis (CoA) and material safety documentation for
              any consignment by writing to{" "}
              <a href="mailto:info@shreevitthalchemicals.com" className="link-blue">
                info@shreevitthalchemicals.com
              </a>{" "}
              or using the enquiry form on our Contact page.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
