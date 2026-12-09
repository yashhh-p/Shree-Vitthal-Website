import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal.js";
import Reveal from "../components/Reveal.jsx";

const specs = [
  ["Molecular formula", "C12H14O4"],
  ["CAS No.", "84-66-2"],
  ["UN No.", "3082"],
  ["EINECS No.", "201-550-6"],
  ["Physical appearance", "Clear, colourless"],
  ["Odor", "Faint, very mild"],
  ["Colour, Hazen (APHA), max.", "25"],
  ["Solubility", "Soluble in alcohol, aromatic hydrocarbon"],
  ["Specific gravity at 20°C", "1.11 – 1.12"],
  ["Residue on evaporation, % w/w, max.", "0.01"],
  ["Acidity as phthalic acid, % w/w, max.", "0.05"],
  ["Purity by GLC, % w/w, min.", "99.50"],
  ["Water content, % w/w, max.", "0.15"],
  ["Refractive index at 20°C", "1.501 – 1.502"],
  ["Dynamic viscosity at 20°C (milli poise)", "12 – 14"],
];


/* ---- Packaging: `photo` is looked up in /public/images/packaging/.
       If the file isn't there yet, the drawn illustration is shown instead. ---- */
const packOptions = [
  { key: "drum",   title: "Drums",               big: "225 kg", photo: "/images/packaging/drums.jpg",   items: ["Height 930 mm", "Belly diameter 590 mm"] },
  { key: "carboy", title: "Carboys",             big: "35 kg",  photo: "/images/packaging/carboys.jpg", items: [] },
  { key: "ibc",    title: "IBC Container",       big: "1 MT",   photo: "/images/packaging/ibc.jpg",     items: ["Height 1170 mm", "Base 1200 × 1000 mm"] },
  { key: "iso",    title: "ISO Tanks / Tankers", big: "22–24 MT", photo: "/images/packaging/iso-tank.jpg", items: ["Tanker 9 MT onwards"] },
];

/* ---- Testimony reports: add more objects here and they appear automatically.
       Put the PDF in /public/images/reports/ ---- */
const reports = [
  { title: "Intertek Test Report", file: "/images/reports/intertek-test-report.pdf" },
];

/* MSDS / safety data sheet shown at the top of the Applications tab.
   PDF lives in /public/images/msds/ */
const msds = { title: "MSDS PDF Di Ethyl Phthalate", note: "Material Safety Data Sheet · 10 pages", file: "/images/msds/msds-di-ethyl-phthalate.pdf" };

