import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import { supabase } from "../lib/supabase.js";

const ENQUIRY_STATUSES = ["New", "Contacted", "Closed"];
const REVIEW_STATUSES = ["Pending", "Approved", "Rejected"];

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

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(true);
  const [enquiriesError, setEnquiriesError] = useState("");
  const [statusError, setStatusError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState("");
  const [reviewActionError, setReviewActionError] = useState("");
  const [reviewActionId, setReviewActionId] = useState(null);

  const fullName = user.user_metadata?.full_name || "Administrator";
  const email = user.email || "Not provided";
  const phone = user.user_metadata?.phone || "Not provided";
  const emailVerified = Boolean(user.email_confirmed_at || user.confirmed_at);

  const loadEnquiries = useCallback(async () => {
    setEnquiriesLoading(true);
    setEnquiriesError("");
    try {
      const { data, error } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setEnquiries(data ?? []);
    } catch (error) {
      setEnquiriesError(error?.message || "We couldn't load enquiries. Please try again.");
    } finally {
      setEnquiriesLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  const loadReviews = useCallback(async () => {
    setReviewsLoading(true);
    setReviewsError("");
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setReviews(data ?? []);
    } catch (error) {
      setReviewsError(error?.message || "We couldn't load customer reviews. Please try again.");
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const handleStatusChange = async (id, status) => {
    setStatusError("");
    setUpdatingId(id);
    try {
      const { error } = await supabase
        .from("enquiries")
        .update({ status })
        .eq("id", id);

      if (error) throw error;
      setEnquiries((current) =>
        current.map((enquiry) => (enquiry.id === id ? { ...enquiry, status } : enquiry))
      );
    } catch (error) {
      setStatusError(error?.message || "We couldn't update the enquiry status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleReviewStatusChange = async (id, status) => {
    setReviewActionError("");
    setReviewActionId(id);
    try {
      const { error } = await supabase
        .from("reviews")
        .update({ status })
        .eq("id", id);

      if (error) throw error;
      setReviews((current) =>
        current.map((review) => (review.id === id ? { ...review, status } : review))
      );
    } catch (error) {
      setReviewActionError(error?.message || "We couldn't update the review. Please try again.");
    } finally {
      setReviewActionId(null);
    }
  };

  const handleReviewDelete = async (review) => {
    if (!window.confirm("Delete this customer review? This cannot be undone.")) return;

    setReviewActionError("");
    setReviewActionId(review.id);
    try {
      const { error } = await supabase
        .from("reviews")
        .delete()
        .eq("id", review.id);

      if (error) throw error;
      setReviews((current) => current.filter((item) => item.id !== review.id));
    } catch (error) {
      setReviewActionError(error?.message || "We couldn't delete the review. Please try again.");
    } finally {
      setReviewActionId(null);
    }
  };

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
        <div className="dashboard-hero dashboard-hero-admin">
          <div className="crumb">SHREE VITTHAL / ADMINISTRATION</div>
          <h1>Admin Portal</h1>
          <p>Welcome, {fullName}. Review your administrator account overview.</p>
        </div>

        {errorMessage && (
          <p className="auth-message auth-message-error dashboard-error" role="alert">
            {errorMessage}
          </p>
        )}

        <h2 className="dashboard-section-title">Admin overview</h2>
        <div className="dashboard-grid dashboard-grid-four">
          <div className="dashboard-card">
            <span className="dashboard-card-label">Access level</span>
            <div className="dashboard-card-value">Administrator</div>
          </div>
          <div className="dashboard-card">
            <span className="dashboard-card-label">Account status</span>
            <div className="dashboard-card-value">
              <span className={`dashboard-status ${emailVerified ? "is-confirmed" : "is-pending"}`}>
                {emailVerified ? "Email verified" : "Pending verification"}
              </span>
            </div>
          </div>
          <div className="dashboard-card">
            <span className="dashboard-card-label">Member since</span>
            <div className="dashboard-card-value">{formatDate(user.created_at)}</div>
          </div>
          <div className="dashboard-card">
            <span className="dashboard-card-label">Last sign-in</span>
            <div className="dashboard-card-value">{formatDate(user.last_sign_in_at)}</div>
          </div>
        </div>

        <h2 className="dashboard-section-title">Account details</h2>
        <div className="dashboard-grid dashboard-grid-account">
          <div className="dashboard-card">
            <span className="dashboard-card-label">Administrator</span>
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
        </div>

        <section className="enquiries-section" aria-labelledby="admin-enquiries-title">
          <div className="enquiries-section-head">
            <div>
              <h2 id="admin-enquiries-title">Enquiries</h2>
              <p>Review customer requests and update their status.</p>
            </div>
            <button
              className="btn btn-ghost-dark"
              type="button"
              onClick={loadEnquiries}
              disabled={enquiriesLoading || updatingId !== null}
            >
              {enquiriesLoading ? "Refreshing…" : "Refresh"}
            </button>
          </div>

          {statusError && (
            <p className="auth-message auth-message-error" role="alert">
              {statusError}
            </p>
          )}
          {enquiriesLoading ? (
            <p className="enquiries-feedback" role="status">Loading enquiries…</p>
          ) : enquiriesError ? (
            <p className="auth-message auth-message-error" role="alert">
              {enquiriesError}
            </p>
          ) : enquiries.length === 0 ? (
            <p className="enquiries-feedback">No enquiries have been submitted yet.</p>
          ) : (
            <div className="table-scroll enquiries-table-scroll">
              <table className="data-table enquiries-table">
                <thead>
                  <tr>
                    <th scope="col">Customer</th>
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
                        <strong>{enquiry.name || "Name not provided"}</strong>
                        <br />
                        {enquiry.email ? (
                          <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a>
                        ) : (
                          "Email not provided"
                        )}
                        {enquiry.phone && (
                          <>
                            <br />
                            <a href={`tel:${enquiry.phone}`}>{enquiry.phone}</a>
                          </>
                        )}
                        {enquiry.company && (
                          <>
                            <br />
                            <span>{enquiry.company}</span>
                          </>
                        )}
                      </td>
                      <td>
                        <strong>{enquiry.product || "Not specified"}</strong>
                        <br />
                        {enquiry.quantity || "Quantity not specified"}
                      </td>
                      <td>
                        <p className="enquiry-message">{enquiry.message || "No message provided."}</p>
                      </td>
                      <td>{formatDateTime(enquiry.created_at)}</td>
                      <td>
                        <select
                          id={`enquiry-status-${enquiry.id}`}
                          className="enquiry-status-select"
                          value={ENQUIRY_STATUSES.includes(enquiry.status) ? enquiry.status : "New"}
                          aria-label={`Status for ${enquiry.name || "customer enquiry"}`}
                          disabled={updatingId !== null}
                          onChange={(event) => handleStatusChange(enquiry.id, event.target.value)}
                        >
                          {ENQUIRY_STATUSES.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="enquiries-section" aria-labelledby="admin-reviews-title">
          <div className="enquiries-section-head">
            <div>
              <h2 id="admin-reviews-title">Customer Reviews</h2>
              <p>Approve reviews for the public site, reject them, or remove them.</p>
            </div>
            <button
              className="btn btn-ghost-dark"
              type="button"
              onClick={loadReviews}
              disabled={reviewsLoading || reviewActionId !== null}
            >
              {reviewsLoading ? "Refreshing…" : "Refresh"}
            </button>
          </div>

          {reviewActionError && (
            <p className="auth-message auth-message-error" role="alert">
              {reviewActionError}
            </p>
          )}
          {reviewsLoading ? (
            <p className="enquiries-feedback" role="status">Loading customer reviews…</p>
          ) : reviewsError ? (
            <p className="auth-message auth-message-error" role="alert">
              {reviewsError}
            </p>
          ) : reviews.length === 0 ? (
            <p className="enquiries-feedback">No customer reviews have been submitted yet.</p>
          ) : (
            <div className="table-scroll enquiries-table-scroll">
              <table className="data-table review-table admin-review-table">
                <thead>
                  <tr>
                    <th scope="col">Customer</th>
                    <th scope="col">Review</th>
                    <th scope="col">Rating</th>
                    <th scope="col">Submitted</th>
                    <th scope="col">Status</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((review) => (
                    <tr key={review.id}>
                      <td>
                        <strong>{review.name || "Name not provided"}</strong>
                        {review.company && (
                          <>
                            <br />
                            <span>{review.company}</span>
                          </>
                        )}
                      </td>
                      <td>
                        <p className="review-comment">{review.comment || "No review text provided."}</p>
                      </td>
                      <td>{review.rating ? `${review.rating} / 5` : "Not rated"}</td>
                      <td>{formatDateTime(review.created_at)}</td>
                      <td>
                        <select
                          id={`review-status-${review.id}`}
                          className="enquiry-status-select"
                          aria-label={`Review status for ${review.name || "customer"}`}
                          value={REVIEW_STATUSES.includes(review.status) ? review.status : "Pending"}
                          disabled={reviewActionId !== null}
                          onChange={(event) => handleReviewStatusChange(review.id, event.target.value)}
                        >
                          {REVIEW_STATUSES.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button
                          className="btn review-delete-btn"
                          type="button"
                          aria-label={`Delete review from ${review.name || "customer"}`}
                          disabled={reviewActionId !== null}
                          onClick={() => handleReviewDelete(review)}
                        >
                          {reviewActionId === review.id ? "Working…" : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="dashboard-actions">
          <p>Administrator access is associated with this signed-in account.</p>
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
