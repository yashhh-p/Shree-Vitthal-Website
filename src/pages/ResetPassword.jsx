import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase.js";
import useAuth from "../hooks/useAuth.js";

function resetErrorMessage(error) {
  const message = error?.message?.toLowerCase() ?? "";
  if (
    message.includes("session missing") ||
    message.includes("invalid token") ||
    message.includes("expired") ||
    message.includes("otp")
  ) {
    return "This password reset link is invalid or has expired. Request a new reset link to continue.";
  }
  return error?.message || "We couldn't update your password. Please try again.";
}

export default function ResetPassword() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    if (password.length < 6) {
      setErrorMessage("Your password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("The passwords don't match. Please check both fields.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setErrorMessage(resetErrorMessage(error));
        return;
      }

      navigate("/login", {
        replace: true,
        state: { message: "Your password has been updated. Sign in with your new password." },
      });
    } catch (error) {
      setErrorMessage(resetErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-head auth-page-head">
        <div className="wrap">
          <div className="crumb">HOME / ACCOUNT / RESET PASSWORD</div>
          <h1>Choose a new password</h1>
          <p>Set a new password for your Shree Vitthal account.</p>
        </div>
      </div>

      <section className="auth-section">
        <div className="wrap">
          <div className="auth-card">
            {loading ? (
              <div className="auth-checking" role="status">
                <span className="auth-spinner" aria-hidden="true" />
                Checking your reset link…
              </div>
            ) : !user ? (
              <>
                <h2 className="auth-card-title">Reset link unavailable</h2>
                <p className="auth-message auth-message-error" role="alert">
                  This password reset link is invalid or has expired. Request a new link to reset your password.
                </p>
                <Link className="btn btn-solid-blue" to="/forgot-password">
                  Request a new reset link
                </Link>
                <Link className="auth-text-link auth-inline-link" to="/login">
                  Back to sign in
                </Link>
              </>
            ) : (
              <>
                <h2 className="auth-card-title">Set a new password</h2>
                <p className="auth-card-intro">Choose a password with at least 6 characters.</p>

                {errorMessage && (
                  <p className="auth-message auth-message-error" role="alert">
                    {errorMessage}
                  </p>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label htmlFor="reset-password">New password</label>
                    <input
                      id="reset-password"
                      type="password"
                      autoComplete="new-password"
                      minLength={6}
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="reset-confirm-password">Confirm new password</label>
                    <input
                      id="reset-confirm-password"
                      type="password"
                      autoComplete="new-password"
                      minLength={6}
                      required
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                    />
                  </div>
                  <button className="btn btn-solid-blue auth-submit" type="submit" disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="auth-spinner" aria-hidden="true" />
                        Updating password…
                      </>
                    ) : (
                      "Update password"
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