const applications = [
  { title: "Paints & Varnishes", photo: "/images/applications/paints.jpg", text: "A solvent for nitro-cellulose and cellulose acetate in the manufacture of varnishes and paints.", icon: "M12 3c3 4 6 7 6 10a6 6 0 0 1-12 0c0-3 3-6 6-10z" },
  { title: "Fragrances & Perfumes", photo: "/images/applications/perfume.jpg", text: "A fixative and solvent in fragrance and cosmetic formulations.", icon: "M9 3h6v3H9z M7 8h10v13H7z M10 13h4" },
  { title: "Rubber Processing", photo: "/images/applications/rubber.jpg", text: "An additive in polysulfide rubber, reducing shear strength and allowing easier mixing.", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" },
  { title: "Alcohol Denaturant", photo: "/images/applications/denaturant.jpg", text: "Used as an alcohol denaturant in industrial alcohol formulations.", icon: "M9 3h6 M10 3v6l-5 10a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-10V3 M8 15h8" },
  { title: "Rocket Propellants", photo: "/images/applications/rocket.jpg", text: "An ingredient in solid rocket propellants, used to keep plastics flexible.", icon: "M12 2c3 3 4 7 4 10l-2 3h-4l-2-3c0-3 1-7 4-10z M9 15l-3 4 M15 15l3 4 M12 9v1" },
  { title: "Insecticides & Repellents", photo: "/images/applications/insecticide.jpg", text: "A component in the manufacture of insecticides and mosquito repellents.", icon: "M12 8a4 5 0 0 1 4 5v2a4 5 0 0 1-8 0v-2a4 5 0 0 1 4-5z M12 8V5 M8 12H4 M16 12h4 M8 16l-3 2 M16 16l3 2" },
  { title: "Plasticizer", photo: "/images/applications/plasticizer.jpg", pos: "center 30%", text: "Used in plastic packaging films, cosmetic formulations, toiletries and medical tubing.", icon: "M12 3l9 5-9 5-9-5z M3 13l9 5 9-5" },
  { title: "Dye Accelerant", photo: "/images/applications/dye.jpg", pos: "center 40%", text: "A dye accelerant for triacetate dyes in textile processing.", icon: "M3 8c3-3 6 3 9 0s6 3 9 0 M3 15c3-3 6 3 9 0s6 3 9 0" },
];

const labTools = [
  { name: "Gas chromatography (GC)", note: "Purity analysis" },
  { name: "Karl Fischer titration", note: "Water content" },
  { name: "Spectrophotometric equipment", note: "Instrumental analysis" },
];

/* Order and names follow the original website. */
const tabs = [
  { id: "specs", label: "Specifications" },
  { id: "packaging", label: "Packaging" },
  { id: "testimony", label: "Testimony Reports" },
  { id: "applications", label: "Applications" },
  { id: "laboratory", label: "Laboratory" },
];

const glance = [
  { label: "Purity by GLC", value: "99.50", unit: "% min", meter: 100 },
  { label: "Water content", value: "0.15", unit: "% max", meter: 100 },
  { label: "Colour, Hazen (APHA)", value: "25", unit: "max", meter: 100 },
  { label: "Specific gravity, 20°C", value: "1.11–1.12", unit: "", meter: 100 },
];

/* ---------- small pieces ---------- */
const art = {
  drum: (
    <g>
      <ellipse cx="60" cy="24" rx="30" ry="8" /><path d="M30 24v56c0 4.5 13.4 8 30 8s30-3.5 30-8V24" />
      <path d="M30 44c0 4.5 13.4 8 30 8s30-3.5 30-8 M30 62c0 4.5 13.4 8 30 8s30-3.5 30-8" />
      <circle cx="72" cy="24" r="2.5" />
    </g>
  ),
  carboy: (
    <g>
      <path d="M46 14h22v10l12 8c3 2 4 4 4 8v38a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V40c0-4 1-6 4-8l12-8z" />
      <path d="M46 14v-4h22v4 M40 52h34 M40 66h34" /><path d="M84 38c8 0 10 8 0 12" />
    </g>
  ),
  ibc: (
    <g>
      <rect x="24" y="22" width="72" height="56" rx="3" /><path d="M24 40h72 M24 58h72 M42 22v56 M60 22v56 M78 22v56" />
      <rect x="20" y="78" width="80" height="8" /><circle cx="60" cy="16" r="4" />
    </g>
  ),
  iso: (
    <g>
      <rect x="10" y="20" width="100" height="62" rx="2" /><rect x="18" y="30" width="84" height="42" rx="21" />
      <path d="M46 30v42 M74 30v42 M60 30v-6" />
    </g>
  ),
};

function PackArt({ item }) {
  const [ok, setOk] = useState(true);
  return (
    <div className="pt-pack-art">
      {ok && <img src={item.photo} alt={`${item.title} packaging`} loading="lazy" onError={() => setOk(false)} />}
      {!ok && (
        <svg viewBox="0 0 120 100" className="pt-art-svg" role="img" aria-label={`${item.title} illustration`}>
          {art[item.key]}
        </svg>
      )}
    </div>
  );
}

function PdfIcon() {
  return (
    <svg className="pt-pdf" viewBox="0 0 64 80" aria-hidden="true">
      <path className="pt-pdf-body" d="M6 4h36l16 16v52a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" />
      <path className="pt-pdf-fold" d="M42 4l16 16H46a4 4 0 0 1-4-4z" />
      <g transform="translate(6 2) scale(.8)"><path className="pt-pdf-mark" d="M32 24c-3 8-1 16 6 24 6 6 12 6 12 2 0-5-11-5-22 0-8 4-12 10-10 12 3 2 8-6 14-26z" /></g>
      <text x="32" y="69" textAnchor="middle" className="pt-pdf-text">PDF</text>
    </svg>
  );
}

function ReportCard({ r, i }) {
  const ref = useRef(null);
  const move = (e) => {
    const b = ref.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    ref.current.style.setProperty("--ry", `${x * 9}deg`);
    ref.current.style.setProperty("--rx", `${-y * 9}deg`);
  };
  const leave = () => {
    ref.current.style.setProperty("--ry", "0deg");
    ref.current.style.setProperty("--rx", "0deg");
  };
  return (
    <a
      ref={ref}
      className="pt-report"
      style={{ "--i": i }}
      href={r.file}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <span className="pt-frame pt-frame-a" aria-hidden="true" />
      <span className="pt-frame pt-frame-b" aria-hidden="true" />
      <span className="pt-report-face">
        <PdfIcon />
        <span className="pt-report-title">{r.title}</span>
        <span className="pt-report-view">View Report</span>
      </span>
    </a>
  );
}


/* Gas-chromatography trace, drawn from a few gaussian peaks (illustrative). */
const gcPath = (() => {
  const peaks = [[62, 16, 4], [112, 30, 5], [196, 112, 7], [268, 24, 5], [332, 14, 4]];
  let d = "";
  for (let x = 20; x <= 380; x += 2) {
    const y = 150 - peaks.reduce((a, [c, h, w]) => a + h * Math.exp(-((x - c) ** 2) / (2 * w * w)), 0);
    d += `${d ? "L" : "M"}${x} ${y.toFixed(1)} `;
  }
  return d;
})();

function LabArt() {
  const [ok, setOk] = useState(true);
  if (ok) {
    // Drop a photo at /public/images/laboratory/lab.jpg and it replaces the drawing.
    return (
      <>
        <img className="pt-lab-photo-img" src="/images/laboratory/lab.jpg" alt="In-house quality testing laboratory — Shree Vitthal Chemicals" onError={() => setOk(false)} />
        <span className="pt-lab-tag">In-house quality testing lab</span>
      </>
    );
  }
  return (
    <>
      <svg className="pt-gc" viewBox="0 0 400 190" role="img" aria-label="Illustration of a gas chromatography trace with a dominant DEP peak">
        <g className="pt-gc-grid">
          {[40, 80, 120].map((y) => <line key={y} x1="20" x2="380" y1={y} y2={y} />)}
          {[80, 140, 200, 260, 320].map((x) => <line key={x} y1="20" y2="150" x1={x} x2={x} />)}
        </g>
        <line className="pt-gc-axis" x1="20" y1="150" x2="384" y2="150" />
        <path className="pt-gc-line" pathLength="1" d={gcPath} />
        <text className="pt-gc-label" x="196" y="30" textAnchor="middle">DEP</text>
        <text className="pt-gc-note" x="380" y="172" textAnchor="end">retention time</text>
      </svg>
      <span className="pt-lab-tag">Gas chromatography — illustration</span>
    </>
  );
}

const Heading = ({ children }) => (
  <h3 className="pt-heading"><span>{children}</span></h3>
);

export default function Products() {
  const initial = () => {
    const h = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
    return tabs.some((t) => t.id === h) ? h : "specs";
  };
  const [active, setActive] = useState(initial);
  const containerRef = useReveal([active]);
  const btns = useRef({});
  const [ind, setInd] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = btns.current[active];
      if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts && document.fonts.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const choose = (id) => {
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
    const el = btns.current[id];
    if (el) el.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  };

  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.id === active);
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = tabs.length - 1;
    if (n !== null) {
      e.preventDefault();
      choose(tabs[n].id);
      btns.current[tabs[n].id]?.focus();
    }
  };

  return (
    <div ref={containerRef}>
      <div className="page-head">
        <div className="wrap">
          <div className="crumb">HOME / PRODUCT</div>
          <h1>Di Ethyl Phthalate (DEP)</h1>
          <p>Molecular formula C12H14O4 · CAS No. 84-66-2 · UN No. 3082 · EINECS No. 201-550-6</p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="intro-grid" style={{ marginBottom: 40 }}>
            <Reveal>
              <h2>What is DEP?</h2>
              <p>
                Diethyl phthalate (DEP) is a phthalic ester. It is a colourless liquid without
                significant odour, but has a bitter, disagreeable taste. It is denser than
                water, insoluble in water, and soluble in most organic solvents. Diethyl
                phthalate is used as a solvent and vehicle for fragrance and cosmetic
                ingredients, as well as an alcohol denaturant.
              </p>
            </Reveal>
            <Reveal className="intro-figure">
              <svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="0" width="260" height="220" fill="#f6f4ee" />
                <polygon points="130,20 190,55 190,125 130,160 70,125 70,55" fill="none" stroke="#1f3a5f" strokeWidth="2" />
                <line x1="130" y1="160" x2="130" y2="185" stroke="#c17817" strokeWidth="2" />
                <line x1="70" y1="55" x2="30" y2="35" stroke="#c17817" strokeWidth="2" />
                <line x1="190" y1="55" x2="230" y2="35" stroke="#c17817" strokeWidth="2" />
                <circle cx="30" cy="30" r="6" fill="#c17817" />
                <circle cx="230" cy="30" r="6" fill="#c17817" />
                <circle cx="130" cy="192" r="6" fill="#c17817" />
              </svg>
              <div className="figure-caption">DIETHYL PHTHALATE — STRUCTURAL OUTLINE</div>
            </Reveal>
          </div>

          {/* ───── Tab bar ───── */}
          <div className="pt-tabs" role="tablist" aria-label="Product information" onKeyDown={onKey}>
            <div className="pt-tabs-inner">
              <span className="pt-ind" aria-hidden="true" style={{ transform: `translateX(${ind.left}px)`, width: ind.width }} />
              {tabs.map((t) => (
                <button
                  key={t.id}
                  ref={(el) => (btns.current[t.id] = el)}
                  id={`tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={active === t.id}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={active === t.id ? 0 : -1}
                  className={`pt-tab ${active === t.id ? "is-active" : ""}`}
                  onClick={() => choose(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-stage">
            {/* ───── Specifications ───── */}
            {active === "specs" && (
              <div className="pt-panel" role="tabpanel" id="panel-specs" aria-labelledby="tab-specs">
                <div className="pt-glance">
                  {glance.map((g, i) => (
                    <Reveal className="pt-glance-card" key={g.label} style={{ "--i": i, "--m": `${g.meter}%` }}>
                      <span className="pt-glance-label">{g.label}</span>
                      <b>{g.value}<small>{g.unit}</small></b>
                      <i className="pt-meter" aria-hidden="true" />
                    </Reveal>
                  ))}
                </div>
                <div className="table-scroll">
                  <table className="data-table pt-table">
                    <caption>TECHNICAL SPECIFICATION — DIETHYL PHTHALATE (DEP)</caption>
                    <thead><tr><th>Parameter</th><th>Value</th></tr></thead>
                    <tbody>
                      {specs.map(([k, v], i) => (
                        <tr key={k} style={{ "--i": i }}>
                          <td>{k}</td>
                          <td>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ───── Packaging ───── */}
            {active === "packaging" && (
              <div className="pt-panel" role="tabpanel" id="panel-packaging" aria-labelledby="tab-packaging">
                <div className="pack-banner pt-banner">
                  <div className="pt-banner-img" role="img" aria-label="Bulk storage tanks — Shree Vitthal Chemicals, Tasawade MIDC" />
                  <div className="pack-banner-caption">BULK LIQUID STORAGE &amp; HANDLING — TASAWADE MIDC, KARAD</div>
                </div>
                <p>We supply DEP in HDPE barrels, MS and GI drums. Size and specifications are given below.</p>
                <div className="pt-pack-grid">
                  {packOptions.map((p, i) => (
                    <Reveal as="article" className="pt-pack" key={p.key} style={{ "--i": i }}>
                      <PackArt item={p} />
                      <div className="pt-pack-body">
                        <h4>{p.title}</h4>
                        <div className="pt-pack-big">{p.big}</div>
                        {p.items.length > 0 && <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {/* ───── Testimony Reports ───── */}
            {active === "testimony" && (
              <div className="pt-panel pt-testimony" role="tabpanel" id="panel-testimony" aria-labelledby="tab-testimony">
                <Heading>Testimony Reports</Heading>
                <div className="pt-report-row reveal" data-reveal>
                  {reports.map((r, i) => <ReportCard key={r.title} r={r} i={i} />)}
                </div>
              </div>
            )}

            {/* ───── Applications ───── */}
            {active === "applications" && (
              <div className="pt-panel" role="tabpanel" id="panel-applications" aria-labelledby="tab-applications">
                <a className="pt-msds" href={msds.file} target="_blank" rel="noopener noreferrer">
                  <span className="pt-msds-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5 M9 13h6 M9 17h4" />
                    </svg>
                  </span>
                  <span className="pt-msds-text">
                    <b>{msds.title}</b>
                    <small>{msds.note}</small>
                  </span>
                  <span className="pt-msds-open">View PDF</span>
                </a>
                <p>Di Ethyl Phthalate is used as:</p>
                <div className="pt-apps">
                  {applications.map((a, i) => (
                    <Reveal className={`pt-app ${a.photo ? "has-photo" : ""}`} key={a.title} style={{ "--i": i }}>
                      {a.photo && (
                        <div className="pt-app-photo">
                          <img src={a.photo} alt={`${a.title} — application of Di Ethyl Phthalate`} loading="lazy" style={a.pos ? { objectPosition: a.pos } : undefined} />
                        </div>
                      )}
                      <span className="pt-app-ico" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={a.icon} /></svg>
                      </span>
                      <div>
                        <h4>{a.title}</h4>
                        <p>{a.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {/* ───── Laboratory ───── */}
            {active === "laboratory" && (
              <div className="pt-panel" role="tabpanel" id="panel-laboratory" aria-labelledby="tab-laboratory">
                <div className="pt-lab">
                  <Reveal className="pt-lab-photo">
                    <LabArt />
                  </Reveal>
                  <Reveal className="pt-lab-copy">
                    <h3>In-House Testing Lab</h3>
                    <p>
                      Our company has always aspired to deliver flawless quality of material to
                      the client. Our laboratory has all the necessary equipment set up for the
                      preparation of samples and standards for various analyses of liquids and
                      solids. We are supported by a diligent team of quality experts who conduct
                      assurance tests on every product, checking a range of parameters to make
                      sure our clients receive the desired quality every time.
                    </p>
                    <h3 style={{ marginTop: 22 }}>Gas Chromatography (GC)</h3>
                    <p>
                      Gas chromatography is a common analytical technique used to separate and
                      analyse volatile and semi-volatile compounds in a mixture. GC-MS
                      instruments can be applied to both qualitative and quantitative analysis
                      required across chemical fields, offering high peak capacity and the
                      ability to separate hundreds of compounds efficiently.
                    </p>
                  </Reveal>
                </div>
                <Reveal as="ul" className="pt-tools">
                  {labTools.map((t, i) => (
                    <li key={t.name} style={{ "--i": i }}>
                      <b>{t.name}</b>
                      <span>{t.note}</span>
                    </li>
                  ))}
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="on-blue section-tight center">
        <Reveal className="wrap">
          <h2>Need a quote for bulk DEP supply?</h2>
          <p style={{ margin: "0 auto 20px" }}>
            Share your quantity, packaging preference and delivery location — we'll respond
            with specification sheets and pricing.
          </p>
          <Link to="/contact" className="btn btn-amber">
            Contact Our Sales Team
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
