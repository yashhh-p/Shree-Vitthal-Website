import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useEnquiry } from "../context/EnquiryContext.jsx";
import useAuth from "../hooks/useAuth.js";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Product" },
  { to: "/images/brochure.pdf", label: "E-Brochure", external: true },
  { to: "/certificates", label: "Certificate" },
  { to: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [authError, setAuthError] = useState("");
  const { open } = useEnquiry();
  const { user, role, loading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    setAuthError("");
    setNavOpen(false);
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      setAuthError(error?.message || "We couldn't sign you out. Please try again.");
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      const maxScroll = Math.max(root.scrollHeight - window.innerHeight, 0);
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      root.style.setProperty("--scroll-progress", String(progress));
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.style.removeProperty("--scroll-progress");
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="topbar">
        <div className="wrap topbar-row">
          <div className="topbar-info">
            <span className="topbar-badge">ISO 9001:2015 Certified</span>
            <a href="tel:+919552538073">+91 95525 38073</a>
            <a href="mailto:info@shreevitthalchemicals.com">info@shreevitthalchemicals.com</a>
            <a className="topbar-email2" href="mailto:aliyaexpo@shreevitthalchemicals.com">aliyaexpo@shreevitthalchemicals.com</a>
          </div>
          <div className="topbar-social">
            <a href="https://www.facebook.com/people/Shree-Vitthal-Chemicals/100093441634796/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
            <a href="https://www.linkedin.com/company/96477805/admin/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wrap nav-row">
          <NavLink to="/" className="brand" onClick={() => setNavOpen(false)}>
            <span className="brand-logo-frame">
              <img className="brand-logo" src="/images/logo.png" alt="Shree Vitthal Chemicals — Manufacturer of Di-Ethyl Phthalate (DEP) & Fine Chemicals" />
            </span>
          </NavLink>

          <button
            className={`nav-toggle ${navOpen ? "is-open" : ""}`}
            aria-label="Toggle navigation"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((v) => !v)}
          >
            <span></span>
          </button>

          <nav className={`main-nav ${navOpen ? "is-open" : ""}`}>
            <ul>
              {links.map((l) =>
                l.external ? (
                  <li key={l.label}>
                    <a href={l.to} target="_blank" rel="noopener noreferrer" onClick={() => setNavOpen(false)}>
                      {l.label}
                    </a>
                  </li>
                ) : (
                  <li key={l.label}>
                    <NavLink to={l.to} end={l.end} onClick={() => setNavOpen(false)}>
                      {l.label}
                    </NavLink>
                  </li>
                )
              )}
              {!loading && (
                user ? (
                  <>
                    <li>
                      <NavLink
                        to={role === "admin" ? "/admin" : "/dashboard"}
                        onClick={() => setNavOpen(false)}
                      >
                        {role === "admin" ? "Admin Panel" : "Dashboard"}
                      </NavLink>
                    </li>
                    <li>
                      <button className="nav-cta" type="button" onClick={handleLogout}>
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <li>
                    <NavLink to="/login" onClick={() => setNavOpen(false)}>
                      Login / Sign Up
                    </NavLink>
                  </li>
                )
              )}
              <li>
                <button
                  className="nav-cta"
                  onClick={() => {
                    setNavOpen(false);
                    open();
                  }}
                >
                  Enquiry
                </button>
              </li>
              {authError && (
                <li className="nav-auth-error" role="alert">
                  {authError}
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
