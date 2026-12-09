import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase.js";

function authErrorMessage(error) {
  const message = error?.message?.toLowerCase() ?? "";
  if (message.includes("invalid login credentials")) {
    return "The email or password is incorrect. Please try again.";
  }
  if (message.includes("email not confirmed")) {
    return "Please confirm your email address before signing in.";
  }
  return error?.message || "We couldn't complete your request. Please try again.";
}

function accountDestination(user) {
  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = user?.email?.trim().toLowerCase();
  return adminEmail && userEmail === adminEmail ? "/admin" : "/dashboard";
}

function FieldIcon({ type }) {
  return type === "email" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4.5" y="10" width="15" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function EyeIcon({ visible }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.7" />
      {visible && <path d="m4 20 16-16" />}
    </svg>
  );
}

export default function Login({ initialView = "signin" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [view, setView] = useState(initialView);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState(location.state?.message || "");
  const isSignUp = view === "signup";

  const changeView = (nextView) => {
    setView(nextView);
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (isSignUp && password.length < 6) {
      setErrorMessage("Your password must be at least 6 characters long.");
      return;
    }
    if (isSignUp && password !== confirmPassword) {
      setErrorMessage("The passwords don't match. Please check both fields.");
      return;
    }

    setSubmitting(true);
    try {
      if (isSignUp) {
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
          setErrorMessage(authErrorMessage(error));
          return;
        }

        if (data.session) {
          navigate(accountDestination(data.session.user ?? data.user), { replace: true });
          return;
        }

        setSuccessMessage(
          "Your account request was received. Check your email (and spam folder) for a confirmation link before signing in."
        );
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(authErrorMessage(error));
        return;
      }

      const signedInUser = data.user ?? data.session?.user;
      if (!signedInUser) {
        setErrorMessage("We couldn't complete sign-in. Please try again.");
        return;
      }

      navigate(accountDestination(signedInUser), { replace: true });
    } catch (error) {
      setErrorMessage(authErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="account-portal">
      <div className="wrap">
        <header className="account-portal-heading">
          <div className="account-portal-logo-badge">
            <img
              src="/images/logo.png"
              alt="Shree Vitthal Chemicals — Manufacturer of Di-Ethyl Phthalate (DEP) & Fine Chemicals"
            />
          </div>
          <div className="account-portal-eyebrow">— ACCOUNT PORTAL —</div>
          <h1>
            {isSignUp ? (
              <>Join Shree Vitthal.</>
            ) : (
              <>Welcome <span>back.</span></>
            )}
          </h1>
          <p>
            {isSignUp
              ? "Create your account to manage enquiries and stay connected with Shree Vitthal Chemicals."
              : "Sign in to access your Shree Vitthal Chemicals account and manage your enquiries or portal."}
          </p>
        </header>

        <div className={`auth-card account-portal-card${isSignUp ? " is-signup" : ""}`}>
          <div className="account-portal-view" key={view}>
            {successMessage && (
              <p className="auth-message auth-message-success" role="status">
                {successMessage}
              </p>
            )}
            {errorMessage && (
              <p className="auth-message auth-message-error" role="alert">
                {errorMessage}
              </p>
            )}

            <form className="auth-form account-portal-form" onSubmit={handleSubmit}>
              {isSignUp && (
                <>
                  <div className="form-field account-portal-field">
                    <label htmlFor="account-full-name">FULL NAME</label>
                    <input
                      id="account-full-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                    />
                  </div>
                  <div className="form-field account-portal-field">
                    <label htmlFor="account-phone">PHONE <span>(OPTIONAL)</span></label>
                    <input
                      id="account-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="form-field account-portal-field">
                <label htmlFor="account-email">EMAIL ADDRESS</label>
                <div className="account-portal-input">
                  <FieldIcon type="email" />
                  <input
                    id="account-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </div>

              <div className="form-field account-portal-field">
                <div className="account-portal-label-row">
                  <label htmlFor="account-password">PASSWORD</label>
                  {!isSignUp && (
                    <Link to="/forgot-password">FORGOT PASSWORD?</Link>
                  )}
                </div>
                <div className="account-portal-input">
                  <FieldIcon type="password" />
                  <input
                    id="account-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    minLength={isSignUp ? 6 : undefined}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    className="account-portal-eye"
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    <EyeIcon visible={showPassword} />
                  </button>
                </div>
              </div>

              {isSignUp && (
                <div className="form-field account-portal-field">
                  <label htmlFor="account-confirm-password">CONFIRM PASSWORD</label>
                  <div className="account-portal-input">
                    <FieldIcon type="password" />
                    <input
                      id="account-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      minLength={6}
                      required
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                    />
                    <button
                      className="account-portal-eye"
                      type="button"
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      aria-pressed={showConfirmPassword}
                      onClick={() => setShowConfirmPassword((visible) => !visible)}
                    >
                      <EyeIcon visible={showConfirmPassword} />
                    </button>
                  </div>
                </div>
              )}

              {!isSignUp && (
                <label className="account-portal-remember">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
              )}

              <button
                className="btn btn-amber account-portal-submit"
                type="submit"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="auth-spinner" aria-hidden="true" />
                    {isSignUp ? "Creating account…" : "Signing in…"}
                  </>
                ) : isSignUp ? (
                  "CREATE ACCOUNT ↗"
                ) : (
                  "SIGN IN ↗"
                )}
              </button>
            </form>

            <div className="account-portal-switch">
              <span>{isSignUp ? "ALREADY HAVE AN ACCOUNT?" : "NEW TO SHREE VITTHAL?"}</span>
              <button
                className="btn btn-ghost-dark account-portal-secondary"
                type="button"
                onClick={() => changeView(isSignUp ? "signin" : "signup")}
              >
                {isSignUp ? "BACK TO SIGN IN" : "CREATE AN ACCOUNT ↗"}
              </button>
            </div>
          </div>
        </div>

        <p className="account-portal-note">
          Shree Vitthal Chemicals <span aria-hidden="true">•</span> ISO 9001:2015 Certified
        </p>
      </div>
    </section>
  );
}
