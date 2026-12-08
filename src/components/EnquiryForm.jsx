import React, { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth.js";
import { supabase } from "../lib/supabase.js";

/**
 * A self-contained, controlled enquiry form.
 * `fields` controls which inputs are shown ("compact" for the modal,
 * "full" for the Contact page).
 */
export default function EnquiryForm({ variant = "compact", onSubmitted }) {
  const { user } = useAuth();
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [errorMessage, setErrorMessage] = useState("");
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    product: "",
    quantity: "",
    message: "",
  });

  useEffect(() => {
    if (!user) return;
    setValues((current) => ({
      ...current,
      name: user.user_metadata?.full_name || current.name,
      email: user.email || current.email,
      phone: user.user_metadata?.phone || current.phone,
    }));
  }, [user]);

  const update = (key) => (event) => {
    setErrorMessage("");
    setValues((current) => ({ ...current, [key]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setStatus("sending");

    const submission = { ...values };
    try {
      const { error } = await supabase.from("enquiries").insert({
        user_id: user?.id || null,
        name: submission.name.trim(),
        email: submission.email.trim(),
        phone: submission.phone.trim(),
        company: submission.company.trim() || null,
        product: submission.product.trim() || null,
        quantity: submission.quantity.trim() || null,
        message: submission.message.trim(),
        status: "New",
      });

      if (error) {
        setErrorMessage(error.message || "We couldn't submit your enquiry. Please try again.");
        setStatus("idle");
        return;
      }
    } catch (error) {
      setErrorMessage(error?.message || "We couldn't submit your enquiry. Please try again.");
      setStatus("idle");
      return;
    }

    setStatus("sent");
    onSubmitted?.(submission);
  };

  if (status === "sent") {
    return (
      <p className="form-note form-note-success">
        Thanks, {values.name || "there"} — we've received your enquiry and will get back to you shortly.
      </p>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      {variant === "full" && (
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="c-name">Full name</label>
            <input id="c-name" type="text" required value={values.name} onChange={update("name")} />
          </div>
          <div className="form-field">
            <label htmlFor="c-phone">Phone</label>
            <input id="c-phone" type="tel" required value={values.phone} onChange={update("phone")} />
          </div>
        </div>
      )}

      {variant === "compact" && (
        <>
          <div className="form-field">
            <label htmlFor="qe-name">Name</label>
            <input id="qe-name" type="text" required value={values.name} onChange={update("name")} />
          </div>
          <div className="form-field">
            <label htmlFor="qe-phone">Phone</label>
            <input id="qe-phone" type="tel" required value={values.phone} onChange={update("phone")} />
          </div>
          <div className="form-field">
            <label htmlFor="qe-email">Email</label>
            <input id="qe-email" type="email" required value={values.email} onChange={update("email")} />
          </div>
        </>
      )}

      {variant === "full" && (
        <>
          <div className="form-field">
            <label htmlFor="c-email">Email</label>
            <input id="c-email" type="email" required value={values.email} onChange={update("email")} />
          </div>
          <div className="form-field">
            <label htmlFor="c-company">Company name</label>
            <input id="c-company" type="text" value={values.company} onChange={update("company")} />
          </div>
        </>
      )}

      <div className="form-row">
        <div className="form-field">
          <label htmlFor={variant === "full" ? "c-product" : "qe-product"}>Product</label>
          <input
            id={variant === "full" ? "c-product" : "qe-product"}
            type="text"
            value={values.product}
            onChange={update("product")}
          />
        </div>
        <div className="form-field">
          <label htmlFor={variant === "full" ? "c-quantity" : "qe-quantity"}>Quantity</label>
          <input
            id={variant === "full" ? "c-quantity" : "qe-quantity"}
            type="text"
            value={values.quantity}
            onChange={update("quantity")}
          />
        </div>
      </div>

      {errorMessage && (
        <p className="auth-message auth-message-error" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="form-field">
        <label htmlFor={variant === "full" ? "c-msg" : "qe-msg"}>
          {variant === "full" ? "Your requirement" : "Requirement"}
        </label>
        <textarea
          id={variant === "full" ? "c-msg" : "qe-msg"}
          rows={variant === "full" ? 5 : 3}
          placeholder={variant === "full" ? "Quantity, packaging preference, delivery location..." : ""}
          value={values.message}
          onChange={update("message")}
        />
      </div>

      <button type="submit" className="btn btn-solid-blue" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : variant === "full" ? "Submit Enquiry" : "Submit Now"}
      </button>
    </form>
  );
}
