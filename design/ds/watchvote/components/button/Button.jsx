import React from "react";

/**
 * WatchVote primary button. Values transcribed from the Figma Button set:
 * radius 10, padding 20px, gap 10, Jost 500, small h56/16px, large h64/18px.
 */
export function Button({
  children = "Call to action",
  variant = "primary",
  size = "large",
  iconRight = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    small: { minHeight: 56, fontSize: 16, iconSize: 16, padding: "20px 20px" },
    large: { minHeight: 64, fontSize: 18, iconSize: 24, padding: "20px 24px" },
  };
  const s = sizes[size] || sizes.large;

  const variants = {
    // bronze fill, white ink — the primary CTA
    primary: { background: "var(--brand-accent)", color: "var(--text-on-dark)", boxShadow: "none" },
    // navy fill, white ink
    dark: { background: "var(--brand-primary)", color: "var(--text-on-dark)", boxShadow: "none" },
    // transparent, navy hairline + navy ink (on light surfaces)
    outline: { background: "transparent", color: "var(--brand-primary)", boxShadow: "inset 0 0 0 1px var(--brand-primary)" },
    // transparent, white hairline + white ink (on dark/photographic surfaces)
    "outline-light": { background: "transparent", color: "var(--text-on-dark)", boxShadow: "inset 0 0 0 1px var(--neutral-white)" },
    // white fill, dark ink (on dark surfaces)
    light: { background: "var(--neutral-white)", color: "var(--brand-primary)", boxShadow: "none" },
  };
  const v = variants[variant] || variants.primary;

  return (
    <button
      type="button"
      disabled={disabled}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        minHeight: s.minHeight,
        padding: s.padding,
        borderRadius: "var(--radius-md)",
        border: "none",
        fontFamily: "var(--font-sans)",
        fontWeight: 500,
        fontSize: s.fontSize,
        lineHeight: 1,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        transition: "filter 140ms ease, background-color 140ms ease",
        whiteSpace: "nowrap",
        ...v,
        ...style,
      }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.filter = "brightness(0.92)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.filter = "none"; }}
      {...rest}
    >
      <span>{children}</span>
      {iconRight && (
        <svg width={s.iconSize} height={s.iconSize} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }} aria-hidden="true">
          <path d="M4.5 12h15M13.5 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
