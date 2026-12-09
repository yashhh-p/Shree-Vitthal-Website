import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal.js";
import { useCountUp } from "../hooks/useCountUp.js";
import Reveal from "../components/Reveal.jsx";
import Reviews from "../components/Reviews.jsx";

/* Same six slides as the live site, in the same order.
   Replace any image path with the live site's slider photo
   (https://shreevitthalchemicals.com/images/main-slider/slider/N.jpg)
   by saving it into /public/images/hero/ and editing the path here. */
const slides = [
  "/images/hero/plant-tower.jpg",
  "/images/hero/plant-tanks.jpg",
  "/images/hero/lab-testing.jpg",
  "/images/hero/plant-tanks.jpg",
  "/images/hero/lab-testing.jpg",
  "/images/hero/plant-tower.jpg",
];

const captions = [
  "MANUFACTURER OF DI-ETHYL PHTHALATE",
  "20 YEARS OF MANUFACTURING EXPERIENCE",
  "EXCELLENT QUALITY WITH CUSTOMER SATISFACTION",
  "PROMPT SERVICES",
  "IN-HOUSE QUALITY TESTING LAB FACILITIES",
  "PRESENCE ACROSS THE WORLD",
];

function Stat({ end, suffix = "", label, decimals = 0 }) {
  const [ref, value] = useCountUp(end, { decimals });
  return (
    <div className="stat reveal" ref={ref} data-reveal>
      <b>
        {value}
        {suffix}
      </b>
      <span>{label}</span>
    </div>
  );
}

