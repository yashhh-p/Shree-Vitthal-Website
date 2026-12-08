import React from "react";

/** Thin wrapper that just tags an element with data-reveal for useReveal(). */
export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag className={`reveal ${className}`} data-reveal {...rest}>
      {children}
    </Tag>
  );
}
