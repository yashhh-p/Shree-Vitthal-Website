import React, { useEffect } from "react";
import { useEnquiry } from "../context/EnquiryContext.jsx";
import EnquiryForm from "./EnquiryForm.jsx";

export default function EnquiryModal() {
  const { isOpen, close } = useEnquiry();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    if (isOpen) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <div className={`modal-backdrop ${isOpen ? "is-open" : ""}`} onClick={close}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" onClick={close}>
          &times;
        </button>
        <h3>Quick Enquiry</h3>
        <p>Tell us what you need and our team will get back to you.</p>
        <EnquiryForm variant="compact" onSubmitted={() => setTimeout(close, 1600)} />
      </div>
    </div>
  );
}
