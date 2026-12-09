import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Reveal from "./Reveal.jsx";
import { approvedReviews } from "../data/reviews.js";
import { useReveal } from "../hooks/useReveal.js";
import useAuth from "../hooks/useAuth.js";
import { supabase } from "../lib/supabase.js";

const EMPTY_REVIEW = { name: "", company: "", rating: 0, text: "", website: "" };

function Stars({ value, size = 18 }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`} style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= value ? "on" : ""}>★</span>
      ))}
    </span>
  );
}

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="star-picker" role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          className={n <= (hover || value) ? "on" : ""}
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(n)}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function ReviewModal({ open, onClose, user }) {
  const [v, setV] = useState(() => ({
    ...EMPTY_REVIEW,
    name: user?.user_metadata?.full_name || "",
  }));
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    const name = user?.user_metadata?.full_name;
    if (name) setV((current) => ({ ...current, name: current.name || name }));
  }, [user]);

  const close = () => {
    onClose();
    setTimeout(() => {
      setV({ ...EMPTY_REVIEW, name: user?.user_metadata?.full_name || "" });
      setStatus("idle");
      setErrorMessage("");
    }, 250);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (v.website) return; // bot
    if (!v.rating) {
      setStatus("norating");
      return;
    }
    if (v.text.trim().length < 10) {
      setErrorMessage("Please write at least 10 characters about your experience.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMessage("");

    try {
      const { error } = await supabase.from("reviews").insert({
        user_id: user?.id || null,
        name: v.name.trim(),
        company: v.company.trim() || null,
        rating: v.rating,
        comment: v.text.trim(),
        status: "Pending",
      });

      if (error) throw error;
      setStatus("sent");
    } catch (error) {
      setErrorMessage(error?.message || "We couldn't submit your review. Please try again.");
      setStatus("error");
    }
  };

  return createPortal(
    <div className={`modal-backdrop ${open ? "is-open" : ""}`} onClick={close}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="review-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" onClick={close}>&times;</button>
        <h3 id="review-title">Write a Review</h3>

        {status === "sent" ? (
          <div className="review-thanks">
            <p className="form-note form-note-success">
              Thank you, {v.name.split(" ")[0] || "there"}! Your review has been submitted for approval. It will appear publicly once approved.
            </p>
            <button type="button" className="btn btn-ghost-dark" onClick={close} style={{ marginTop: 12 }}>Close</button>
          </div>
        ) : (
          <>
            <p>Tell others about your experience with Shree Vitthal Chemicals.</p>
            <form className="enquiry-form" onSubmit={submit}>
              <div className="form-field">
                <label>Your rating</label>
                <StarPicker
                  value={v.rating}
                  onChange={(n) => {
                    setV((current) => ({ ...current, rating: n }));
                    setStatus("idle");
                    setErrorMessage("");
                  }}
                />
                {status === "norating" && <span className="form-note" style={{ color: "#b3261e" }}>Please choose a star rating.</span>}
              </div>
              <div className="form-field">
                <label htmlFor="rv-name">Name</label>
                <input id="rv-name" type="text" required maxLength={60} value={v.name} onChange={(e) => { setV((current) => ({ ...current, name: e.target.value })); setStatus("idle"); setErrorMessage(""); }} />
              </div>
              <div className="form-field">
                <label htmlFor="rv-co">Company (optional)</label>
                <input id="rv-co" type="text" maxLength={80} value={v.company} onChange={(e) => { setV((current) => ({ ...current, company: e.target.value })); setStatus("idle"); setErrorMessage(""); }} />
              </div>
              <div className="form-field">
                <label htmlFor="rv-text">Your review</label>
                <textarea id="rv-text" rows={4} required minLength={10} maxLength={600} value={v.text} onChange={(e) => { setV((current) => ({ ...current, text: e.target.value })); setStatus("idle"); setErrorMessage(""); }} />
              </div>
              {/* hidden spam trap */}
              <input className="hp-field" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.website} onChange={(e) => setV((current) => ({ ...current, website: e.target.value }))} />
              <button type="submit" className="btn btn-solid-blue" disabled={status === "sending"}>
                {status === "sending" ? "Submitting…" : "Submit Review"}
              </button>
              {status === "error" && (
                <p className="auth-message auth-message-error" role="alert">
                  {errorMessage}
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

export default function Reviews() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [databaseReviews, setDatabaseReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const closeModal = useCallback(() => setOpen(false), []);

  const loadApprovedReviews = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("status", "Approved")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setDatabaseReviews(data ?? []);
    } catch (error) {
      setErrorMessage(error?.message || "We couldn't load customer reviews right now.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApprovedReviews();
  }, [loadApprovedReviews]);

  const all = [
    ...databaseReviews.map((review) => ({
      ...review,
      key: `database-${review.id}`,
      text: review.comment || "",
    })),
    ...approvedReviews.map((review, index) => ({
      ...review,
      key: `static-${index}`,
    })),
  ];
  const revealRef = useReveal([all.length]);

  return (
    <section className="on-blue" ref={revealRef}>
      <div className="wrap">
        <Reveal className="section-head">
          <h2>What Our Clients Say</h2>
          <button type="button" className="btn btn-outline review-btn" onClick={() => setOpen(true)}>
            Write a Review
          </button>
        </Reveal>

        <div className="testi-grid">
          {all.map((t, i) => (
            <Reveal key={t.key} className="testi-card">
              <span className="quote-mark">&#8220;</span>
              {t.rating > 0 && <Stars value={t.rating} />}
              <p>{t.text}</p>
              <div className="testi-name">
                {t.name}
                {t.company ? <small> · {t.company}</small> : null}
              </div>
            </Reveal>
          ))}
        </div>
        {loading && <p className="reviews-feedback" role="status">Loading approved reviews…</p>}
        {errorMessage && (
          <p className="reviews-feedback reviews-feedback-error" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
      <ReviewModal open={open} onClose={closeModal} user={user} />
    </section>
  );
}
