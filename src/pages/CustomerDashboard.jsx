import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import { supabase } from "../lib/supabase.js";

function formatDate(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function formatDateTime(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : date.toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
}

function enquiryStatusClass(status) {
  const normalizedStatus = (status || "New").toLowerCase();
  if (normalizedStatus === "closed") return "is-closed";
  if (normalizedStatus === "contacted") return "is-contacted";
  return "is-new";
}

function reviewStatusClass(status) {
  const normalizedStatus = (status || "Pending").toLowerCase();
  if (normalizedStatus === "approved") return "is-approved";
  if (normalizedStatus === "rejected") return "is-rejected";
  return "is-pending";
}

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(true);
  const [enquiriesError, setEnquiriesError] = useState("");
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState("");

  const fullName = user.user_metadata?.full_name || "Customer";
  const email = user.email || "Not provided";
  const phone = user.user_metadata?.phone || "Not provided";
  const emailVerified = Boolean(user.email_confirmed_at || user.confirmed_at);

  const loadMyEnquiries = useCallback(async () => {
    setEnquiriesLoading(true);
    setEnquiriesError("");
    try {
      const { data, error } = await supabase
        .from("enquiries")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setEnquiries(data ?? []);
    } catch (error) {
      setEnquiriesError(error?.message || "We couldn't load your enquiries. Please try again.");
    } finally {
      setEnquiriesLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    loadMyEnquiries();
  }, [loadMyEnquiries]);

  const loadMyReviews = useCallback(async () => {
    setReviewsLoading(true);
    setReviewsError("");
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setReviews(data ?? []);
    } catch (error) {
      setReviewsError(error?.message || "We couldn't load your reviews. Please try again.");
    } finally {
      setReviewsLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    loadMyReviews();
  }, [loadMyReviews]);

  const handleLogout = async () => {
    setErrorMessage("");
    setSigningOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      setErrorMessage(error?.message || "We couldn't sign you out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <section className="dashboard-section">
      <div className="wrap">
        <div className="dashboard-hero">
          <div className="crumb">CUSTOMER PORTAL</div>
          <h1>Welcome, {fullName}</h1>
          <p>View your account details and stay connected with Shree Vitthal Chemicals.</p>
        </div>

        {errorMessage && (
          <p className="auth-message auth-message-error dashboard-error" role="alert">
            {errorMessage}
          </p>
        )}

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <span className="dashboard-card-label">Full name</span>
            <div className="dashboard-card-value">{fullName}</div>
          </div>
          <div className="dashboard-card">
            <span className="dashboard-card-label">Email address</span>
            <div className="dashboard-card-value">{email}</div>
          </div>
          <div className="dashboard-card">
            <span className="dashboard-card-label">Phone</span>
            <div className="dashboard-card-value">{phone}</div>
          </div>
          <div className="dashboard-card">
            <span className="dashboard-card-label">Account status</span>
            <div className="dashboard-card-value">
              <span className={`dashboard-status ${emailVerified ? "is-confirmed" : "is-pending"}`}>
                {emailVerified ? "Email verified" : "Pending verification"}
              </span>
            </div>
            <p className="dashboard-card-note">
              Member since {formatDate(user.created_at)}
            </p>
          </div>
        </div>

        <section className="enquiries-section" aria-labelledby="customer-enquiries-title">
          <div className="enquiries-section-head">
            <div>
              <h2 id="customer-enquiries-title">My Enquiries</h2>
              <p>Track the requests you have sent to Shree Vitthal Chemicals.</p>
            </div>
            <button
              className="btn btn-ghost-dark"
              type="button"
              onClick={loadMyEnquiries}
              disabled={enquiriesLoading}
            >
              {enquiriesLoading ? "Refreshing…" : "Refresh"}
            </button>
          </div>

          {enquiriesLoading ? (
            <p className="enquiries-feedback" role="status">Loading your enquiries…</p>
          ) : enquiriesError ? (
            <p className="auth-message auth-message-error" role="alert">
              {enquiriesError}
            </p>
          ) : enquiries.length === 0 ? (
            <p className="enquiries-feedback">You haven't submitted any enquiries yet.</p>
          ) : (
            <div className="table-scroll enquiries-table-scroll">
              <table className="data-table enquiries-table customer-enquiries-table">
                <thead>
                  <tr>
                    <th scope="col">Product / quantity</th>
                    <th scope="col">Message</th>
                    <th scope="col">Submitted</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.map((enquiry) => (
                    <tr key={enquiry.id}>
                      <td>
                        <strong>{enquiry.product || "Product not specified"}</strong>
                        <br />
                        {enquiry.quantity || "Quantity not specified"}
                      </td>
                      <td>
                        <p className="enquiry-message">{enquiry.message || "No message provided."}</p>
                      </td>
                      <td>{formatDateTime(enquiry.created_at)}</td>
                      <td>
                        <span className={`enquiry-status-pill ${enquiryStatusClass(enquiry.status)}`}>
                          {enquiry.status || "New"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="enquiries-section" aria-labelledby="customer-reviews-title">
          <div className="enquiries-section-head">
            <div>
              <h2 id="customer-reviews-title">My Reviews</h2>
              <p>Check the review approval status.</p>
            </div>
            <button
              className="btn btn-ghost-dark"
              type="button"
              onClick={loadMyReviews}
              disabled={reviewsLoading}
            >
              {reviewsLoading ? "Refreshing…" : "Refresh"}
            </button>
          </div>

          {reviewsLoading ? (
            <p className="enquiries-feedback" role="status">Loading your reviews…</p>
          ) : reviewsError ? (
            <p className="auth-message auth-message-error" role="alert">
              {reviewsError}
            </p>
          ) : reviews.length === 0 ? (
            <p className="enquiries-feedback">You haven't submitted any reviews yet.</p>
          ) : (
            <div className="table-scroll enquiries-table-scroll">
              <table className="data-table review-table customer-review-table">
                <thead>
                  <tr>
                    <th scope="col">Review</th>
                    <th scope="col">Rating</th>
                    <th scope="col">Submitted</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((review) => (
                    <tr key={review.id}>
                      <td>
                        <p className="review-comment">{review.comment || "No review text provided."}</p>
                        {review.company && <span className="review-company">{review.company}</span>}
                      </td>
                      <td>{review.rating ? `${review.rating} / 5` : "Not rated"}</td>
                      <td>{formatDateTime(review.created_at)}</td>
                      <td>
                        <span className={`review-status-pill ${reviewStatusClass(review.status)}`}>
                          {review.status || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="dashboard-actions">
          <p>Your account information is associated with your Shree Vitthal sign-in.</p>
          <button
            className="btn btn-solid-blue"
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
          >
            {signingOut ? "Signing out…" : "Logout"}
          </button>
        </div>
      </div>
    </section>
  );
}
