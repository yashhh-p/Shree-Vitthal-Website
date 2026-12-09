import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal.js";
import { useCountUp } from "../hooks/useCountUp.js";
import { useEnquiry } from "../context/EnquiryContext.jsx";
import Reveal from "../components/Reveal.jsx";
import DepMolecule from "../components/DepMolecule.jsx";

const pillars = [
  {
    id: "perception",
    tab: "Our Perception",
    lead: "To become a global champion in our sector.",
    body:
      "Our vision is to become a global champion in our sector by serving better value-added services to you, our valued customers — to their satisfaction, within time and budget.",
  },
  {
    id: "expedition",
    tab: "Our Expedition",
    lead: "Premium-quality material, matched to your end product.",
    body:
      "Our mission is to serve premium-quality material to our customers to meet their required end-product results. We believe in and invest in research, development and innovative solutions for every customer need — staying in continuous interaction with our customers, sharing new ideas and product improvements at a competitive price.",
  },
  {
    id: "quality",
    tab: "Our Quality Approach",
    lead: "Product quality earns loyalty and builds brand recognition.",
    body:
      "We understand that product quality earns customer loyalty and builds brand recognition. We supply high-quality products that satisfy customer needs, serve their purpose, and meet industry standards. Shree Vitthal Chemicals has fully equipped labs with:",
    chips: ["Gas chromatography (GC)", "Karl Fischer titration", "Spectrophotometric equipment"],
  },
];

function Founded() {
  // counts 1990 → 2011 so the year "rolls" into place
  const [ref, value] = useCountUp(21, { duration: 1800 });
  return (
    <span ref={ref} className="ab-fact-num" aria-label="2011">
      {1990 + Math.round(value)}
    </span>
  );
}

export default function About() {
  const containerRef = useReveal();
  const bgRef = useRef(null);
  const [active, setActive] = useState(0);
  const { open } = useEnquiry();

  // gentle parallax on the banner photo (skipped for reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (bgRef.current) bgRef.current.style.transform = `translate3d(0, ${Math.min(window.scrollY, 500) * 0.22}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const p = pillars[active];

  return (
    <div ref={containerRef} className="about-page">
      {/* ───────── Banner ───────── */}
      <section className="ab-hero">
        <div className="ab-hero-photo" aria-hidden="true">
          <div className="ab-hero-bg" ref={bgRef} />
        </div>
        <div className="ab-hero-scrim" aria-hidden="true" />
        <div className="wrap ab-hero-inner">
          <div className="ab-hero-copy">
            <div className="crumb">
              <Link to="/">HOME</Link> / ABOUT US
            </div>
            <h1 className="ab-title" aria-label="About Us">
              <span className="ab-title-line"><span>About <em>Us</em></span></span>
            </h1>
            <p className="ab-hero-subtitle">To become a global champion in our sector.</p>
          </div>
          <DepMolecule />
        </div>
      </section>

      {/* ───────── Welcome ───────── */}
      <section className="ab-welcome">
        <div className="wrap ab-welcome-grid">
          <Reveal className="ab-welcome-copy">
            <h2 className="ab-h2">
              Welcome to Shree Vitthal Chemicals
              <i className="ab-rule" aria-hidden="true" />
            </h2>
            <p>
              Shree Vitthal Chemicals is a company founded in 2011 for the manufacture of
              di-ethyl phthalate (DEP) and fine chemicals in specialty phthalate chemistry, to
              cater to the ever-growing demand of the chemical industry worldwide. Shree
              Vitthal Chemicals is an ISO 9001:2015-certified company. We are also registered
              members of Intertek India Pvt. Ltd., an international standard laboratory.
            </p>
            <p>
              We are a quality supplier of chemical products and services with capabilities
              including a world-class manufacturing facility, an in-house quality testing lab,
              and bulk liquid and solid storage and handling facility near Karad. We maintain
              strong relationships with both domestic and foreign producers of chemical raw
              materials, packing materials and allied services, which ensure an uninterrupted
              supply of necessary goods and services even during tough economic conditions. We
              continue to strive for excellence and reliability, working to be the most
              preferred supplier of goods and services among our customers.
            </p>
            <p>
              At Shree Vitthal Chemicals, we offer flexibility in product specifications,
              packing preferences and labelling requirements, to suit the ever-changing needs
              of customers and help them stay ahead of competitors in their product line.
            </p>
          </Reveal>

          <Reveal className="ab-frame" aria-label="Laboratory testing at Shree Vitthal Chemicals">
            <div className="ab-lattice" aria-hidden="true" />
            <div className="ab-corner" aria-hidden="true" />
            <div className="ab-photo" role="img" aria-label="Chemist holding a laboratory flask">
              <div className="ab-photo-img" />
            </div>
            <div className="ab-badge">
              <b>ISO 9001:2015</b>
              <span>Certified · Intertek-registered lab</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── Values (interactive) ───────── */}
      <section className="ab-values">
        <div className="wrap">
          <Reveal className="ab-values-head">
            <h2>Our Perception, Expedition &amp; Values</h2>
          </Reveal>

          <div className="ab-values-grid">
            <Reveal className="ab-tabs" role="group" aria-label="Company values">
              {pillars.map((it, i) => (
                <button
                  key={it.id}
                  type="button"
                  className={`ab-tab ${i === active ? "is-active" : ""}`}
                  aria-pressed={i === active}
                  aria-controls="ab-panel"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                >
                  <span className="ab-tab-bar" aria-hidden="true" />
                  {it.tab}
                </button>
              ))}
            </Reveal>

            <Reveal className="ab-panel" id="ab-panel" aria-live="polite">
              <div className="ab-panel-body" key={p.id}>
                <p className="ab-lead">{p.lead}</p>
                <p className="ab-body">{p.body}</p>
                {p.chips && (
                  <ul className="ab-chips">
                    {p.chips.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── Facts + CTA ───────── */}
      <section className="ab-facts">
        <div className="wrap">
          <div className="ab-facts-row">
            <Reveal className="ab-fact">
              <span className="ab-fact-label">Founded</span>
              <Founded />
            </Reveal>
            <Reveal className="ab-fact">
              <span className="ab-fact-label">Certification</span>
              <span className="ab-fact-num ab-fact-num-sm">ISO 9001:2015</span>
            </Reveal>
            <Reveal className="ab-fact">
              <span className="ab-fact-label">Lab membership</span>
              <span className="ab-fact-num ab-fact-num-sm">Intertek India Pvt. Ltd.</span>
            </Reveal>
          </div>

          <Reveal className="ab-cta">
            <p>Need DEP in your own specification, packing or labelling?</p>
            <div className="ab-cta-actions">
              <button type="button" className="btn btn-amber" onClick={open}>Send an enquiry</button>
              <Link to="/certificates" className="btn btn-outline">View certificates</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
