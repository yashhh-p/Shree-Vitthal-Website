import React, { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase.js";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setSubmitting(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: window.location.origin + "/reset-password",
      });

      if (error) {
        setErrorMessage(error.message || "We couldn't send a reset email. Please try again.");
        return;
      }

      setSuccessMessage(
        "If an account exists for this email, a password reset link has been sent. Please check your inbox and spam folder."
      );
    } catch (error) {
      setErrorMessage(error?.message || "We couldn't send a reset email. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-head auth-page-head">
        <div className="wrap">
          <div className="crumb">HOME / ACCOUNT / RESET PASSWORD</div>
          <h1>Forgot your password?</h1>
          <p>We’ll email you a secure link to choose a new password.</p>
        </div>
      </div>

      <section className="auth-section">
        <div className="wrap">
          <div className="auth-card">
            <h2 className="auth-card-title">Reset your password</h2>
            <p className="auth-card-intro">Enter the email address associated with your account.</p>

            {errorMessage && (
              <p className="auth-message auth-message-error" role="alert">
                {errorMessage}
              </p>
            )}
            {successMessage && (
              <p className="auth-message auth-message-success" role="status">
                {successMessage}
              </p>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="forgot-email">Email address</label>
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <button className="btn btn-solid-blue auth-submit" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="auth-spinner" aria-hidden="true" />
                    Sending link…
                  </>
                ) : (
                  "Send reset link"
                )}
              </button>
            </form>

            <Link className="auth-text-link auth-inline-link" to="/login">
              Back to sign in
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