export default function Home() {
  const containerRef = useReveal();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, []);

  const prev = () => setSlide((s) => (s - 1 + slides.length) % slides.length);
  const next = () => setSlide((s) => (s + 1) % slides.length);

  return (
    <div ref={containerRef}>
      <section className="hero">
        <div className="hero-slides">
          {slides.map((src, i) => (
            <div key={i} className={`hero-slide ${i === slide ? "is-active" : ""}`}>
              <div className="bg" style={{ backgroundImage: `url(${src})` }} />
            </div>
          ))}
          <div className="hero-scrim" />
        </div>

        <button className="hero-arrow hero-arrow-prev" onClick={prev} aria-label="Previous slide">
          ❮
        </button>
        <button className="hero-arrow hero-arrow-next" onClick={next} aria-label="Next slide">
          ❯
        </button>

        <div className="wrap hero-inner">
          <div>
            <div className="hero-caption is-active">{captions[slide]}</div>
            <h1 className="hero-anim">
              Manufacturer of Di-Ethyl Phthalate, built on 20 years of process discipline
            </h1>
            <p className="lead hero-anim">
              An ISO 9001:2015-certified producer of DEP and specialty phthalate fine
              chemicals, with in-house quality testing and bulk handling facilities serving
              customers across India and abroad.
            </p>
            <div className="hero-actions hero-anim">
              <Link to="/products" className="btn btn-amber">
                View Product Specifications
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Talk to Our Team
              </Link>
            </div>
          </div>
          <a className="hero-scroll-cue" href="#home-intro" aria-label="Scroll to company introduction">
            <span />
          </a>
        </div>

        <div className="hero-dots">
          <div className="wrap">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`hero-dot ${i === slide ? "is-active" : ""}`}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="hero-stats">
          <div className="wrap">
            <Stat end={2011} label="Year established" />
            <div className="stat reveal" data-reveal>
              <b>ISO 9001:2015</b>
              <span>Quality certified</span>
            </div>
            <Stat end={2} label="Manufacturing units" />
            <Stat end={99.5} suffix="%" decimals={1} label="Min. DEP purity" />
          </div>
        </div>
      </section>

      <section id="home-intro">
        <div className="wrap intro-grid">
          <Reveal className="intro-figure">
            <img src="/images/hero/plant-tanks.jpg" alt="Shree Vitthal Chemicals manufacturing and storage facility near Karad" />
            <div className="figure-caption">MANUFACTURING &amp; STORAGE FACILITY — TASAWADE MIDC, KARAD</div>
          </Reveal>
          <Reveal>
            <h2>Welcome to Shree Vitthal Chemicals</h2>
            <p>
              Shree Vitthal Chemicals was founded in 2011 for the manufacture of di-ethyl
              phthalate (DEP) and fine chemicals in specialty phthalate chemistry, catering to
              the ever-growing demand of the chemical industry worldwide. We are an ISO
              9001:2015-certified company and a registered member of Intertek India Pvt. Ltd.,
              an international standard laboratory.
            </p>
            <p>
              We are a quality supplier of chemical products and services with capabilities
              that include a world-class manufacturing facility, an in-house quality testing
              lab, and bulk liquid and solid storage and handling near Karad. Our strong
              relationships with domestic and foreign producers of raw materials, packing
              materials and allied services ensure an uninterrupted supply of goods, even
              during difficult economic conditions.
            </p>
            <p>
              We offer flexibility in product specifications, packing preferences and
              labelling requirements — helping our customers stay ahead among competitors as
              their needs evolve.
            </p>
            <Link to="/about" className="btn btn-solid-blue">
              More About Us
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="on-paper-dim">
        <div className="wrap">
          <Reveal className="section-head" as="div">
            <h2>Our Perception, Expedition &amp; Values</h2>
            <p>
              The principles that guide how we manufacture, package and deliver DEP to
              customers around the world.
            </p>
          </Reveal>
          <div className="value-grid">
            {[
              {
                n: "01",
                t: "Our Perception",
                d: "Our vision is to become a global champion in our sector, serving better value-added services to our customers, to their satisfaction, within time and budget.",
              },
              {
                n: "02",
                t: "Our Expedition",
                d: "Our mission is to serve premium-quality material that meets our customers' required end-product results — investing in research, development and innovative, competitively priced solutions.",
              },
              {
                n: "03",
                t: "Our Values",
                jsx: (
                  <>
                    <b>D</b> — Discover the Difference Here
                    <br />
                    <b>E</b> — Excellent Quality
                    <br />
                    <b>P</b> — Prompt Services
                  </>
                ),
              },
            ].map((v) => (
              <Reveal key={v.n} className="value-card">
                <span className="letter">{v.n}</span>
                <h3>{v.t}</h3>
                <p>{v.jsx || v.d}</p>
                <Link to="/about">More Detail</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap product-panel">
          <Reveal className="product-visual">
            <img src="/images/hero/lab-testing.jpg" alt="In-house quality testing lab — Shree Vitthal Chemicals" />
            <table className="spec-mini">
              <tbody>
                <tr>
                  <th>Component</th>
                  <td>Diethyl Phthalate</td>
                </tr>
                <tr>
                  <th>CAS No.</th>
                  <td>84-66-2</td>
                </tr>
                <tr>
                  <th>EC No.</th>
                  <td>201-550-6</td>
                </tr>
                <tr>
                  <th>Molar mass</th>
                  <td>222.24 g/mol</td>
                </tr>
              </tbody>
            </table>
          </Reveal>
          <Reveal>
            <div className="section-head" style={{ marginBottom: 18 }}>
              <h2>Di Ethyl Phthalate (DEP)</h2>
            </div>
            <p>
              Diethyl phthalate (DEP) is a phthalic ester — a colourless liquid without
              significant odour, with a bitter, disagreeable taste. It is denser than water,
              insoluble in water, and soluble in most organic solvents. DEP is used as a
              solvent and vehicle for fragrance and cosmetic ingredients, and as an alcohol
              denaturant.
            </p>
            <Link to="/products" className="btn btn-solid-blue">
              Read Full Specification
            </Link>
          </Reveal>
        </div>
      </section>

      <Reviews />
    </div>
  );
}
