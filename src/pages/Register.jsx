import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase.js";

export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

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
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone.trim() || null,
          },
        },
      });

      if (error) {
        setErrorMessage(error.message || "We couldn't create your account. Please try again.");
        return;
      }

      if (data.session) {
        const signedUpUser = data.session.user ?? data.user;
        const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.trim().toLowerCase();
        const signedUpEmail = signedUpUser?.email?.trim().toLowerCase();
        const isAdmin = Boolean(adminEmail && signedUpEmail === adminEmail);
        navigate(isAdmin ? "/admin" : "/dashboard", { replace: true });
        return;
      }

      setSuccessMessage(
        "Your registration was submitted. If email confirmation is enabled, check your inbox (and spam folder) for a verification link before signing in."
      );
    } catch (error) {
      setErrorMessage(error?.message || "We couldn't create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-head auth-page-head">
        <div className="wrap">
          <div className="crumb">HOME / CREATE ACCOUNT</div>
          <h1>Create your account</h1>
          <p>Register to stay connected with Shree Vitthal Chemicals.</p>
        </div>
      </div>

      <section className="auth-section">
        <div className="wrap">
          <div className="auth-card auth-card-wide">
            <h2 className="auth-card-title">Customer registration</h2>
            <p className="auth-card-intro">Enter your details to create an account.</p>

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
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="register-name">Full name</label>
                  <input
                    id="register-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="register-phone">Phone <span>(optional)</span></label>
                  <input
                    id="register-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="register-email">Email address</label>
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="register-password">Password</label>
                  <input
                    id="register-password"
                    type="password"
                    autoComplete="new-password"
                    minLength={6}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="register-confirm-password">Confirm password</label>
                  <input
                    id="register-confirm-password"
                    type="password"
                    autoComplete="new-password"
                    minLength={6}
                    required
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                  />
                </div>
              </div>

              <button className="btn btn-solid-blue auth-submit" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="auth-spinner" aria-hidden="true" />
                    Creating account…
                  </>
                ) : (
                  "Create account"
                )}
              </button>
            </form>

            <div className="auth-links">
              <span>
                Already have an account?{" "}
                <Link className="auth-text-link" to="/login">
                  Sign in
                </Link>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
