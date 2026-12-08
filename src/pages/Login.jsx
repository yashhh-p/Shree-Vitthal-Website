import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase.js";

function signInErrorMessage(error) {
  const message = error?.message?.toLowerCase() ?? "";
  if (message.includes("invalid login credentials")) {
    return "The email or password is incorrect. Please try again.";
  }
  if (message.includes("email not confirmed")) {
    return "Please confirm your email address before signing in.";
  }
  return error?.message || "We couldn't sign you in. Please try again.";
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [accountType, setAccountType] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSubmitting(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(signInErrorMessage(error));
        return;
      }

      const signedInUser = data.user ?? data.session?.user;
      if (!signedInUser) {
        setErrorMessage("We couldn't complete sign-in. Please try again.");
        return;
      }

      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.trim().toLowerCase();
      const signedInEmail = signedInUser.email?.trim().toLowerCase();
      const isAdmin = Boolean(adminEmail && signedInEmail === adminEmail);
      navigate(isAdmin ? "/admin" : "/dashboard", { replace: true });
    } catch (error) {
      setErrorMessage(signInErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-head auth-page-head">
        <div className="wrap">
          <div className="crumb">HOME / ACCOUNT</div>
          <h1>Welcome back</h1>
          <p>Sign in to continue to your Shree Vitthal account.</p>
        </div>
      </div>

      <section className="auth-section">
        <div className="wrap">
          <div className="auth-card">
            <div className="auth-tabs" role="group" aria-label="Choose account type">
              <button
                type="button"
                className="auth-tab"
                aria-pressed={accountType === "customer"}
                onClick={() => setAccountType("customer")}
              >
                Customer
              </button>
              <button
                type="button"
                className="auth-tab"
                aria-pressed={accountType === "admin"}
                onClick={() => setAccountType("admin")}
              >
                Admin
              </button>
            </div>

            <h2 className="auth-card-title">
              {accountType === "admin" ? "Admin sign in" : "Customer sign in"}
            </h2>
            <p className="auth-card-intro">
              {accountType === "admin"
                ? "Use your authorized administrator email to access the dashboard."
                : "Sign in to access your customer dashboard."}
            </p>

            {location.state?.message && (
              <p className="auth-message auth-message-success" role="status">
                {location.state.message}
              </p>
            )}
            {errorMessage && (
              <p className="auth-message auth-message-error" role="alert">
                {errorMessage}
              </p>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="login-email">Email address</label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="login-password">Password</label>
                <div className="auth-password-control">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button className="btn btn-solid-blue auth-submit" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="auth-spinner" aria-hidden="true" />
                    Signing in…
                  </>
                ) : (
                  "Sign in"
                )}
              </button>
            </form>

            <div className="auth-links">
              <Link className="auth-text-link" to="/forgot-password">
                Forgot password?
              </Link>
              <span>
                New to Shree Vitthal?{" "}
                <Link className="auth-text-link" to="/register">
                  Create an account
                </Link>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
