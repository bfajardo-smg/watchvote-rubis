import React from "react";

/**
 * WatchVote footer link. Jost 16px navy, underline on hover.
 */
export function FooterLink({ children = "FOOTER LINK", href = "#", style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 16, lineHeight: 1,
        color: "var(--brand-primary)", textDecoration: hover ? "underline" : "none",
        cursor: "pointer",
        ...style,
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
