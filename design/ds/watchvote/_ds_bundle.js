/* @ds-bundle: {"format":4,"namespace":"WatchVoteDesignSystem_c234e6","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Button","sourcePath":"components/button/Button.jsx"},{"name":"ButtonDark","sourcePath":"components/button/ButtonDark.jsx"},{"name":"ButtonLight","sourcePath":"components/button/ButtonLight.jsx"},{"name":"VoteButton","sourcePath":"components/button/VoteButton.jsx"},{"name":"WatchOfTheWeekCard","sourcePath":"components/cards/WatchOfTheWeekCard.jsx"},{"name":"WatchReviewCard","sourcePath":"components/cards/WatchReviewCard.jsx"},{"name":"FAQAccordeon","sourcePath":"components/content/FAQAccordeon.jsx"},{"name":"StatusPill","sourcePath":"components/feedback/StatusPill.jsx"},{"name":"Checkbutton","sourcePath":"components/forms/Checkbutton.jsx"},{"name":"FormInput","sourcePath":"components/forms/FormInput.jsx"},{"name":"InputIcon","sourcePath":"components/forms/InputIcon.jsx"},{"name":"InputIconField","sourcePath":"components/forms/InputIconField.jsx"},{"name":"InputText","sourcePath":"components/forms/InputText.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"FooterLink","sourcePath":"components/navigation/FooterLink.jsx"},{"name":"MenuItem","sourcePath":"components/navigation/MenuItem.jsx"},{"name":"MenuItemMobile","sourcePath":"components/navigation/MenuItemMobile.jsx"},{"name":"NavButton","sourcePath":"components/navigation/NavButton.jsx"},{"name":"NavigationDesktop","sourcePath":"components/navigation/NavigationDesktop.jsx"},{"name":"NavigationMobile","sourcePath":"components/navigation/NavigationMobile.jsx"},{"name":"UserButton","sourcePath":"components/navigation/UserButton.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"cb30f738ed6a","components/button/Button.jsx":"4367b95d62fb","components/button/ButtonDark.jsx":"639e03fa0f09","components/button/ButtonLight.jsx":"a32a6fbb17a7","components/button/VoteButton.jsx":"d13560468838","components/cards/WatchOfTheWeekCard.jsx":"0fd1635a76ab","components/cards/WatchReviewCard.jsx":"04be02c7221d","components/content/FAQAccordeon.jsx":"efc91670329b","components/feedback/StatusPill.jsx":"2f25939a670d","components/forms/Checkbutton.jsx":"1b940cae9497","components/forms/FormInput.jsx":"c3f3c9c7667e","components/forms/InputIcon.jsx":"0624e5b61814","components/forms/InputIconField.jsx":"5afcd3e781f5","components/forms/InputText.jsx":"fbd7d5a875d5","components/icons/Icon.jsx":"b81dfc2559d3","components/icons/icon-data.js":"d0ea446e99eb","components/navigation/Footer.jsx":"d30bc1f3fdee","components/navigation/FooterLink.jsx":"a3728a1efba7","components/navigation/MenuItem.jsx":"a62f1d322020","components/navigation/MenuItemMobile.jsx":"4155b8ccf90e","components/navigation/NavButton.jsx":"691d9309949b","components/navigation/NavigationDesktop.jsx":"05133e7085db","components/navigation/NavigationMobile.jsx":"fdf055f35326","components/navigation/UserButton.jsx":"9e2f850bf5f2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.WatchVoteDesignSystem_c234e6 = window.WatchVoteDesignSystem_c234e6 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote logo. Renders the correct SVG lockup from assets/logos based on
 * orientation, color and slogan. The "icon" orientation renders the brand
 * mark (check or x variant). These are the real brand SVGs — never redraw them.
 *
 * basePath must point at the assets/logos directory relative to the page that
 * renders this component (default assumes a page two levels deep, e.g. a card
 * or a ui_kit index).
 */
function Logo({
  orientation = "horizontal",
  color = "color",
  slogan = false,
  mark = "check",
  basePath = "../../assets/logos",
  alt = "WatchVote",
  style = {},
  ...rest
}) {
  let file;
  if (orientation === "icon") {
    file = `icon-${color}-${mark}`;
  } else {
    file = `${orientation}-${color}${slogan ? "-slogan" : ""}`;
  }
  return /*#__PURE__*/React.createElement("img", _extends({
    src: `${basePath}/${file}.svg`,
    alt: alt,
    style: {
      display: "block",
      height: "auto",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/button/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote primary button. Values transcribed from the Figma Button set:
 * radius 10, padding 20px, gap 10, Jost 500, small h56/16px, large h64/18px.
 */
function Button({
  children = "Call to action",
  variant = "primary",
  size = "large",
  iconRight = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    small: {
      minHeight: 56,
      fontSize: 16,
      iconSize: 16,
      padding: "20px 20px"
    },
    large: {
      minHeight: 64,
      fontSize: 18,
      iconSize: 24,
      padding: "20px 24px"
    }
  };
  const s = sizes[size] || sizes.large;
  const variants = {
    // bronze fill, white ink — the primary CTA
    primary: {
      background: "var(--brand-accent)",
      color: "var(--text-on-dark)",
      boxShadow: "none"
    },
    // navy fill, white ink
    dark: {
      background: "var(--brand-primary)",
      color: "var(--text-on-dark)",
      boxShadow: "none"
    },
    // transparent, navy hairline + navy ink (on light surfaces)
    outline: {
      background: "transparent",
      color: "var(--brand-primary)",
      boxShadow: "inset 0 0 0 1px var(--brand-primary)"
    },
    // transparent, white hairline + white ink (on dark/photographic surfaces)
    "outline-light": {
      background: "transparent",
      color: "var(--text-on-dark)",
      boxShadow: "inset 0 0 0 1px var(--neutral-white)"
    },
    // white fill, dark ink (on dark surfaces)
    light: {
      background: "var(--neutral-white)",
      color: "var(--brand-primary)",
      boxShadow: "none"
    }
  };
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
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
      ...style
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.filter = "brightness(0.92)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.filter = "none";
    }
  }, rest), /*#__PURE__*/React.createElement("span", null, children), iconRight && /*#__PURE__*/React.createElement("svg", {
    width: s.iconSize,
    height: s.iconSize,
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flexShrink: 0
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4.5 12h15M13.5 6l6 6-6 6",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/button/Button.jsx", error: String((e && e.message) || e) }); }

// components/button/ButtonDark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote button on LIGHT surfaces — the kit's Style=Dark set.
 * Thin wrapper over Button with light-surface variants (navy/bronze/outline).
 */
function ButtonDark({
  variant = "primary",
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Button, _extends({
    variant: variant
  }, rest));
}
Object.assign(__ds_scope, { ButtonDark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/button/ButtonDark.jsx", error: String((e && e.message) || e) }); }

// components/button/ButtonLight.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote button on DARK/photographic surfaces — the kit's Style=Light set.
 * Thin wrapper over Button with light-surface variants.
 */
function ButtonLight({
  variant = "light",
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Button, _extends({
    variant: variant
  }, rest));
}
Object.assign(__ds_scope, { ButtonLight });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/button/ButtonLight.jsx", error: String((e && e.message) || e) }); }

// components/button/VoteButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote vote button — the core YES / NO voting control.
 * Navy at rest; fills green (YES) or red (NO) on hover/press.
 * h64, radius 8, Jost Medium 24px. Uses the WatchVote brand check/x mark.
 * Values from the Vote Button set.
 */
function VoteButton({
  vote = "yes",
  children,
  markBasePath = "../../assets/logos",
  style = {},
  ...rest
}) {
  const isYes = vote === "yes";
  const [hover, setHover] = React.useState(false);
  const rest_bg = "var(--brand-primary)";
  const hover_bg = isYes ? "var(--green-400)" : "var(--red-500)";
  const label = children ?? (isYes ? "VOTE YES" : "VOTE NO");
  const mark = `${markBasePath}/${isYes ? "icon-white-check" : "icon-white-x"}.svg`;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 24,
      minHeight: 64,
      padding: "8px 20px",
      width: "100%",
      border: "none",
      borderRadius: 8,
      background: hover ? hover_bg : rest_bg,
      color: "var(--text-on-dark)",
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 24,
      lineHeight: 1,
      letterSpacing: "0.01em",
      cursor: "pointer",
      transition: "background-color 160ms ease",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: mark,
    alt: "",
    "aria-hidden": "true",
    style: {
      height: 43,
      width: "auto",
      flexShrink: 0,
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { VoteButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/button/VoteButton.jsx", error: String((e && e.message) || e) }); }

// components/cards/WatchReviewCard.jsx
try { (() => {
/**
 * WatchVote member review card. Circular avatar + name, a green "Voted YES"
 * or red "Voted NO" tag, and the review body. Hairline border, 20px padding.
 */
function WatchReviewCard({
  image,
  name = "John Doe",
  vote = "yes",
  children = "I hold the Chronomètre Bleu in the highest esteem, not only for its exquisite tantalum case but also for its captivating blue dial that seems to dance with light.",
  style = {}
}) {
  const yes = vote === "yes";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      padding: 20,
      width: "100%",
      boxSizing: "border-box",
      border: "1px solid var(--border-subtle)",
      background: "var(--neutral-white)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      flexShrink: 0,
      borderRadius: "50%",
      background: image ? `url(${image}) center / cover no-repeat` : "var(--bg-subtle)",
      boxShadow: "inset 0 0 0 1.6px rgb(232,232,232)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16,
      justifyContent: "center",
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 24,
      lineHeight: 1,
      color: "var(--text-primary)"
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 14,
      lineHeight: 1,
      color: yes ? "var(--green-400)" : "var(--red-500)",
      whiteSpace: "nowrap"
    }
  }, "Voted ", yes ? "YES" : "NO")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-sans)",
      fontWeight: 400,
      fontSize: 14,
      lineHeight: 1.35,
      color: "var(--text-primary)"
    }
  }, children)));
}
Object.assign(__ds_scope, { WatchReviewCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/WatchReviewCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StatusPill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote status pill — labels a watch's voting state. Cream for open,
 * green tint for a YES-closed result, red tint for NO-closed.
 * h32, radius 8, Jost Medium 16px.
 */
function StatusPill({
  status = "open",
  children,
  style = {},
  ...rest
}) {
  const map = {
    open: {
      background: "var(--bg-secondary)",
      color: "var(--brand-primary)",
      label: "VOTING OPEN"
    },
    "closed-yes": {
      background: "var(--feedback-success-bg)",
      color: "var(--feedback-success-text)",
      label: "VOTING CLOSED"
    },
    "closed-no": {
      background: "var(--feedback-error-bg)",
      color: "var(--feedback-error-text)",
      label: "VOTING CLOSED"
    }
  };
  const s = map[status] || map.open;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      height: 32,
      padding: "8px 12px",
      borderRadius: 8,
      background: s.background,
      color: s.color,
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 16,
      lineHeight: 1,
      whiteSpace: "nowrap",
      ...style
    }
  }, rest), children ?? s.label);
}
Object.assign(__ds_scope, { StatusPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StatusPill.jsx", error: String((e && e.message) || e) }); }

// components/cards/WatchOfTheWeekCard.jsx
try { (() => {
/**
 * WatchVote "Watch of the Week" card. Editorial product card with a watch
 * photo, brand + model, rank badge, status pill, and either a live vote CTA
 * (open) or a decided result with a floating check/X badge (closed).
 */
function WatchOfTheWeekCard({
  image,
  brand = "Cartier",
  name = "Pasha de Cartier watch",
  status = "open",
  rank = "01",
  votes = "1,350",
  closingAt = "1,500",
  onVote,
  markBasePath = "../../assets/logos",
  style = {}
}) {
  const closed = status === "yes" || status === "no";
  const yes = status === "yes";
  const tint = yes ? "linear-gradient(140.7deg, rgba(86,188,121,0.2) 0%, rgba(255,255,255,0.2) 10%, rgba(255,255,255,0.2) 90%, rgba(86,188,121,0.2) 100%)" : "linear-gradient(140.7deg, rgba(193,39,45,0.2) 0%, rgba(255,255,255,0.2) 10%, rgba(255,255,255,0.2) 90%, rgba(193,39,45,0.2) 100%)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%",
      maxWidth: 453,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 40,
      padding: 24,
      borderRadius: "var(--radius-md)",
      background: closed ? `${tint}, var(--neutral-white)` : "var(--neutral-white)",
      boxShadow: closed ? `inset 0 0 0 1px ${yes ? "var(--green-400)" : "var(--red-500)"}` : "inset 0 0 0 1px var(--border-subtle)",
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.StatusPill, {
    status: closed ? yes ? "closed-yes" : "closed-no" : "open",
    style: {
      position: "absolute",
      left: 24,
      top: 24
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: 24,
      top: 24,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      height: 32,
      padding: "8px 6px",
      borderRadius: 8,
      minWidth: 36,
      background: closed ? yes ? "var(--feedback-success-bg)" : "var(--feedback-error-bg)" : "var(--bg-secondary)",
      color: closed ? yes ? "var(--feedback-success-text)" : "var(--feedback-error-text)" : "var(--text-secondary)",
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 16,
      lineHeight: 1
    }
  }, "#", rank), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 250,
      height: 250,
      flexShrink: 0,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 250,
      height: 250,
      background: image ? `url(${image}) center / cover no-repeat` : "var(--bg-subtle)"
    }
  })), closed && /*#__PURE__*/React.createElement("img", {
    src: `${markBasePath}/${yes ? "badge-check" : "badge-x"}.svg`,
    alt: "",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      right: 6,
      top: 196,
      width: 136,
      height: 136,
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 32,
      width: "100%",
      marginTop: closed ? 36 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8,
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: 21,
      lineHeight: 1,
      color: "var(--text-primary)"
    }
  }, brand), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 24,
      lineHeight: 1.25,
      color: "var(--text-primary)",
      textAlign: "center"
    }
  }, name)), closed ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 16,
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 22,
      lineHeight: 1,
      color: yes ? "var(--green-400)" : "var(--red-500)"
    }
  }, "COLLECTORS VOTED ", yes ? "YES" : "NO"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 16,
      color: "var(--text-secondary)",
      textDecoration: "underline"
    }
  }, "View detailed results")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 16,
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "dark",
    style: {
      width: "100%"
    },
    onClick: onVote
  }, "Cast your vote"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement("span", null, votes, " votes"), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: "50%",
      background: "var(--text-secondary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500
    }
  }, "closing at ", closingAt)))));
}
Object.assign(__ds_scope, { WatchOfTheWeekCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/WatchOfTheWeekCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbutton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote checkbutton — a pill-shaped selectable chip with a circular
 * indicator. Used for multi-select preference questions (brands, styles).
 * Default: warm chip / empty circle. Active: bronze fill / navy check.
 */
function Checkbutton({
  children = "Checkbutton",
  checked = false,
  onChange,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: () => onChange && onChange(!checked),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      minHeight: 44,
      padding: "10px 20px",
      borderRadius: "var(--radius-md)",
      border: "none",
      cursor: "pointer",
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 16,
      lineHeight: 1,
      transition: "background-color 140ms ease, box-shadow 140ms ease",
      background: checked ? "var(--brand-accent)" : "var(--bg-subtle)",
      boxShadow: checked ? "inset 0 0 0 1px var(--brand-accent)" : "inset 0 0 0 1px rgb(238,225,216)",
      color: checked ? "var(--text-on-dark)" : "var(--text-primary)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: "center"
    }
  }, children), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 24,
      height: 24,
      flexShrink: 0,
      borderRadius: "50%",
      background: checked ? "var(--brand-primary)" : "var(--neutral-white)",
      boxShadow: checked ? "none" : "inset 0 0 0 1px rgb(238,225,216)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, checked && /*#__PURE__*/React.createElement("svg", {
    width: 14,
    height: 11,
    viewBox: "0 0 16 13",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5.252 13 0 7.805l2.393-2.367 2.859 2.835L13.607 0 16 2.367 5.252 13Z",
    fill: "#fff"
  }))));
}
Object.assign(__ds_scope, { Checkbutton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbutton.jsx", error: String((e && e.message) || e) }); }

// components/forms/InputText.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote plain text input (no leading icon) — the "Input / Text" field used
 * for open text like the newsletter email. h64, radius 8/10, bronze focus ring.
 */
function InputText({
  label,
  placeholder = "",
  value,
  onChange,
  error = false,
  radius = 8,
  disabled = false,
  style = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  let ring = "inset 0 0 0 1px var(--border-default)";
  if (error) ring = "inset 0 0 0 1px var(--feedback-error-default)";else if (focused) ring = "inset 0 0 0 2px var(--brand-accent)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      width: "100%",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 13,
      lineHeight: 1,
      color: error ? "var(--feedback-error-default)" : "var(--text-primary)"
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      height: 64,
      padding: "0 16px",
      borderRadius: radius,
      border: "none",
      background: error ? "rgb(255,240,240)" : "var(--neutral-white)",
      boxShadow: ring,
      outline: "none",
      fontFamily: "var(--font-sans)",
      fontWeight: 400,
      fontSize: 15,
      color: error ? "var(--feedback-error-text)" : "var(--text-primary)",
      opacity: disabled ? 0.5 : 1,
      transition: "box-shadow 140ms ease"
    }
  }, rest)));
}
Object.assign(__ds_scope, { InputText });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/InputText.jsx", error: String((e && e.message) || e) }); }

// components/icons/icon-data.js
try { (() => {
// Generated by fig_materialize (moduleFormat: 'icon-data') — 48 icon(s)
// as { viewBox, body } SVG-markup entries. Render via the sibling Icon.jsx
// (<Icon name="IconAdd" />), or consume the path data directly.
let __ds_default_components_icons_icon_data_12stud1;
try {
  __ds_default_components_icons_icon_data_12stud1 = {
    "IconAdd": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.5 21 C 4.71 21 0 16.29 0 10.5 C 0 4.71 4.71 0 10.5 0 C 16.29 0 21 4.71 21 10.5 C 21 16.29 16.29 21 10.5 21 Z M 10.5 1.5 C 5.535 1.5 1.5 5.535 1.5 10.5 C 1.5 15.465 5.535 19.5 10.5 19.5 C 15.465 19.5 19.5 15.465 19.5 10.5 C 19.5 5.535 15.465 1.5 10.5 1.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.500 1.500)\"/><path d=\"M 0.75 10.5 C 0.33 10.5 0 10.17 0 9.75 L 0 0.75 C 0 0.33 0.33 0 0.75 0 C 1.17 0 1.5 0.33 1.5 0.75 L 1.5 9.75 C 1.5 10.17 1.17 10.5 0.75 10.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 11.250 6.750)\"/><path d=\"M 9.75 1.5 L 0.75 1.5 C 0.33 1.5 0 1.17 0 0.75 C 0 0.33 0.33 0 0.75 0 L 9.75 0 C 10.17 0 10.5 0.33 10.5 0.75 C 10.5 1.17 10.17 1.5 9.75 1.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6.750 11.250)\"/>"
    },
    "IconAgeRange": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 2.75 C 18 2.06 17.44 1.5 16.75 1.5 L 2.75 1.5 C 2.06 1.5 1.5 2.06 1.5 2.75 L 1.5 16.75 C 1.5 17.44 2.06 18 2.75 18 L 16.75 18 C 17.44 18 18 17.44 18 16.75 L 18 2.75 Z M 19.5 16.75 C 19.5 18.269 18.269 19.5 16.75 19.5 L 2.75 19.5 C 1.231 19.5 0 18.269 0 16.75 L 0 2.75 C 0 1.231 1.231 0 2.75 0 L 16.75 0 C 18.269 0 19.5 1.231 19.5 2.75 L 19.5 16.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 3.250)\"/><path d=\"M 0 4.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 L 1.5 4.75 C 1.5 5.164 1.164 5.5 0.75 5.5 C 0.336 5.5 0 5.164 0 4.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 15.250 1.250)\"/><path d=\"M 0 4.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 L 1.5 4.75 C 1.5 5.164 1.164 5.5 0.75 5.5 C 0.336 5.5 0 5.164 0 4.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 7.250 1.250)\"/><path d=\"M 18.75 0 C 19.164 0 19.5 0.336 19.5 0.75 C 19.5 1.164 19.164 1.5 18.75 1.5 L 0.75 1.5 C 0.336 1.5 0 1.164 0 0.75 C 0 0.336 0.336 0 0.75 0 L 18.75 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 9.250)\"/>"
    },
    "IconAnnualBudget": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 2.75 C 20 2.06 19.44 1.5 18.75 1.5 L 2.75 1.5 C 2.06 1.5 1.5 2.06 1.5 2.75 L 1.5 12.75 C 1.5 13.44 2.06 14 2.75 14 L 18.75 14 C 19.44 14 20 13.44 20 12.75 L 20 2.75 Z M 21.5 12.75 C 21.5 14.269 20.269 15.5 18.75 15.5 L 2.75 15.5 C 1.231 15.5 0 14.269 0 12.75 L 0 2.75 C 0 1.231 1.231 0 2.75 0 L 18.75 0 C 20.269 0 21.5 1.231 21.5 2.75 L 21.5 12.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 6.250)\"/><path d=\"M 3 2.75 C 3 2.418 2.868 2.101 2.634 1.866 C 2.399 1.632 2.082 1.5 1.75 1.5 L 0.75 1.5 C 0.336 1.5 0 1.164 0 0.75 C 0 0.336 0.336 0 0.75 0 L 1.75 0 C 2.479 0 3.179 0.29 3.694 0.806 C 4.21 1.321 4.5 2.021 4.5 2.75 C 4.5 3.479 4.21 4.179 3.694 4.694 C 3.179 5.21 2.479 5.5 1.75 5.5 L 0.75 5.5 C 0.336 5.5 0 5.164 0 4.75 C 0 4.336 0.336 4 0.75 4 L 1.75 4 C 2.082 4 2.399 3.868 2.634 3.634 C 2.868 3.399 3 3.082 3 2.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 15.250 10.250)\"/><path d=\"M 14.75 0 C 15.164 0 15.5 0.336 15.5 0.75 C 15.5 1.164 15.164 1.5 14.75 1.5 L 0.75 1.5 C 0.336 1.5 0 1.164 0 0.75 C 0 0.336 0.336 0 0.75 0 L 14.75 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 10.250)\"/><path d=\"M 13.75 0 C 13.986 0 14.208 0.111 14.349 0.3 L 17.349 4.3 C 17.52 4.527 17.548 4.831 17.421 5.085 C 17.294 5.339 17.034 5.5 16.75 5.5 L 0.75 5.5 C 0.466 5.5 0.206 5.339 0.079 5.085 C -0.048 4.831 -0.02 4.527 0.15 4.3 L 3.15 0.3 L 3.207 0.232 C 3.347 0.085 3.543 0 3.75 0 L 13.75 0 Z M 2.25 4 L 15.25 4 L 13.375 1.5 L 4.125 1.5 L 2.25 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.250 2.250)\"/>"
    },
    "IconArrowLeft": {
      viewBox: "0 0 24 24.030",
      body: "<path d=\"M 2.265 6.78 L 15.765 6.78 C 16.185 6.78 16.515 6.45 16.515 6.03 C 16.515 5.61 16.185 5.28 15.765 5.28 L 2.265 5.28 C 1.845 5.28 1.515 5.61 1.515 6.03 C 1.515 6.45 1.845 6.78 2.265 6.78 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 6)\"/><path d=\"M 6.015 12.03 C 6.113 12.031 6.211 12.012 6.301 11.973 C 6.392 11.934 6.473 11.877 6.54 11.805 C 6.84 11.505 6.84 11.04 6.54 10.74 L 1.815 6.015 L 6.54 1.29 C 6.84 0.99 6.84 0.525 6.54 0.225 C 6.24 -0.075 5.775 -0.075 5.475 0.225 L 0.225 5.475 C -0.075 5.775 -0.075 6.24 0.225 6.54 L 5.475 11.79 C 5.625 11.94 5.82 12.015 6 12.015 L 6.015 12.03 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 6)\"/>"
    },
    "IconArrowRight": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14.25 1.5 L 0.75 1.5 C 0.33 1.5 0 1.17 0 0.75 C 0 0.33 0.33 0 0.75 0 L 14.25 0 C 14.67 0 15 0.33 15 0.75 C 15 1.17 14.67 1.5 14.25 1.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.500 5.970) matrix(1 0 0 1 0 5.280)\"/><path d=\"M 0.75 12.03 C 0.652 12.031 0.554 12.012 0.464 11.973 C 0.373 11.934 0.292 11.877 0.225 11.805 C -0.075 11.505 -0.075 11.04 0.225 10.74 L 4.95 6.015 L 0.225 1.29 C -0.075 0.99 -0.075 0.525 0.225 0.225 C 0.525 -0.075 0.99 -0.075 1.29 0.225 L 6.54 5.475 C 6.84 5.775 6.84 6.24 6.54 6.54 L 1.29 11.79 C 1.14 11.94 0.945 12.015 0.765 12.015 L 0.75 12.03 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.500 5.970) matrix(1 0 0 1 9.750 0)\"/>"
    },
    "IconBrandPreference": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.75 0 C 11.036 0 11.297 0.162 11.423 0.418 L 14.338 6.324 L 20.859 7.278 C 21.141 7.32 21.376 7.518 21.464 7.789 C 21.552 8.06 21.478 8.359 21.274 8.558 L 16.556 13.152 L 17.669 19.644 C 17.717 19.925 17.602 20.209 17.371 20.377 C 17.14 20.545 16.834 20.566 16.581 20.434 L 10.75 17.366 L 4.919 20.434 C 4.667 20.566 4.36 20.545 4.129 20.377 C 3.898 20.209 3.783 19.925 3.831 19.644 L 4.944 13.152 L 0.227 8.558 C 0.022 8.359 -0.051 8.06 0.036 7.789 C 0.124 7.518 0.359 7.32 0.642 7.278 L 7.161 6.324 L 10.077 0.418 L 10.131 0.326 C 10.27 0.124 10.501 0 10.75 0 Z M 8.333 7.342 C 8.224 7.563 8.013 7.716 7.769 7.752 L 2.362 8.542 L 6.274 12.353 C 6.451 12.525 6.531 12.773 6.49 13.017 L 5.566 18.398 L 10.402 15.856 L 10.485 15.818 C 10.684 15.743 10.908 15.756 11.099 15.856 L 15.934 18.398 L 15.011 13.017 C 14.969 12.773 15.05 12.525 15.227 12.353 L 19.138 8.542 L 13.732 7.752 C 13.488 7.716 13.276 7.563 13.167 7.342 L 10.75 2.444 L 8.333 7.342 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 1.250)\"/>"
    },
    "IconBuyingFrequency": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 4.999 L 15.375 1.5 L 4.125 1.5 L 1.5 4.999 L 1.5 18.75 C 1.5 19.082 1.632 19.399 1.866 19.634 C 2.101 19.868 2.418 20 2.75 20 L 16.75 20 C 17.082 20 17.399 19.868 17.634 19.634 C 17.868 19.399 18 19.082 18 18.75 L 18 4.999 Z M 19.5 18.75 C 19.5 19.479 19.21 20.179 18.694 20.694 C 18.179 21.21 17.479 21.5 16.75 21.5 L 2.75 21.5 C 2.021 21.5 1.321 21.21 0.806 20.694 C 0.29 20.179 0 19.479 0 18.75 L 0 4.75 C 0 4.588 0.053 4.43 0.15 4.3 L 3.15 0.3 L 3.207 0.232 C 3.348 0.085 3.544 0 3.75 0 L 15.75 0 C 15.986 0 16.208 0.111 16.35 0.3 L 19.35 4.3 C 19.447 4.43 19.5 4.588 19.5 4.75 L 19.5 18.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 1.250)\"/><path d=\"M 18.75 0 C 19.164 0 19.5 0.336 19.5 0.75 C 19.5 1.164 19.164 1.5 18.75 1.5 L 0.75 1.5 C 0.336 1.5 0 1.164 0 0.75 C 0 0.336 0.336 0 0.75 0 L 18.75 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 5.250)\"/><path d=\"M 0 0.75 C 0 0.336 0.336 0 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 C 1.5 1.612 1.843 2.438 2.452 3.048 C 3.062 3.657 3.888 4 4.75 4 C 5.612 4 6.438 3.657 7.048 3.048 C 7.657 2.438 8 1.612 8 0.75 C 8 0.336 8.336 0 8.75 0 C 9.164 0 9.5 0.336 9.5 0.75 C 9.5 2.01 8.999 3.218 8.108 4.108 C 7.218 4.999 6.01 5.5 4.75 5.5 C 3.49 5.5 2.282 4.999 1.392 4.108 C 0.501 3.218 0 2.01 0 0.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 7.250 9.250)\"/>"
    },
    "IconChevronUp": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 1.414 0 L 0 1.414 L 7.071 8.485 L 14.142 1.414 L 12.728 0 L 7.071 5.657 L 1.414 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 -1 4.929 16.243)\"/>"
    },
    "IconChevronLeft": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6 12 L 0 6 L 6 0 L 7.4 1.4 L 2.8 6 L 7.4 10.6 L 6 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 8 6)\"/>"
    },
    "IconChevronDown": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 12.728 8.485 L 14.142 7.071 L 7.071 0 L 0 7.071 L 1.414 8.485 L 7.071 2.828 L 12.728 8.485 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 -1 4.929 16.243)\"/>"
    },
    "IconClose": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 0.6 C 0 0.269 0.269 0 0.6 0 L 11.4 0 C 11.731 0 12 0.269 12 0.6 L 12 0.6 C 12 0.931 11.731 1.2 11.4 1.2 L 0.6 1.2 C 0.269 1.2 0 0.931 0 0.6 L 0 0.6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(0.707 0.707 -0.707 0.707 8.182 7.200)\"/><path d=\"M 0 0.6 C 0 0.269 0.269 0 0.6 0 L 11.4 0 C 11.731 0 12 0.269 12 0.6 L 12 0.6 C 12 0.931 11.731 1.2 11.4 1.2 L 0.6 1.2 C 0.269 1.2 0 0.931 0 0.6 L 0 0.6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(0.707 -0.707 0.707 0.707 7.333 15.600)\"/>"
    },
    "IconCollectingFocus": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 10.75 C 20 5.641 15.859 1.5 10.75 1.5 C 5.641 1.5 1.5 5.641 1.5 10.75 C 1.5 15.859 5.641 20 10.75 20 C 15.859 20 20 15.859 20 10.75 Z M 21.5 10.75 C 21.5 16.687 16.687 21.5 10.75 21.5 C 4.813 21.5 0 16.687 0 10.75 C 0 4.813 4.813 0 10.75 0 C 16.687 0 21.5 4.813 21.5 10.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 1.250)\"/><path d=\"M 12 6.75 C 12 3.851 9.649 1.5 6.75 1.5 C 3.851 1.5 1.5 3.851 1.5 6.75 C 1.5 9.649 3.851 12 6.75 12 C 9.649 12 12 9.649 12 6.75 Z M 13.5 6.75 C 13.5 10.478 10.478 13.5 6.75 13.5 C 3.022 13.5 0 10.478 0 6.75 C 0 3.022 3.022 0 6.75 0 C 10.478 0 13.5 3.022 13.5 6.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.250 5.250)\"/><path d=\"M 4 2.75 C 4 2.06 3.44 1.5 2.75 1.5 C 2.06 1.5 1.5 2.06 1.5 2.75 C 1.5 3.44 2.06 4 2.75 4 C 3.44 4 4 3.44 4 2.75 Z M 5.5 2.75 C 5.5 4.269 4.269 5.5 2.75 5.5 C 1.231 5.5 0 4.269 0 2.75 C 0 1.231 1.231 0 2.75 0 C 4.269 0 5.5 1.231 5.5 2.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 9.250 9.250)\"/>"
    },
    "IconCollectionSize": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.495 0.045 C 10.687 -0.025 10.9 -0.013 11.085 0.079 L 21.085 5.079 C 21.339 5.206 21.5 5.466 21.5 5.75 C 21.5 6.034 21.339 6.294 21.085 6.421 L 11.085 11.421 C 10.874 11.526 10.626 11.526 10.415 11.421 L 0.415 6.421 C 0.161 6.294 0 6.034 0 5.75 C 0 5.466 0.161 5.206 0.415 5.079 L 10.415 0.079 L 10.495 0.045 Z M 2.427 5.75 L 10.75 9.911 L 19.073 5.75 L 10.75 1.588 L 2.427 5.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 1.250)\"/><path d=\"M 20.415 0.079 C 20.785 -0.106 21.236 0.045 21.421 0.415 C 21.606 0.785 21.455 1.236 21.085 1.421 L 11.085 6.421 C 10.874 6.526 10.626 6.526 10.415 6.421 L 0.415 1.421 C 0.045 1.236 -0.106 0.785 0.079 0.415 C 0.264 0.045 0.715 -0.106 1.085 0.079 L 10.75 4.911 L 20.415 0.079 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 16.250)\"/><path d=\"M 20.415 0.079 C 20.785 -0.106 21.236 0.045 21.421 0.415 C 21.606 0.785 21.455 1.236 21.085 1.421 L 11.085 6.421 C 10.874 6.526 10.626 6.526 10.415 6.421 L 0.415 1.421 C 0.045 1.236 -0.106 0.785 0.079 0.415 C 0.264 0.045 0.715 -0.106 1.085 0.079 L 10.75 4.911 L 20.415 0.079 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 11.250)\"/>"
    },
    "IconCollectionValue": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16.75 0 C 17.001 0 17.235 0.125 17.374 0.334 L 21.374 6.334 C 21.552 6.601 21.54 6.952 21.345 7.207 L 11.345 20.207 C 11.203 20.392 10.983 20.5 10.75 20.5 C 10.517 20.5 10.297 20.392 10.155 20.207 L 0.155 7.207 C -0.04 6.952 -0.052 6.601 0.126 6.334 L 4.126 0.334 L 4.183 0.26 C 4.324 0.096 4.531 0 4.75 0 L 16.75 0 Z M 1.672 6.718 L 10.75 18.52 L 19.827 6.718 L 16.349 1.5 L 5.151 1.5 L 1.672 6.718 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 2.250)\"/><path d=\"M 20.75 0 C 21.164 0 21.5 0.336 21.5 0.75 C 21.5 1.164 21.164 1.5 20.75 1.5 L 0.75 1.5 C 0.336 1.5 0 1.164 0 0.75 C 0 0.336 0.336 0 0.75 0 L 20.75 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 8.250)\"/>"
    },
    "IconCountry": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 10.75 C 20 5.641 15.859 1.5 10.75 1.5 C 5.641 1.5 1.5 5.641 1.5 10.75 C 1.5 15.859 5.641 20 10.75 20 C 15.859 20 20 15.859 20 10.75 Z M 21.5 10.75 C 21.5 16.687 16.687 21.5 10.75 21.5 C 4.813 21.5 0 16.687 0 10.75 C 0 4.813 4.813 0 10.75 0 C 16.687 0 21.5 4.813 21.5 10.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 1.250)\"/><path d=\"M 20.75 0 C 21.164 0 21.5 0.336 21.5 0.75 C 21.5 1.164 21.164 1.5 20.75 1.5 L 0.75 1.5 C 0.336 1.5 0 1.164 0 0.75 C 0 0.336 0.336 0 0.75 0 L 20.75 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 11.250)\"/><path d=\"M 4.75 0 C 4.961 0 5.162 0.089 5.304 0.244 C 7.928 3.117 9.419 6.845 9.5 10.734 C 9.5 10.745 9.5 10.755 9.5 10.766 C 9.419 14.655 7.928 18.383 5.304 21.256 C 5.162 21.411 4.961 21.5 4.75 21.5 C 4.539 21.5 4.339 21.411 4.196 21.256 C 1.573 18.383 0.081 14.655 0 10.766 C 0 10.755 0 10.745 0 10.734 C 0.081 6.845 1.573 3.117 4.196 0.244 L 4.252 0.189 C 4.389 0.068 4.566 0 4.75 0 Z M 4.75 1.903 C 2.721 4.404 1.571 7.514 1.5 10.75 C 1.571 13.986 2.721 17.095 4.75 19.596 C 6.779 17.095 7.928 13.986 7.999 10.75 C 7.928 7.514 6.78 4.404 4.75 1.903 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 7.250 1.250)\"/>"
    },
    "IconDecisionDriver": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.174 0.269 C 10.387 0.014 10.743 -0.07 11.049 0.062 C 11.354 0.195 11.535 0.512 11.494 0.842 L 10.599 8 L 18.75 8 C 19.041 8 19.305 8.168 19.428 8.431 C 19.552 8.695 19.512 9.007 19.326 9.23 L 9.326 21.23 C 9.113 21.486 8.756 21.57 8.451 21.437 C 8.146 21.305 7.964 20.987 8.006 20.657 L 8.9 13.5 L 0.75 13.5 C 0.459 13.5 0.194 13.331 0.071 13.068 C -0.052 12.805 -0.013 12.493 0.174 12.269 L 10.174 0.269 Z M 2.351 12 L 9.75 12 C 9.965 12 10.17 12.092 10.312 12.254 C 10.454 12.415 10.52 12.629 10.494 12.842 L 9.81 18.303 L 17.148 9.5 L 9.75 9.5 C 9.535 9.5 9.33 9.407 9.187 9.246 C 9.045 9.085 8.979 8.87 9.006 8.657 L 9.688 3.195 L 2.351 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 1.250)\"/>"
    },
    "IconDecisionStyle": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.75 0 C 15.55 0 18.484 2.17 20.422 4.237 C 21.397 5.278 22.144 6.316 22.645 7.093 C 22.897 7.482 23.088 7.808 23.218 8.038 C 23.282 8.153 23.332 8.246 23.366 8.31 C 23.383 8.341 23.396 8.366 23.405 8.384 L 23.42 8.413 C 23.42 8.413 23.421 8.415 22.75 8.75 C 23.411 9.08 23.421 9.086 23.421 9.086 L 23.42 9.087 L 23.405 9.116 C 23.396 9.134 23.383 9.159 23.366 9.19 C 23.332 9.254 23.282 9.347 23.218 9.462 C 23.088 9.692 22.897 10.018 22.645 10.407 C 22.144 11.184 21.397 12.222 20.422 13.263 C 18.484 15.33 15.55 17.5 11.75 17.5 C 7.95 17.5 5.016 15.33 3.078 13.263 C 2.102 12.222 1.356 11.184 0.854 10.407 C 0.603 10.018 0.412 9.692 0.282 9.462 C 0.217 9.347 0.168 9.254 0.134 9.19 C 0.117 9.159 0.104 9.134 0.095 9.116 L 0.08 9.087 C 0.08 9.087 0.079 9.085 0.75 8.75 C 0.089 8.42 0.079 8.414 0.079 8.414 L 0.08 8.413 L 0.095 8.384 C 0.104 8.366 0.117 8.341 0.134 8.31 C 0.168 8.246 0.217 8.153 0.282 8.038 C 0.412 7.808 0.603 7.482 0.854 7.093 C 1.356 6.316 2.102 5.278 3.078 4.237 C 5.016 2.17 7.95 0 11.75 0 Z M 11.75 1.5 C 8.55 1.5 5.984 3.33 4.172 5.263 C 3.273 6.222 2.581 7.184 2.114 7.907 C 1.89 8.254 1.719 8.544 1.602 8.75 C 1.719 8.956 1.89 9.246 2.114 9.593 C 2.581 10.316 3.273 11.278 4.172 12.237 C 5.984 14.17 8.55 16 11.75 16 C 14.95 16 17.516 14.17 19.328 12.237 C 20.227 11.278 20.919 10.316 21.386 9.593 C 21.61 9.246 21.78 8.956 21.896 8.75 C 21.78 8.544 21.61 8.254 21.386 7.907 C 20.919 7.184 20.227 6.222 19.328 5.263 C 17.516 3.33 14.95 1.5 11.75 1.5 Z M 0.75 8.75 L 0.079 9.085 C -0.026 8.874 -0.026 8.626 0.079 8.415 L 0.75 8.75 Z M 23.421 8.415 C 23.526 8.626 23.526 8.874 23.421 9.085 L 22.75 8.75 L 23.421 8.415 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.250 3.250)\"/><path d=\"M 6 3.75 C 6 2.507 4.993 1.5 3.75 1.5 C 2.507 1.5 1.5 2.507 1.5 3.75 C 1.5 4.993 2.507 6 3.75 6 C 4.993 6 6 4.993 6 3.75 Z M 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 8.250 8.250)\"/>"
    },
    "IconDiscoveryChannels": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 10.75 C 20 5.641 15.859 1.5 10.75 1.5 C 5.641 1.5 1.5 5.641 1.5 10.75 C 1.5 15.859 5.641 20 10.75 20 C 15.859 20 20 15.859 20 10.75 Z M 21.5 10.75 C 21.5 16.687 16.687 21.5 10.75 21.5 C 4.813 21.5 0 16.687 0 10.75 C 0 4.813 4.813 0 10.75 0 C 16.687 0 21.5 4.813 21.5 10.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 1.250)\"/><path d=\"M 8.993 0.038 C 9.263 -0.051 9.56 0.019 9.761 0.22 C 9.962 0.421 10.031 0.718 9.942 0.988 L 7.822 7.348 C 7.747 7.571 7.571 7.747 7.348 7.822 L 0.988 9.942 C 0.718 10.031 0.421 9.962 0.22 9.761 C 0.019 9.56 -0.051 9.263 0.038 8.993 L 2.158 2.633 C 2.233 2.409 2.409 2.233 2.633 2.158 L 8.993 0.038 Z M 3.462 3.462 L 1.936 8.044 L 6.517 6.517 L 8.044 1.936 L 3.462 3.462 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 7.010 7.010)\"/>"
    },
    "IconEmail": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 2.75 C 20 2.06 19.44 1.5 18.75 1.5 L 2.75 1.5 C 2.06 1.5 1.5 2.06 1.5 2.75 L 1.5 14.75 C 1.5 15.44 2.06 16 2.75 16 L 18.75 16 C 19.44 16 20 15.44 20 14.75 L 20 2.75 Z M 21.5 14.75 C 21.5 16.269 20.269 17.5 18.75 17.5 L 2.75 17.5 C 1.231 17.5 0 16.269 0 14.75 L 0 2.75 C 0 1.231 1.231 0 2.75 0 L 18.75 0 C 20.269 0 21.5 1.231 21.5 2.75 L 21.5 14.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 3.250)\"/><path d=\"M 20.32 0.135 C 20.659 -0.102 21.126 -0.019 21.364 0.32 C 21.601 0.659 21.519 1.126 21.179 1.364 L 11.179 8.364 C 10.921 8.545 10.578 8.545 10.32 8.364 L 0.32 1.364 C -0.019 1.126 -0.102 0.659 0.135 0.32 C 0.373 -0.019 0.84 -0.102 1.179 0.135 L 10.75 6.835 L 20.32 0.135 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 6.750)\"/>"
    },
    "IconFavoriteBrands": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20.903 6.252 C 20.903 5.628 20.78 5.01 20.541 4.434 C 20.302 3.857 19.952 3.334 19.511 2.893 C 19.07 2.451 18.546 2.1 17.97 1.861 C 17.393 1.622 16.775 1.5 16.151 1.5 C 15.527 1.5 14.909 1.623 14.333 1.861 C 13.757 2.1 13.233 2.45 12.792 2.892 L 11.731 3.952 C 11.439 4.245 10.964 4.245 10.671 3.952 L 9.611 2.893 C 8.72 2.002 7.511 1.501 6.251 1.501 C 4.991 1.501 3.783 2.002 2.892 2.893 C 2.001 3.784 1.5 4.992 1.5 6.252 C 1.5 7.512 2.001 8.72 2.892 9.611 L 11.201 17.921 L 19.511 9.611 C 19.952 9.17 20.302 8.647 20.541 8.07 C 20.78 7.494 20.903 6.876 20.903 6.252 Z M 22.403 6.252 C 22.403 7.073 22.241 7.886 21.927 8.645 C 21.613 9.403 21.152 10.092 20.571 10.672 L 11.731 19.512 C 11.439 19.805 10.964 19.805 10.671 19.512 L 1.831 10.672 C 0.659 9.5 0 7.91 0 6.252 C 0 4.594 0.659 3.003 1.831 1.831 C 3.003 0.659 4.593 0.001 6.251 0.001 C 7.909 0.001 9.5 0.659 10.672 1.831 L 11.201 2.36 L 11.731 1.831 C 12.312 1.251 13.001 0.79 13.759 0.476 C 14.517 0.161 15.33 0 16.151 0 C 16.972 0 17.785 0.161 18.544 0.476 C 19.302 0.79 19.99 1.251 20.57 1.831 C 21.151 2.411 21.612 3.101 21.927 3.859 C 22.241 4.618 22.403 5.431 22.403 6.252 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.799 2.248)\"/>"
    },
    "IconFavoriteWatches": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14 3.75 C 14 2.507 12.993 1.5 11.75 1.5 L 3.75 1.5 C 2.507 1.5 1.5 2.507 1.5 3.75 L 1.5 9.75 C 1.5 10.993 2.507 12 3.75 12 L 11.75 12 C 12.993 12 14 10.993 14 9.75 L 14 3.75 Z M 15.5 9.75 C 15.5 11.821 13.821 13.5 11.75 13.5 L 3.75 13.5 C 1.679 13.5 0 11.821 0 9.75 L 0 3.75 C 0 1.679 1.679 0 3.75 0 L 11.75 0 C 13.821 0 15.5 1.679 15.5 3.75 L 15.5 9.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.250 5.250)\"/><path d=\"M 0 0.75 C 0 0.336 0.336 0 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 L 1.5 3.439 L 3.28 5.22 C 3.573 5.513 3.573 5.987 3.28 6.28 C 2.987 6.573 2.513 6.573 2.22 6.28 L 0.22 4.28 C 0.079 4.14 0 3.949 0 3.75 L 0 0.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 11.250 8.250)\"/><path d=\"M 7.602 0.015 C 8.009 -0.066 8.404 0.197 8.485 0.603 L 9.485 5.603 C 9.529 5.823 9.472 6.052 9.33 6.226 C 9.188 6.399 8.975 6.5 8.75 6.5 L 0.75 6.5 C 0.525 6.5 0.312 6.399 0.17 6.226 C 0.027 6.052 -0.029 5.823 0.015 5.603 L 1.015 0.603 C 1.096 0.197 1.491 -0.066 1.897 0.015 C 2.303 0.096 2.567 0.491 2.485 0.898 L 1.665 5 L 7.835 5 L 7.015 0.898 C 6.933 0.491 7.197 0.096 7.602 0.015 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 7.250 0.250)\"/><path d=\"M 8.75 0 C 8.975 0 9.188 0.101 9.33 0.274 C 9.472 0.448 9.529 0.677 9.485 0.897 L 8.485 5.897 C 8.404 6.303 8.009 6.567 7.602 6.485 C 7.197 6.404 6.933 6.009 7.015 5.603 L 7.835 1.5 L 1.665 1.5 L 2.485 5.603 C 2.567 6.009 2.303 6.404 1.897 6.485 C 1.491 6.567 1.096 6.303 1.015 5.897 L 0.015 0.897 C -0.029 0.677 0.027 0.448 0.17 0.274 C 0.312 0.101 0.525 0 0.75 0 L 8.75 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 7.250 17.250)\"/>"
    },
    "IconGender": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 6.75 L 16 4.75 C 16 3.888 15.657 3.062 15.048 2.452 C 14.438 1.843 13.612 1.5 12.75 1.5 L 4.75 1.5 C 3.888 1.5 3.062 1.843 2.452 2.452 C 1.843 3.062 1.5 3.888 1.5 4.75 L 1.5 6.75 C 1.5 7.164 1.164 7.5 0.75 7.5 C 0.336 7.5 0 7.164 0 6.75 L 0 4.75 C 0 3.49 0.501 2.282 1.392 1.392 C 2.282 0.501 3.49 0 4.75 0 L 12.75 0 C 14.01 0 15.218 0.501 16.108 1.392 C 16.999 2.282 17.5 3.49 17.5 4.75 L 17.5 6.75 C 17.5 7.164 17.164 7.5 16.75 7.5 C 16.336 7.5 16 7.164 16 6.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.250 14.250)\"/><path d=\"M 8 4.75 C 8 2.955 6.545 1.5 4.75 1.5 C 2.955 1.5 1.5 2.955 1.5 4.75 C 1.5 6.545 2.955 8 4.75 8 C 6.545 8 8 6.545 8 4.75 Z M 9.5 4.75 C 9.5 7.373 7.373 9.5 4.75 9.5 C 2.127 9.5 0 7.373 0 4.75 C 0 2.127 2.127 0 4.75 0 C 7.373 0 9.5 2.127 9.5 4.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.250 2.250)\"/><path d=\"M 3.001 6.621 L 3.001 4.621 C 3 3.901 2.76 3.201 2.319 2.632 C 1.878 2.063 1.26 1.657 0.563 1.477 C 0.162 1.374 -0.08 0.964 0.024 0.563 C 0.127 0.162 0.537 -0.08 0.938 0.024 C 1.957 0.287 2.86 0.882 3.504 1.713 C 4.149 2.545 4.5 3.567 4.501 4.62 L 4.501 6.621 C 4.5 7.035 4.165 7.371 3.751 7.371 C 3.336 7.371 3.001 7.035 3.001 6.621 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 19.249 14.379)\"/><path d=\"M 3.008 4.625 C 3.008 3.903 2.768 3.202 2.325 2.632 C 1.883 2.062 1.263 1.656 0.564 1.477 C 0.163 1.374 -0.079 0.966 0.023 0.564 C 0.126 0.163 0.534 -0.079 0.936 0.023 C 1.957 0.285 2.863 0.88 3.51 1.713 C 4.156 2.546 4.508 3.57 4.508 4.625 C 4.508 5.68 4.156 6.704 3.51 7.537 C 2.863 8.37 1.957 8.965 0.936 9.227 C 0.534 9.329 0.126 9.087 0.023 8.686 C -0.079 8.284 0.163 7.876 0.564 7.773 C 1.263 7.594 1.883 7.188 2.325 6.618 C 2.768 6.048 3.008 5.347 3.008 4.625 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 15.250 2.380)\"/>"
    },
    "IconInstagram": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 5.8 0 L 14.2 0 C 17.4 0 20 2.6 20 5.8 L 20 14.2 C 20 15.738 19.389 17.214 18.301 18.301 C 17.214 19.389 15.738 20 14.2 20 L 5.8 20 C 2.6 20 0 17.4 0 14.2 L 0 5.8 C 0 4.262 0.611 2.786 1.699 1.699 C 2.786 0.611 4.262 0 5.8 0 Z M 5.6 2 C 4.645 2 3.73 2.379 3.054 3.054 C 2.379 3.73 2 4.645 2 5.6 L 2 14.4 C 2 16.39 3.61 18 5.6 18 L 14.4 18 C 15.355 18 16.27 17.621 16.946 16.946 C 17.621 16.27 18 15.355 18 14.4 L 18 5.6 C 18 3.61 16.39 2 14.4 2 L 5.6 2 Z M 15.25 3.5 C 15.582 3.5 15.899 3.632 16.134 3.866 C 16.368 4.101 16.5 4.418 16.5 4.75 C 16.5 5.082 16.368 5.399 16.134 5.634 C 15.899 5.868 15.582 6 15.25 6 C 14.918 6 14.601 5.868 14.366 5.634 C 14.132 5.399 14 5.082 14 4.75 C 14 4.418 14.132 4.101 14.366 3.866 C 14.601 3.632 14.918 3.5 15.25 3.5 Z M 10 5 C 11.326 5 12.598 5.527 13.536 6.464 C 14.473 7.402 15 8.674 15 10 C 15 11.326 14.473 12.598 13.536 13.536 C 12.598 14.473 11.326 15 10 15 C 8.674 15 7.402 14.473 6.464 13.536 C 5.527 12.598 5 11.326 5 10 C 5 8.674 5.527 7.402 6.464 6.464 C 7.402 5.527 8.674 5 10 5 Z M 10 7 C 9.204 7 8.441 7.316 7.879 7.879 C 7.316 8.441 7 9.204 7 10 C 7 10.796 7.316 11.559 7.879 12.121 C 8.441 12.684 9.204 13 10 13 C 10.796 13 11.559 12.684 12.121 12.121 C 12.684 11.559 13 10.796 13 10 C 13 9.204 12.684 8.441 12.121 7.879 C 11.559 7.316 10.796 7 10 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconLink": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 12.071 C 0 11.415 0.13 10.764 0.381 10.157 C 0.632 9.551 1.001 8.999 1.465 8.535 L 2.879 7.121 C 3.269 6.731 3.903 6.731 4.293 7.121 C 4.683 7.512 4.683 8.146 4.293 8.536 L 2.879 9.95 C 2.6 10.229 2.379 10.559 2.229 10.923 C 2.078 11.287 2 11.677 2 12.071 C 2 12.465 2.078 12.855 2.229 13.219 C 2.379 13.583 2.6 13.914 2.879 14.192 C 3.157 14.471 3.488 14.692 3.852 14.843 C 4.216 14.994 4.606 15.071 5 15.071 C 5.394 15.071 5.784 14.994 6.148 14.843 C 6.512 14.692 6.843 14.471 7.121 14.192 L 8.533 12.779 C 8.923 12.388 9.556 12.388 9.947 12.778 C 10.338 13.169 10.338 13.802 9.948 14.192 L 8.536 15.606 C 8.072 16.071 7.52 16.439 6.913 16.69 C 6.307 16.942 5.656 17.071 5 17.071 C 4.343 17.071 3.693 16.942 3.087 16.69 C 2.48 16.439 1.929 16.071 1.465 15.606 C 1.001 15.142 0.632 14.591 0.381 13.984 C 0.13 13.378 0 12.728 0 12.071 Z M 10.657 5.001 C 11.048 4.61 11.681 4.61 12.071 5.001 C 12.462 5.392 12.462 6.025 12.071 6.415 L 6.415 12.071 C 6.025 12.462 5.392 12.462 5.001 12.071 C 4.61 11.681 4.61 11.048 5.001 10.657 L 10.657 5.001 Z M 15.07 5 C 15.07 4.606 14.993 4.216 14.842 3.852 C 14.691 3.488 14.47 3.157 14.191 2.879 C 13.913 2.6 13.582 2.379 13.218 2.229 C 12.854 2.078 12.464 2 12.07 2 C 11.676 2 11.286 2.078 10.922 2.229 C 10.558 2.379 10.227 2.6 9.948 2.879 L 8.535 4.293 C 8.145 4.683 7.511 4.683 7.12 4.293 C 6.73 3.903 6.73 3.269 7.12 2.879 L 8.534 1.465 C 8.998 1.001 9.55 0.632 10.156 0.381 C 10.763 0.13 11.414 0 12.07 0 C 12.727 0 13.377 0.13 13.983 0.381 C 14.59 0.632 15.141 1.001 15.605 1.465 C 16.07 1.929 16.438 2.48 16.689 3.087 C 16.941 3.693 17.07 4.343 17.07 5 C 17.07 5.656 16.941 6.307 16.689 6.913 C 16.438 7.52 16.07 8.072 15.605 8.536 L 14.191 9.95 C 13.801 10.34 13.168 10.34 12.777 9.95 C 12.387 9.56 12.387 8.926 12.777 8.535 L 14.191 7.121 C 14.47 6.843 14.691 6.512 14.842 6.148 C 14.993 5.784 15.07 5.394 15.07 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.464 3.464)\"/>"
    },
    "IconList": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9.75 0 L 0.75 0 C 0.336 0 0 0.336 0 0.75 C 0 1.164 0.336 1.5 0.75 1.5 L 9.75 1.5 C 10.164 1.5 10.5 1.164 10.5 0.75 C 10.5 0.336 10.164 0 9.75 0 Z M 6.75 3 L 0.75 3 C 0.336 3 0 3.336 0 3.75 C 0 4.164 0.336 4.5 0.75 4.5 L 6.75 4.5 C 7.164 4.5 7.5 4.164 7.5 3.75 C 7.5 3.336 7.164 3 6.75 3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.500 4.500)\"/><path d=\"M 16.5 0 L 3 0 C 1.345 0 0 1.345 0 3 L 0 18 C 0 18.291 0.168 18.557 0.432 18.68 C 0.532 18.726 0.64 18.75 0.75 18.75 C 0.923 18.75 1.094 18.69 1.23 18.576 L 5.522 15 L 16.5 15 C 18.154 15 19.5 13.655 19.5 12 L 19.5 3 C 19.5 1.345 18.154 0 16.5 0 Z M 18 12 C 18 12.826 17.328 13.5 16.5 13.5 L 5.25 13.5 C 5.075 13.5 4.905 13.561 4.77 13.674 L 1.5 16.399 L 1.5 3 C 1.5 2.174 2.172 1.5 3 1.5 L 16.5 1.5 C 17.328 1.5 18 2.174 18 3 L 18 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/><path d=\"M 15 0 C 14.586 0 14.25 0.336 14.25 0.75 C 14.25 1.164 14.586 1.5 15 1.5 C 15.828 1.5 16.5 2.174 16.5 3 L 16.5 15.688 L 13.968 13.663 C 13.835 13.558 13.67 13.5 13.5 13.5 L 3 13.5 C 2.172 13.5 1.5 12.826 1.5 12 L 1.5 11.25 C 1.5 10.836 1.164 10.5 0.75 10.5 C 0.336 10.5 0 10.836 0 11.25 L 0 12 C 0 13.655 1.345 15 3 15 L 13.236 15 L 16.781 17.837 C 16.914 17.942 17.08 18 17.25 18 C 17.36 18 17.471 17.976 17.576 17.927 C 17.703 17.865 17.81 17.769 17.885 17.649 C 17.96 17.53 18 17.391 18 17.25 L 18 3 C 18 1.345 16.654 0 15 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 6)\"/>"
    },
    "IconLock": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9 0 C 10.552 0 12.044 0.602 13.162 1.679 C 14.28 2.756 14.938 4.224 14.996 5.775 L 15 6 L 16 6 C 16.504 6 16.99 6.19 17.36 6.533 C 17.73 6.876 17.957 7.347 17.995 7.85 L 18 8 L 18 18 C 18 18.504 17.81 18.99 17.467 19.36 C 17.124 19.73 16.653 19.957 16.15 19.995 L 16 20 L 2 20 C 1.496 20 1.01 19.81 0.64 19.467 C 0.27 19.124 0.043 18.653 0.005 18.15 L 0 18 L 0 8 C 0 7.496 0.19 7.01 0.533 6.64 C 0.876 6.27 1.347 6.043 1.85 6.005 L 2 6 L 3 6 C 3 4.409 3.633 2.883 4.758 1.758 C 5.883 0.633 7.409 0 9 0 Z M 9 10 C 8.56 10 8.131 10.145 7.782 10.413 C 7.433 10.681 7.182 11.057 7.068 11.482 C 6.954 11.908 6.984 12.359 7.152 12.766 C 7.321 13.172 7.619 13.512 8 13.732 L 8 15 L 8.007 15.117 C 8.037 15.37 8.163 15.602 8.358 15.766 C 8.554 15.929 8.804 16.012 9.059 15.997 C 9.313 15.982 9.553 15.871 9.728 15.686 C 9.902 15.5 10 15.255 10 15 L 10 13.732 L 10.134 13.647 C 10.485 13.406 10.75 13.057 10.89 12.654 C 11.029 12.251 11.036 11.814 10.909 11.406 C 10.783 10.999 10.529 10.643 10.186 10.39 C 9.842 10.137 9.427 10 9 10 Z M 9 2 C 7.939 2 6.922 2.422 6.172 3.172 C 5.422 3.922 5 4.939 5 6 L 13 6 C 13 4.939 12.578 3.922 11.828 3.172 C 11.078 2.422 10.061 2 9 2 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 3 2)\"/>"
    },
    "IconMembership": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 2.429 0 C 2.601 0 2.763 0.086 2.858 0.23 L 3.45 1.121 L 4.48 1.409 C 4.647 1.455 4.779 1.582 4.832 1.746 C 4.885 1.91 4.853 2.09 4.746 2.226 L 4.081 3.064 L 4.126 4.133 C 4.133 4.305 4.054 4.47 3.914 4.571 C 3.774 4.673 3.593 4.698 3.431 4.638 L 2.429 4.265 L 1.426 4.638 C 1.264 4.698 1.083 4.673 0.943 4.571 C 0.804 4.47 0.724 4.305 0.731 4.133 L 0.776 3.064 L 0.112 2.226 C 0.004 2.09 -0.028 1.91 0.025 1.746 C 0.079 1.582 0.211 1.455 0.377 1.409 L 1.407 1.121 L 1.999 0.23 C 2.095 0.086 2.256 0 2.429 0 Z M 2.16 1.852 C 2.092 1.955 1.988 2.03 1.869 2.063 L 1.402 2.193 L 1.703 2.574 C 1.78 2.671 1.819 2.792 1.814 2.916 L 1.794 3.4 L 2.249 3.231 L 2.271 3.224 C 2.381 3.188 2.5 3.191 2.608 3.231 L 3.063 3.4 L 3.043 2.916 C 3.038 2.792 3.077 2.671 3.154 2.574 L 3.455 2.193 L 2.988 2.063 C 2.869 2.03 2.766 1.955 2.697 1.852 L 2.429 1.447 L 2.16 1.852 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 4.035) matrix(1 0 0 1 11.876 5.244)\"/><path d=\"M 13.976 0 C 14.261 0 14.492 0.231 14.492 0.516 L 14.492 0.773 C 14.492 2.352 13.212 3.632 11.632 3.632 L 8.474 3.632 L 6.393 7.316 L 7.746 11.525 L 11.043 11.525 C 12.622 11.525 13.902 12.806 13.902 14.385 L 13.902 14.642 C 13.902 14.926 13.672 15.157 13.387 15.157 L 8.471 15.157 L 4.619 15.92 C 4.586 15.927 4.552 15.93 4.519 15.93 L 0.516 15.93 C 0.231 15.93 0 15.699 0 15.414 L 0 8.062 C 0 7.939 0.044 7.82 0.124 7.727 L 6.581 0.18 L 6.591 0.17 C 6.688 0.062 6.827 0 6.973 0 L 13.976 0 Z M 1.031 8.253 L 1.031 14.899 L 4.468 14.899 L 8.321 14.136 L 8.345 14.132 C 8.37 14.128 8.396 14.126 8.421 14.126 L 12.853 14.126 C 12.727 13.239 11.965 12.557 11.043 12.557 L 7.37 12.557 C 7.146 12.557 6.948 12.412 6.879 12.199 L 5.343 7.417 C 5.299 7.28 5.314 7.131 5.385 7.006 L 7.724 2.863 L 7.732 2.848 C 7.826 2.695 7.993 2.601 8.173 2.601 L 11.632 2.601 C 12.554 2.601 13.317 1.918 13.442 1.031 L 7.211 1.031 L 1.031 8.253 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 4.035)\"/><path d=\"M 13.155 1.922 C 13.155 1.43 12.756 1.031 12.264 1.031 L 1.922 1.031 C 1.43 1.031 1.031 1.43 1.031 1.922 L 1.031 8.034 C 1.031 8.526 1.43 8.925 1.922 8.925 L 12.264 8.925 C 12.756 8.925 13.155 8.526 13.155 8.034 L 13.155 1.922 Z M 11.608 6.282 C 11.893 6.282 12.124 6.513 12.124 6.797 C 12.124 7.082 11.893 7.313 11.608 7.313 L 8.105 7.313 C 7.82 7.313 7.589 7.082 7.589 6.797 C 7.589 6.513 7.82 6.282 8.105 6.282 L 11.608 6.282 Z M 11.608 4.219 C 11.893 4.219 12.124 4.45 12.124 4.735 C 12.124 5.02 11.893 5.25 11.608 5.25 L 9.311 5.25 C 9.026 5.25 8.795 5.02 8.795 4.735 C 8.795 4.45 9.026 4.219 9.311 4.219 L 11.608 4.219 Z M 14.186 8.034 C 14.186 9.096 13.326 9.956 12.264 9.956 L 1.922 9.956 C 0.86 9.956 0 9.096 0 8.034 L 0 1.922 C 0 0.86 0.86 0 1.922 0 L 12.264 0 C 13.326 0 14.186 0.86 14.186 1.922 L 14.186 8.034 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 4.035) matrix(1 0 0 1 9.814 2.601)\"/>"
    },
    "IconMenu": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M6 8.99999C6 8.66862 6.26863 8.39999 6.6 8.39999H17.4C17.7314 8.39999 18 8.66862 18 8.99999C18 9.33136 17.7314 9.59999 17.4 9.59999H6.6C6.26863 9.59999 6 9.33136 6 8.99999Z\" fill=\"currentColor\"/><path d=\"M6 15C6 14.6686 6.26863 14.4 6.6 14.4H17.4C17.7314 14.4 18 14.6686 18 15C18 15.3314 17.7314 15.6 17.4 15.6H6.6C6.26863 15.6 6 15.3314 6 15Z\" fill=\"currentColor\"/>"
    },
    "IconMenuButton": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 0.6 C 0 0.269 0.269 0 0.6 0 L 11.4 0 C 11.731 0 12 0.269 12 0.6 L 12 0.6 C 12 0.931 11.731 1.2 11.4 1.2 L 0.6 1.2 C 0.269 1.2 0 0.931 0 0.6 L 0 0.6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 8.400)\"/><path d=\"M 0 0.6 C 0 0.269 0.269 0 0.6 0 L 11.4 0 C 11.731 0 12 0.269 12 0.6 L 12 0.6 C 12 0.931 11.731 1.2 11.4 1.2 L 0.6 1.2 C 0.269 1.2 0 0.931 0 0.6 L 0 0.6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 14.400)\"/>"
    },
    "IconMinus": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14 2 L 0 2 L 0 0 L 14 0 L 14 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 10.998)\"/>"
    },
    "IconName": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8 4.75 C 8 2.955 6.545 1.5 4.75 1.5 C 2.955 1.5 1.5 2.955 1.5 4.75 C 1.5 6.545 2.955 8 4.75 8 C 6.545 8 8 6.545 8 4.75 Z M 9.5 4.75 C 9.5 7.373 7.373 9.5 4.75 9.5 C 2.127 9.5 0 7.373 0 4.75 C 0 2.127 2.127 0 4.75 0 C 7.373 0 9.5 2.127 9.5 4.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 7.250 3.250)\"/><path d=\"M 16 6.75 C 16 5.391 15.26 4.095 13.95 3.112 C 12.641 2.13 10.802 1.5 8.75 1.5 C 6.698 1.5 4.859 2.13 3.55 3.112 C 2.24 4.095 1.5 5.391 1.5 6.75 C 1.5 7.164 1.164 7.5 0.75 7.5 C 0.336 7.5 0 7.164 0 6.75 C 0 4.809 1.06 3.105 2.65 1.912 C 4.241 0.719 6.402 0 8.75 0 C 11.098 0 13.259 0.719 14.85 1.912 C 16.44 3.105 17.5 4.809 17.5 6.75 C 17.5 7.164 17.164 7.5 16.75 7.5 C 16.336 7.5 16 7.164 16 6.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.250 13.250)\"/>"
    },
    "IconSpotlight": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6.375 12.75 C 9.89 12.75 12.75 9.89 12.75 6.375 C 12.75 2.86 9.89 0 6.375 0 C 2.86 0 0 2.86 0 6.375 C 0 9.89 2.86 12.75 6.375 12.75 Z M 6 0.763 L 6 1.5 C 6 1.599 6.04 1.695 6.11 1.765 C 6.18 1.835 6.276 1.875 6.375 1.875 C 6.474 1.875 6.57 1.835 6.64 1.765 C 6.71 1.695 6.75 1.599 6.75 1.5 L 6.75 0.763 C 9.553 0.948 11.802 3.197 11.987 6 L 11.25 6 C 11.151 6 11.055 6.04 10.985 6.11 C 10.915 6.18 10.875 6.276 10.875 6.375 C 10.875 6.474 10.915 6.57 10.985 6.64 C 11.055 6.71 11.151 6.75 11.25 6.75 L 11.987 6.75 C 11.802 9.553 9.553 11.802 6.75 11.987 L 6.75 11.25 C 6.75 11.151 6.71 11.055 6.64 10.985 C 6.57 10.915 6.474 10.875 6.375 10.875 C 6.276 10.875 6.18 10.915 6.11 10.985 C 6.04 11.055 6 11.151 6 11.25 L 6 11.987 C 3.197 11.802 0.948 9.553 0.763 6.75 L 1.5 6.75 C 1.599 6.75 1.695 6.71 1.765 6.64 C 1.835 6.57 1.875 6.474 1.875 6.375 C 1.875 6.276 1.835 6.18 1.765 6.11 C 1.695 6.04 1.599 6 1.5 6 L 0.763 6 C 0.948 3.197 3.197 0.948 6 0.763 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.000 0) matrix(1 0 0 1 1.875 5.625)\"/><path d=\"M 16.969 10.125 L 16.285 10.125 C 16.215 9.826 16.129 9.532 16.026 9.243 L 16.551 8.94 C 17.043 8.656 17.213 8.024 16.929 7.531 L 16.46 6.719 C 16.175 6.225 15.545 6.057 15.051 6.342 L 14.522 6.647 C 14.408 6.513 14.289 6.383 14.167 6.257 L 13.592 3.097 C 13.51 2.645 13.141 2.308 12.694 2.257 L 12.475 0.94 C 12.431 0.677 12.296 0.438 12.093 0.266 C 11.889 0.094 11.631 -0.001 11.365 0 L 5.136 0 C 4.869 -0.001 4.611 0.093 4.408 0.266 C 4.204 0.438 4.069 0.677 4.026 0.94 L 3.806 2.257 C 3.359 2.308 2.99 2.645 2.908 3.097 L 2.334 6.257 C -0.78 9.464 -0.775 14.541 2.334 17.743 L 2.908 20.903 C 2.99 21.355 3.359 21.692 3.806 21.743 L 4.026 23.06 C 4.069 23.323 4.204 23.562 4.408 23.734 C 4.611 23.907 4.869 24.001 5.136 24 L 11.365 24 C 11.631 24.001 11.889 23.907 12.093 23.734 C 12.296 23.562 12.431 23.323 12.475 23.06 L 12.694 21.743 C 13.141 21.692 13.51 21.355 13.592 20.903 L 14.167 17.743 C 14.289 17.617 14.408 17.487 14.522 17.353 C 15.05 17.658 15.221 17.797 15.565 17.797 C 15.921 17.797 16.268 17.614 16.46 17.281 L 16.929 16.469 C 17.213 15.976 17.043 15.344 16.551 15.061 L 16.026 14.757 C 16.129 14.468 16.215 14.174 16.285 13.875 L 16.969 13.875 C 17.538 13.875 18 13.412 18 12.844 L 18 11.156 C 18 10.588 17.538 10.125 16.969 10.125 Z M 15.426 6.991 C 15.458 6.973 15.493 6.961 15.53 6.956 C 15.566 6.951 15.604 6.953 15.639 6.963 C 15.675 6.972 15.709 6.989 15.738 7.011 C 15.767 7.034 15.792 7.062 15.81 7.094 L 16.279 7.906 C 16.356 8.04 16.31 8.212 16.176 8.29 L 15.739 8.542 C 15.528 8.085 15.276 7.651 14.988 7.244 L 15.426 6.991 Z M 4.766 1.063 C 4.78 0.976 4.825 0.896 4.893 0.839 C 4.961 0.781 5.047 0.75 5.136 0.75 L 11.365 0.75 C 11.454 0.75 11.54 0.781 11.608 0.839 C 11.675 0.896 11.72 0.976 11.735 1.063 L 11.933 2.25 L 4.568 2.25 L 4.766 1.063 Z M 3.923 3 L 12.578 3 C 12.644 3 12.707 3.023 12.758 3.065 C 12.809 3.108 12.843 3.166 12.854 3.231 L 13.257 5.448 C 10.299 3.182 6.199 3.184 3.243 5.448 L 3.646 3.231 C 3.671 3.097 3.787 3 3.923 3 Z M 8.25 4.5 C 12.386 4.5 15.75 7.864 15.75 12 C 15.75 16.136 12.386 19.5 8.25 19.5 C 4.115 19.5 0.75 16.136 0.75 12 C 0.75 7.864 4.115 4.5 8.25 4.5 Z M 11.735 22.937 C 11.72 23.024 11.675 23.104 11.608 23.161 C 11.54 23.219 11.454 23.25 11.365 23.25 L 5.136 23.25 C 5.047 23.25 4.961 23.219 4.893 23.161 C 4.825 23.104 4.78 23.024 4.766 22.937 L 4.568 21.75 L 11.933 21.75 L 11.735 22.937 Z M 12.578 21 L 3.923 21 C 3.857 21 3.793 20.977 3.743 20.935 C 3.692 20.892 3.658 20.834 3.646 20.769 L 3.243 18.552 C 6.201 20.818 10.302 20.816 13.257 18.552 L 12.854 20.769 C 12.843 20.834 12.808 20.892 12.758 20.935 C 12.707 20.977 12.644 21 12.578 21 Z M 16.176 15.71 C 16.31 15.788 16.356 15.96 16.279 16.094 L 15.81 16.906 C 15.792 16.938 15.767 16.966 15.738 16.988 C 15.709 17.011 15.675 17.027 15.64 17.037 C 15.604 17.047 15.567 17.049 15.53 17.044 C 15.493 17.039 15.458 17.027 15.426 17.009 L 14.988 16.756 C 15.277 16.347 15.529 15.913 15.739 15.458 L 16.176 15.71 Z M 17.25 12.844 C 17.25 12.999 17.124 13.125 16.969 13.125 L 16.423 13.125 C 16.526 12.379 16.526 11.621 16.423 10.875 L 16.969 10.875 C 17.124 10.875 17.25 11.001 17.25 11.156 L 17.25 12.844 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.000 0)\"/><path d=\"M 1.985 3.64 C 2.055 3.71 2.151 3.75 2.25 3.75 C 2.349 3.75 2.445 3.71 2.515 3.64 L 5.515 0.64 C 5.55 0.605 5.578 0.564 5.596 0.518 C 5.615 0.473 5.625 0.424 5.625 0.375 C 5.625 0.326 5.615 0.277 5.596 0.231 C 5.578 0.186 5.55 0.145 5.515 0.11 C 5.445 0.039 5.349 0 5.25 0 C 5.151 0 5.055 0.039 4.985 0.11 L 2.25 2.845 L 0.64 1.235 C 0.57 1.164 0.474 1.125 0.375 1.125 C 0.276 1.125 0.18 1.164 0.11 1.235 C 0.075 1.27 0.047 1.311 0.029 1.356 C 0.01 1.402 0 1.451 0 1.5 C 0 1.549 0.01 1.598 0.029 1.643 C 0.047 1.689 0.075 1.73 0.11 1.765 L 1.985 3.64 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.000 0) matrix(1 0 0 1 6.000 8.625)\"/>"
    },
    "IconPassword": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9 0 C 10.552 0 12.044 0.602 13.162 1.678 C 14.281 2.755 14.938 4.224 14.996 5.775 L 15 6 L 16 6 C 16.505 6 16.991 6.19 17.361 6.533 C 17.731 6.877 17.957 7.347 17.995 7.85 L 18 8 L 18 18 C 18 18.505 17.81 18.991 17.467 19.361 C 17.123 19.731 16.653 19.957 16.15 19.995 L 16 20 L 2 20 C 1.495 20 1.009 19.81 0.639 19.467 C 0.269 19.123 0.043 18.653 0.005 18.15 L 0 18 L 0 8 C 0 7.495 0.19 7.009 0.533 6.639 C 0.877 6.269 1.347 6.043 1.85 6.005 L 2 6 L 3 6 C 3 4.409 3.632 2.883 4.757 1.757 C 5.883 0.632 7.409 0 9 0 Z M 16 8 L 2 8 L 2 18 L 16 18 L 16 8 Z M 9 10 C 9.427 10 9.842 10.137 10.185 10.39 C 10.529 10.643 10.783 10.999 10.909 11.406 C 11.036 11.814 11.029 12.251 10.889 12.654 C 10.75 13.057 10.485 13.405 10.134 13.647 L 10 13.732 L 10 15 C 10 15.255 9.902 15.5 9.727 15.685 C 9.552 15.871 9.313 15.982 9.059 15.997 C 8.804 16.012 8.554 15.929 8.358 15.766 C 8.163 15.602 8.037 15.37 8.007 15.117 L 8 15 L 8 13.732 C 7.619 13.512 7.321 13.172 7.152 12.765 C 6.984 12.359 6.954 11.908 7.068 11.482 C 7.182 11.057 7.433 10.681 7.783 10.413 C 8.132 10.145 8.56 10 9 10 Z M 9 2 C 7.939 2 6.922 2.421 6.172 3.172 C 5.421 3.922 5 4.939 5 6 L 13 6 C 13 4.939 12.579 3.922 11.828 3.172 C 11.078 2.421 10.061 2 9 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 2)\"/>"
    },
    "IconPhone": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 2.928 0.9 C 4.364 -0.473 6.727 -0.229 7.929 1.317 L 9.417 3.229 C 10.396 4.486 10.309 6.243 9.147 7.355 L 8.867 7.625 C 8.835 7.738 8.832 7.857 8.857 7.972 C 8.932 8.435 9.334 9.416 11.018 11.028 C 12.702 12.64 13.728 13.026 14.216 13.098 C 14.339 13.122 14.466 13.119 14.588 13.088 L 15.069 12.627 C 16.102 11.64 17.687 11.455 18.966 12.123 L 21.218 13.304 C 23.149 14.312 23.636 16.836 22.056 18.349 L 20.38 19.952 C 19.851 20.457 19.141 20.878 18.276 20.957 C 16.141 21.149 11.168 20.903 5.939 15.901 C 1.06 11.231 0.124 7.158 0.005 5.151 C -0.054 4.137 0.443 3.279 1.078 2.672 L 2.928 0.9 Z M 6.514 2.338 C 5.916 1.569 4.802 1.508 4.175 2.108 L 2.323 3.879 C 1.934 4.251 1.748 4.662 1.771 5.055 C 1.866 6.65 2.621 10.324 7.187 14.694 C 11.978 19.278 16.402 19.415 18.112 19.261 C 18.461 19.23 18.808 19.055 19.132 18.746 L 20.807 17.142 C 21.488 16.49 21.339 15.303 20.374 14.799 L 18.121 13.619 C 17.499 13.295 16.77 13.401 16.317 13.835 L 15.78 14.349 L 15.155 13.745 C 15.78 14.349 15.779 14.35 15.778 14.35 L 15.777 14.353 L 15.773 14.356 L 15.765 14.363 L 15.747 14.379 C 15.697 14.423 15.644 14.464 15.587 14.499 C 15.492 14.559 15.367 14.626 15.211 14.682 C 14.892 14.797 14.47 14.858 13.949 14.781 C 12.926 14.63 11.571 13.959 9.77 12.236 C 7.97 10.513 7.267 9.216 7.109 8.233 C 7.028 7.732 7.093 7.325 7.213 7.019 C 7.279 6.846 7.374 6.685 7.494 6.542 L 7.532 6.502 L 7.548 6.485 L 7.555 6.478 L 7.559 6.475 L 7.561 6.473 L 7.901 6.148 C 8.406 5.663 8.476 4.861 8.001 4.249 L 6.514 2.338 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 0.251 1.750)\"/>"
    },
    "IconPhonebook": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 1.972 11.011 C 2.49 10.996 3.01 10.996 3.528 11.011 C 4.521 11.041 5.455 11.719 5.494 12.872 L 5.5 13.25 L 5.494 13.628 C 5.455 14.781 4.52 15.459 3.528 15.488 L 3.527 15.488 C 3.009 15.503 2.49 15.503 1.972 15.488 C 0.979 15.459 0.044 14.781 0.005 13.628 L 0.006 13.627 C -0.002 13.375 -0.002 13.123 0.006 12.872 C 0.045 11.718 0.98 11.041 1.972 11.011 Z M 2.016 12.51 C 1.828 12.516 1.699 12.577 1.625 12.642 C 1.576 12.686 1.535 12.745 1.516 12.829 L 1.505 12.921 C 1.502 13.031 1.499 13.14 1.499 13.25 L 1.505 13.578 L 1.516 13.67 C 1.535 13.754 1.576 13.812 1.625 13.856 C 1.699 13.921 1.828 13.983 2.016 13.989 C 2.505 14.003 2.994 14.003 3.483 13.989 C 3.671 13.983 3.801 13.922 3.874 13.857 C 3.941 13.798 3.99 13.713 3.995 13.578 L 4 13.25 L 3.995 12.921 C 3.99 12.786 3.941 12.702 3.874 12.643 C 3.801 12.578 3.671 12.516 3.483 12.51 C 2.994 12.496 2.505 12.496 2.016 12.51 Z M 1.972 5.511 C 2.49 5.496 3.01 5.496 3.528 5.511 C 4.521 5.541 5.455 6.219 5.494 7.372 L 5.5 7.75 L 5.494 8.128 C 5.455 9.281 4.52 9.959 3.528 9.988 L 3.527 9.988 C 3.009 10.003 2.49 10.003 1.972 9.988 C 0.979 9.959 0.044 9.281 0.005 8.128 L 0.006 8.127 C -0.002 7.875 -0.002 7.623 0.006 7.372 C 0.045 6.218 0.98 5.541 1.972 5.511 Z M 2.016 7.01 C 1.828 7.016 1.699 7.077 1.625 7.142 C 1.576 7.186 1.535 7.245 1.516 7.329 L 1.505 7.421 C 1.502 7.531 1.499 7.64 1.499 7.75 L 1.505 8.078 L 1.516 8.17 C 1.535 8.254 1.576 8.312 1.625 8.356 C 1.699 8.421 1.828 8.483 2.016 8.489 C 2.505 8.503 2.994 8.503 3.483 8.489 C 3.671 8.483 3.801 8.422 3.874 8.357 C 3.941 8.298 3.99 8.213 3.995 8.078 L 4 7.75 L 3.995 7.421 C 3.99 7.286 3.941 7.202 3.874 7.143 C 3.801 7.078 3.671 7.016 3.483 7.01 C 2.994 6.996 2.505 6.996 2.016 7.01 Z M 3.527 0.011 L 3.528 0.011 C 4.521 0.041 5.455 0.719 5.494 1.872 L 5.5 2.25 L 5.494 2.628 C 5.455 3.781 4.52 4.459 3.528 4.488 L 3.527 4.488 C 3.009 4.503 2.49 4.503 1.972 4.488 C 0.979 4.459 0.044 3.781 0.005 2.628 L 0.006 2.627 C -0.002 2.375 -0.002 2.123 0.006 1.872 C 0.045 0.718 0.98 0.041 1.972 0.011 C 2.49 -0.004 3.009 -0.004 3.527 0.011 Z M 2.016 1.51 C 1.828 1.516 1.699 1.577 1.625 1.642 C 1.576 1.686 1.535 1.745 1.516 1.829 L 1.505 1.921 C 1.502 2.031 1.499 2.14 1.499 2.25 L 1.505 2.578 L 1.516 2.67 C 1.535 2.754 1.576 2.812 1.625 2.856 C 1.699 2.921 1.828 2.983 2.016 2.989 C 2.505 3.003 2.994 3.003 3.483 2.989 C 3.671 2.983 3.801 2.922 3.874 2.857 C 3.941 2.798 3.99 2.713 3.995 2.578 L 4 2.25 L 3.995 1.921 C 3.99 1.786 3.941 1.702 3.874 1.643 C 3.801 1.578 3.671 1.516 3.483 1.51 C 2.994 1.496 2.505 1.496 2.016 1.51 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.750 0.750) matrix(1 0 0 1 0 3.500)\"/><path d=\"M 18.993 11.25 C 18.993 8.501 18.923 6.375 18.839 4.812 L 18.751 3.433 C 18.684 2.517 18.006 1.827 17.104 1.75 C 15.657 1.625 13.408 1.5 10.243 1.5 C 7.078 1.5 4.83 1.625 3.383 1.749 C 2.481 1.827 1.803 2.517 1.735 3.432 L 1.735 3.434 C 1.716 3.694 1.696 3.981 1.677 4.295 L 0.929 4.251 L 0.18 4.206 C 0.199 3.886 0.219 3.59 0.239 3.32 C 0.361 1.683 1.608 0.396 3.255 0.255 L 4.525 0.161 C 5.949 0.072 7.839 0 10.243 0 C 13.448 0 15.738 0.126 17.231 0.255 C 18.88 0.396 20.126 1.684 20.247 3.322 C 20.368 4.956 20.493 7.551 20.493 11.25 C 20.493 14.949 20.368 17.543 20.247 19.178 C 20.127 20.815 18.879 22.104 17.23 22.245 C 15.738 22.373 13.447 22.5 10.243 22.5 C 7.039 22.5 4.748 22.373 3.255 22.245 C 1.606 22.105 0.36 20.815 0.239 19.178 C 0.22 18.91 0.199 18.615 0.18 18.296 L 0.929 18.249 L 1.677 18.203 C 1.696 18.518 1.716 18.806 1.735 19.067 L 1.755 19.236 C 1.879 20.011 2.453 20.595 3.216 20.729 L 3.383 20.75 C 4.83 20.874 7.078 21 10.243 21 C 13.408 21 15.657 20.875 17.104 20.751 C 18.006 20.674 18.684 19.982 18.751 19.068 C 18.869 17.473 18.993 14.916 18.993 11.25 Z M 1.5 12.743 C 1.508 13.572 1.523 14.4 1.547 15.229 L 0.048 15.271 C 0.024 14.434 0.008 13.595 0 12.757 L 1.5 12.743 Z M 1.547 7.272 C 1.525 8.023 1.508 8.85 1.5 9.757 L 0 9.743 C 0.009 8.826 0.025 7.989 0.048 7.228 L 1.547 7.272 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.750 0.750) matrix(1 0 0 1 2.007 0)\"/><path d=\"M 5.293 0 C 6.105 0.002 6.894 0.267 7.542 0.756 C 8.191 1.245 8.663 1.93 8.888 2.71 C 9.113 3.49 9.08 4.322 8.791 5.081 C 8.65 5.455 8.449 5.8 8.201 6.106 C 9.325 6.828 10.16 7.951 10.483 9.278 L 10.52 9.475 C 10.658 10.451 10.045 11.347 9.088 11.599 C 8.303 11.806 7.084 12 5.27 12 C 3.456 12 2.236 11.806 1.451 11.599 C 0.43 11.33 -0.199 10.328 0.057 9.278 C 0.382 7.944 1.224 6.814 2.359 6.094 C 2.112 5.786 1.914 5.439 1.774 5.065 C 1.489 4.305 1.458 3.473 1.687 2.694 C 1.915 1.916 2.39 1.232 3.04 0.746 C 3.691 0.26 4.482 -0.002 5.293 0 Z M 5.29 1.5 C 4.803 1.499 4.329 1.656 3.939 1.947 C 3.549 2.239 3.263 2.65 3.126 3.117 C 2.989 3.584 3.007 4.083 3.178 4.539 C 3.349 4.995 3.663 5.384 4.074 5.646 C 4.314 5.8 4.447 6.077 4.415 6.361 C 4.384 6.645 4.194 6.886 3.925 6.983 C 2.798 7.391 1.926 8.294 1.578 9.408 L 1.514 9.634 C 1.458 9.864 1.579 10.081 1.833 10.148 L 2.095 10.212 C 2.755 10.36 3.775 10.5 5.27 10.5 C 6.979 10.5 8.066 10.317 8.705 10.148 L 8.706 10.148 C 8.961 10.081 9.081 9.865 9.025 9.634 C 8.73 8.422 7.826 7.427 6.631 6.989 C 6.363 6.891 6.173 6.649 6.143 6.365 C 6.113 6.081 6.246 5.804 6.488 5.651 C 6.899 5.391 7.216 5.004 7.389 4.549 C 7.562 4.093 7.582 3.594 7.447 3.126 C 7.312 2.658 7.029 2.246 6.64 1.953 C 6.251 1.66 5.777 1.501 5.29 1.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.750 0.750) matrix(1 0 0 1 7.465 5.500)\"/>"
    },
    "IconPlus": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14 8 L 8 8 L 8 14 L 6 14 L 6 8 L 0 8 L 0 6 L 6 6 L 6 0 L 8 0 L 8 6 L 14 6 L 14 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 4.998)\"/>"
    },
    "IconSellingBehavior": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 19.172 10.75 C 19.172 10.42 19.04 10.103 18.808 9.869 L 18.808 9.868 L 10.439 1.5 L 1.5 1.5 L 1.5 10.438 L 9.87 18.8 L 9.871 18.8 C 9.987 18.916 10.125 19.008 10.276 19.071 C 10.428 19.134 10.591 19.167 10.755 19.167 C 10.919 19.167 11.082 19.134 11.233 19.071 C 11.385 19.008 11.524 18.916 11.64 18.8 L 18.808 11.631 C 19.04 11.397 19.172 11.08 19.172 10.75 Z M 20.672 10.75 C 20.672 11.476 20.384 12.173 19.872 12.688 L 12.7 19.86 C 12.445 20.116 12.141 20.319 11.808 20.457 C 11.474 20.595 11.116 20.667 10.755 20.667 C 10.394 20.667 10.036 20.595 9.702 20.457 C 9.452 20.353 9.218 20.213 9.01 20.042 L 8.81 19.86 L 0.22 11.28 C 0.079 11.14 0 10.949 0 10.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 10.75 0 C 10.949 0 11.14 0.079 11.28 0.22 L 19.872 8.812 C 20.384 9.327 20.672 10.024 20.672 10.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.250 1.250)\"/><path d=\"M 1.26 0 C 1.95 0 2.51 0.56 2.51 1.25 C 2.51 1.94 1.95 2.5 1.26 2.5 L 1.25 2.5 C 0.56 2.5 0 1.94 0 1.25 C 0 0.56 0.56 0 1.25 0 L 1.26 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.750 5.750)\"/>"
    },
    "IconSellingReason": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 2.75 C 18 2.418 17.868 2.101 17.634 1.866 C 17.399 1.632 17.082 1.5 16.75 1.5 L 2.75 1.5 C 2.418 1.5 2.101 1.632 1.866 1.866 C 1.632 2.101 1.5 2.418 1.5 2.75 L 1.5 16.939 L 4.22 14.22 L 4.334 14.126 C 4.456 14.044 4.601 14 4.75 14 L 16.75 14 C 17.082 14 17.399 13.868 17.634 13.634 C 17.868 13.399 18 13.082 18 12.75 L 18 2.75 Z M 19.5 12.75 C 19.5 13.479 19.21 14.179 18.694 14.694 C 18.179 15.21 17.479 15.5 16.75 15.5 L 5.061 15.5 L 1.28 19.28 C 1.066 19.495 0.743 19.559 0.463 19.443 C 0.183 19.327 0 19.053 0 18.75 L 0 2.75 C 0 2.021 0.29 1.321 0.806 0.806 C 1.321 0.29 2.021 0 2.75 0 L 16.75 0 C 17.479 0 18.179 0.29 18.694 0.806 C 19.21 1.321 19.5 2.021 19.5 2.75 L 19.5 12.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 2.250)\"/><path d=\"M 1.26 0 C 1.95 0 2.51 0.56 2.51 1.25 C 2.51 1.94 1.95 2.5 1.26 2.5 L 1.25 2.5 C 0.56 2.5 0 1.94 0 1.25 C 0 0.56 0.56 0 1.25 0 L 1.26 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 7.750 8.750)\"/><path d=\"M 1.26 0 C 1.95 0 2.51 0.56 2.51 1.25 C 2.51 1.94 1.95 2.5 1.26 2.5 L 1.25 2.5 C 0.56 2.5 0 1.94 0 1.25 C 0 0.56 0.56 0 1.25 0 L 1.26 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 10.750 8.750)\"/><path d=\"M 1.26 0 C 1.95 0 2.51 0.56 2.51 1.25 C 2.51 1.94 1.95 2.5 1.26 2.5 L 1.25 2.5 C 0.56 2.5 0 1.94 0 1.25 C 0 0.56 0.56 0 1.25 0 L 1.26 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 13.750 8.750)\"/>"
    },
    "IconShape": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13.063 14.67 C 12.758 14.35 12.209 14.35 11.904 14.669 L 9.398 17.189 C 9.17 17.418 8.862 17.522 8.561 17.49 C 9.56 16.63 9.653 15.874 8.624 14.984 C 7.825 14.263 7.064 14.734 6.474 15.43 C 6.425 15.108 6.526 14.77 6.766 14.527 L 9.277 12.003 C 9.592 11.686 9.592 11.17 9.278 10.852 C 8.746 10.382 8.008 9.164 7.206 9.931 C 5.088 12.192 1.646 14.315 4.128 17.776 L 2.357 19.548 C 2.03 19.865 2.536 20.37 2.853 20.044 L 7.416 15.48 C 7.603 15.285 7.94 15.285 8.127 15.48 C 8.417 15.747 8.895 16.167 8.498 16.562 L 1.942 23.118 C 1.546 23.515 1.127 23.037 0.86 22.748 C 0.32 22.227 1.396 21.583 1.663 21.234 C 1.99 20.917 1.483 20.412 1.167 20.738 C 0.45 21.428 -0.546 22.228 0.364 23.244 C 0.686 23.582 1.075 24 1.586 23.967 C 2.327 24.204 5.657 20.214 6.195 19.857 C 9.624 22.341 11.752 18.839 13.974 16.741 C 14.731 15.955 13.523 15.196 13.063 14.67 Z M 4.882 13.264 L 7.703 10.426 C 7.768 10.378 7.802 10.378 7.867 10.426 L 8.779 11.346 C 8.824 11.391 8.824 11.464 8.78 11.509 L 6.268 14.033 C 5.752 14.554 5.622 15.338 5.915 15.99 L 4.628 17.277 C 3.715 16.084 3.801 14.353 4.882 13.264 Z M 13.477 16.246 C 11.57 17.924 9.635 21.446 6.694 19.357 L 7.992 18.059 C 8.632 18.328 9.394 18.188 9.895 17.683 L 12.401 15.164 C 12.464 15.115 12.504 15.117 12.565 15.164 L 13.477 16.084 C 13.521 16.129 13.521 16.202 13.477 16.246 Z M 23.98 1.572 C 24.012 1.063 23.597 0.67 23.257 0.35 C 22.809 -0.117 22.002 -0.117 21.554 0.35 L 17.79 4.114 C 14.326 1.632 12.206 5.076 9.945 7.193 C 9.178 7.992 10.396 8.734 10.866 9.264 C 11.184 9.579 11.7 9.578 12.017 9.263 L 14.54 6.753 C 14.783 6.512 15.122 6.411 15.444 6.46 C 14.748 7.051 14.277 7.811 14.998 8.61 C 15.888 9.64 16.645 9.545 17.504 8.548 C 17.535 8.849 17.432 9.156 17.202 9.384 L 14.683 11.89 C 13.916 12.69 15.134 13.431 15.604 13.961 C 15.921 14.276 16.437 14.276 16.754 13.961 L 19.597 11.134 C 20.533 10.207 20.907 8.842 20.575 7.571 C 20.551 7.482 20.492 7.406 20.412 7.36 C 20.333 7.314 20.238 7.301 20.148 7.325 C 20.059 7.348 19.983 7.405 19.936 7.485 C 19.888 7.564 19.874 7.659 19.897 7.748 C 20.696 10.009 17.479 12.048 16.26 13.463 C 16.238 13.484 16.209 13.496 16.179 13.496 C 16.149 13.496 16.12 13.485 16.098 13.463 L 15.178 12.551 C 15.131 12.491 15.129 12.451 15.178 12.387 L 17.697 9.882 C 18.202 9.38 18.342 8.618 18.073 7.979 C 18.359 7.499 24.386 2.169 23.98 1.572 Z M 14.046 6.255 L 11.522 8.766 C 11.501 8.787 11.472 8.799 11.441 8.799 C 11.411 8.799 11.382 8.787 11.36 8.766 L 10.439 7.853 C 10.391 7.789 10.391 7.754 10.439 7.69 L 13.278 4.868 C 14.367 3.787 16.098 3.701 17.29 4.614 L 16.004 5.901 C 15.352 5.608 14.568 5.738 14.046 6.255 Z M 23.132 1.928 L 16.576 8.484 C 16.529 8.531 16.474 8.568 16.412 8.594 C 16.351 8.619 16.286 8.632 16.22 8.632 C 15.937 8.663 15.678 8.271 15.494 8.114 C 15.299 7.927 15.299 7.59 15.494 7.403 L 22.05 0.846 C 22.237 0.651 22.574 0.651 22.761 0.846 C 23.051 1.114 23.529 1.533 23.132 1.928 Z M 4.482 8.524 L 5.507 8.911 C 5.683 8.98 5.891 8.89 5.959 8.708 C 5.992 8.621 5.989 8.524 5.951 8.439 C 5.912 8.355 5.842 8.288 5.755 8.255 L 4.731 7.868 C 4.308 7.701 4.054 8.369 4.482 8.524 Z M 6.814 6.884 C 7.127 7.214 7.639 6.715 7.316 6.394 L 6.519 5.578 C 6.454 5.512 6.366 5.475 6.273 5.474 C 6.181 5.474 6.092 5.509 6.026 5.574 C 5.959 5.639 5.921 5.727 5.92 5.819 C 5.918 5.912 5.954 6.001 6.018 6.068 L 6.814 6.884 Z M 8.742 5.528 C 8.854 5.971 9.542 5.786 9.42 5.349 L 9.136 4.273 C 9.124 4.228 9.104 4.187 9.076 4.15 C 9.048 4.113 9.013 4.082 8.974 4.059 C 8.934 4.036 8.89 4.021 8.844 4.015 C 8.799 4.009 8.752 4.011 8.708 4.023 C 8.663 4.035 8.621 4.055 8.585 4.083 C 8.548 4.111 8.517 4.146 8.494 4.186 C 8.471 4.225 8.456 4.269 8.45 4.315 C 8.443 4.361 8.446 4.407 8.458 4.452 L 8.742 5.528 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 0.012)\"/>"
    },
    "IconShare": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14.083 0 L 14.125 0.001 C 17.089 0.165 19.887 1.416 21.986 3.515 C 24.084 5.613 25.336 8.412 25.499 11.375 C 25.5 11.389 25.5 11.403 25.5 11.417 L 25.5 12.081 L 25.496 12.434 C 25.449 14.19 25.014 15.917 24.22 17.488 L 24.219 17.487 C 23.216 19.493 21.675 21.181 19.768 22.36 C 17.86 23.54 15.661 24.165 13.418 24.166 C 11.646 24.171 9.896 23.78 8.296 23.024 L 0.988 25.462 C 0.718 25.552 0.421 25.481 0.22 25.28 C 0.019 25.079 -0.051 24.782 0.038 24.513 L 2.475 17.203 C 1.719 15.603 1.329 13.853 1.333 12.081 C 1.335 9.838 1.96 7.64 3.14 5.732 C 4.319 3.825 6.006 2.283 8.012 1.28 C 9.688 0.434 11.54 -0.004 13.417 0.001 L 13.417 0 L 14.083 0 Z M 13.415 1.5 C 11.774 1.496 10.154 1.879 8.689 2.619 L 8.686 2.621 C 6.928 3.5 5.449 4.85 4.415 6.521 C 3.382 8.193 2.834 10.119 2.833 12.084 L 2.833 12.085 C 2.829 13.727 3.213 15.346 3.953 16.812 C 4.044 16.99 4.058 17.197 3.995 17.387 L 1.936 23.563 L 8.114 21.505 L 8.258 21.473 C 8.405 21.454 8.555 21.479 8.689 21.547 C 10.154 22.287 11.774 22.671 13.415 22.667 L 13.416 22.667 C 15.381 22.666 17.308 22.118 18.979 21.085 C 20.65 20.051 22.001 18.572 22.879 16.814 L 22.881 16.812 C 23.621 15.346 24.005 13.727 24 12.085 L 24 11.445 C 23.854 8.855 22.76 6.41 20.925 4.575 C 19.091 2.741 16.645 1.646 14.055 1.5 L 13.415 1.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -0.750 -0.750)\"/>"
    },
    "IconShield": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 9.167 C 18 7.559 18 6.384 17.954 5.543 C 17.931 5.123 17.898 4.812 17.854 4.585 C 17.833 4.473 17.81 4.392 17.79 4.336 C 17.77 4.28 17.757 4.261 17.759 4.263 L 17.758 4.263 C 17.755 4.259 17.74 4.242 17.704 4.213 C 17.66 4.177 17.593 4.13 17.496 4.073 C 17.3 3.959 17.019 3.828 16.633 3.671 C 16.246 3.514 15.776 3.34 15.214 3.142 L 13.242 2.461 L 12.669 2.265 C 11.055 1.712 10.408 1.5 9.75 1.5 C 9.256 1.5 8.769 1.619 7.876 1.912 L 6.831 2.265 L 6.258 2.461 C 4.745 2.979 3.642 3.356 2.867 3.671 C 2.481 3.828 2.2 3.959 2.004 4.073 C 1.907 4.13 1.84 4.177 1.796 4.213 C 1.76 4.242 1.745 4.259 1.742 4.263 L 1.741 4.263 C 1.742 4.261 1.73 4.28 1.71 4.336 C 1.69 4.392 1.667 4.473 1.646 4.585 C 1.602 4.812 1.569 5.123 1.546 5.543 C 1.5 6.384 1.5 7.559 1.5 9.167 L 1.5 10.741 C 1.5 15.917 5.37 18.463 7.949 19.59 C 8.321 19.752 8.535 19.844 8.773 19.905 C 9.001 19.964 9.28 20 9.75 20 C 10.22 20 10.499 19.964 10.727 19.905 C 10.965 19.844 11.179 19.752 11.551 19.59 L 12.049 19.361 C 14.599 18.135 18 15.592 18 10.741 L 18 9.167 Z M 19.5 10.741 C 19.5 16.842 14.892 19.768 12.151 20.965 L 12.151 20.964 C 11.802 21.117 11.475 21.262 11.099 21.358 C 10.711 21.458 10.3 21.5 9.75 21.5 C 9.2 21.5 8.789 21.458 8.401 21.358 C 8.025 21.262 7.698 21.117 7.349 20.964 C 4.608 19.767 0 16.843 0 10.741 L 0 9.167 C 0 7.578 0 6.353 0.049 5.461 C 0.073 5.014 0.11 4.625 0.173 4.301 C 0.233 3.989 0.329 3.664 0.515 3.4 L 0.516 3.4 C 0.703 3.134 0.977 2.935 1.251 2.776 C 1.536 2.611 1.891 2.449 2.303 2.281 C 3.126 1.947 4.278 1.552 5.772 1.041 L 6.345 0.846 L 7.383 0.493 C 8.328 0.182 9.026 0 9.75 0 C 10.716 0 11.635 0.325 13.155 0.846 L 13.154 0.846 L 13.728 1.041 C 15.222 1.552 16.374 1.947 17.197 2.281 C 17.609 2.449 17.964 2.611 18.249 2.776 C 18.523 2.935 18.797 3.134 18.984 3.4 L 18.985 3.4 C 19.171 3.664 19.267 3.989 19.327 4.301 C 19.39 4.625 19.427 5.015 19.451 5.462 C 19.5 6.354 19.5 7.578 19.5 9.167 L 19.5 10.741 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 1.250)\"/><path d=\"M 4 2.75 C 4 2.06 3.44 1.5 2.75 1.5 C 2.06 1.5 1.5 2.06 1.5 2.75 C 1.5 3.44 2.06 4 2.75 4 C 3.44 4 4 3.44 4 2.75 Z M 5.5 2.75 C 5.5 4.269 4.269 5.5 2.75 5.5 C 1.231 5.5 0 4.269 0 2.75 C 0 1.231 1.231 0 2.75 0 C 4.269 0 5.5 1.231 5.5 2.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 1.250) matrix(1 0 0 1 5 5) matrix(1 0 0 1 2 0)\"/><path d=\"M 8 3.75 C 8 3.216 7.71 2.67 7.125 2.231 C 6.541 1.793 5.702 1.5 4.75 1.5 C 3.798 1.5 2.959 1.793 2.375 2.231 C 1.79 2.67 1.5 3.216 1.5 3.75 C 1.5 4.164 1.164 4.5 0.75 4.5 C 0.336 4.5 0 4.164 0 3.75 C 0 2.634 0.61 1.68 1.475 1.031 C 2.34 0.382 3.502 0 4.75 0 C 5.998 0 7.16 0.382 8.025 1.031 C 8.89 1.68 9.5 2.634 9.5 3.75 C 9.5 4.164 9.164 4.5 8.75 4.5 C 8.336 4.5 8 4.164 8 3.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.250 1.250) matrix(1 0 0 1 5 5) matrix(1 0 0 1 0 6)\"/>"
    },
    "IconTravelBehavior": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20.277 0 C 21.131 0.004 21.948 0.345 22.552 0.948 C 23.155 1.552 23.496 2.369 23.5 3.223 C 23.503 4.076 23.169 4.897 22.57 5.506 L 22.566 5.511 L 18.696 9.379 L 20.865 20.17 C 20.989 20.788 20.771 21.382 20.48 21.833 C 20.183 22.294 19.752 22.7 19.28 22.977 C 18.818 23.247 18.233 23.443 17.641 23.349 C 16.99 23.245 16.474 22.812 16.204 22.118 L 13.331 14.745 L 10.115 17.961 C 10.2 19.011 10.251 19.876 10.055 20.672 C 9.826 21.603 9.29 22.366 8.375 23.28 C 8.211 23.443 7.982 23.522 7.753 23.494 C 7.524 23.466 7.32 23.334 7.201 23.136 L 4.636 18.862 L 0.364 16.299 C 0.166 16.18 0.034 15.976 0.006 15.747 C -0.023 15.518 0.056 15.288 0.219 15.125 C 1.134 14.21 1.896 13.674 2.828 13.444 C 3.624 13.249 4.489 13.297 5.539 13.383 L 8.754 10.169 L 1.382 7.296 C 0.688 7.026 0.255 6.51 0.151 5.858 C 0.057 5.266 0.252 4.681 0.523 4.219 C 0.8 3.747 1.205 3.316 1.667 3.019 C 2.118 2.728 2.711 2.511 3.329 2.635 L 3.33 2.635 L 14.12 4.803 L 17.989 0.934 L 17.994 0.93 C 18.603 0.331 19.423 -0.003 20.277 0 Z M 20.27 1.5 C 19.812 1.498 19.372 1.678 19.046 1.999 L 14.897 6.148 C 14.72 6.326 14.465 6.403 14.219 6.354 L 3.035 4.105 L 3.034 4.105 C 2.937 4.086 2.745 4.108 2.479 4.279 C 2.224 4.444 1.98 4.699 1.817 4.978 C 1.648 5.266 1.612 5.495 1.633 5.622 C 1.643 5.69 1.672 5.799 1.926 5.898 L 10.37 9.189 C 10.605 9.282 10.779 9.486 10.831 9.733 C 10.883 9.981 10.807 10.239 10.628 10.418 L 6.355 14.689 C 6.199 14.845 5.982 14.925 5.762 14.906 C 4.476 14.799 3.78 14.754 3.186 14.9 C 2.817 14.991 2.456 15.167 2.001 15.531 L 5.57 17.672 C 5.676 17.735 5.765 17.824 5.828 17.93 L 7.968 21.498 C 8.331 21.043 8.508 20.683 8.598 20.314 C 8.744 19.719 8.701 19.024 8.594 17.737 C 8.575 17.517 8.655 17.301 8.811 17.145 L 13.083 12.872 C 13.262 12.693 13.52 12.617 13.767 12.669 C 14.015 12.721 14.22 12.895 14.312 13.131 L 17.601 21.574 C 17.7 21.828 17.81 21.856 17.878 21.867 C 18.005 21.887 18.233 21.852 18.521 21.683 C 18.8 21.519 19.055 21.275 19.22 21.02 C 19.391 20.754 19.414 20.562 19.394 20.465 L 17.146 9.281 C 17.097 9.035 17.174 8.78 17.351 8.603 L 21.501 4.453 C 21.822 4.127 22.002 3.687 22 3.23 C 21.998 2.771 21.815 2.333 21.491 2.009 C 21.167 1.685 20.728 1.502 20.27 1.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.245 0.256)\"/>"
    },
    "IconTwitter": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15.75 0 L 18.817 0 L 12.117 7.677 L 20 18.126 L 13.829 18.126 L 8.991 11.79 L 3.463 18.126 L 0.393 18.126 L 7.559 9.911 L 0 0.001 L 6.329 0.001 L 10.694 5.791 L 15.75 0 Z M 14.671 16.286 L 16.371 16.286 L 5.4 1.744 L 3.577 1.744 L 14.671 16.286 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 3)\"/>"
    },
    "IconUser": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6 3.45 C 6 2.774 5.731 2.126 5.253 1.647 C 4.775 1.169 4.126 0.9 3.45 0.9 C 2.774 0.9 2.126 1.169 1.647 1.647 C 1.169 2.126 0.9 2.774 0.9 3.45 C 0.9 4.126 1.169 4.775 1.647 5.253 C 2.126 5.731 2.774 6 3.45 6 C 4.126 6 4.775 5.731 5.253 5.253 C 5.731 4.775 6 4.126 6 3.45 Z M 6.9 3.45 C 6.9 4.365 6.537 5.243 5.89 5.89 C 5.243 6.537 4.365 6.9 3.45 6.9 C 2.535 6.9 1.658 6.537 1.011 5.89 C 0.364 5.243 0 4.365 0 3.45 C 0 2.535 0.364 1.658 1.011 1.011 C 1.658 0.364 2.535 0 3.45 0 C 4.365 0 5.243 0.364 5.89 1.011 C 6.537 1.658 6.9 2.535 6.9 3.45 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.800 4.800) matrix(1 0 0 1 2.550 1.650) matrix(1 0 0 1 1.200 0)\"/><path d=\"M 8.4 4.65 C 8.4 4.158 8.303 3.67 8.114 3.215 C 7.926 2.76 7.65 2.347 7.302 1.999 C 6.954 1.651 6.54 1.374 6.085 1.186 C 5.63 0.997 5.143 0.9 4.65 0.9 C 4.158 0.9 3.67 0.997 3.215 1.186 C 2.76 1.374 2.347 1.651 1.999 1.999 C 1.651 2.347 1.374 2.76 1.186 3.215 C 0.997 3.67 0.9 4.158 0.9 4.65 C 0.9 4.899 0.699 5.101 0.45 5.101 C 0.202 5.101 0 4.899 0 4.65 C 0 4.04 0.121 3.435 0.354 2.871 C 0.588 2.307 0.931 1.794 1.362 1.362 C 1.794 0.931 2.307 0.588 2.871 0.354 C 3.435 0.121 4.04 0 4.65 0 C 5.261 0 5.866 0.121 6.43 0.354 C 6.994 0.588 7.507 0.931 7.938 1.362 C 8.37 1.794 8.713 2.307 8.946 2.871 C 9.18 3.435 9.3 4.04 9.3 4.65 C 9.3 4.899 9.099 5.1 8.851 5.101 C 8.602 5.101 8.4 4.899 8.4 4.65 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.800 4.800) matrix(1 0 0 1 2.550 1.650) matrix(1 0 0 1 0 6)\"/>"
    },
    "IconUsername": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 13 C 10.81 13 11.5 12.7 12.11 12.11 C 12.7 11.5 13 10.81 13 10 C 13 9.19 12.7 8.5 12.11 7.89 C 11.5 7.3 10.81 7 10 7 C 9.19 7 8.5 7.3 7.89 7.89 C 7.3 8.5 7 9.19 7 10 C 7 10.81 7.3 11.5 7.89 12.11 C 8.5 12.7 9.19 13 10 13 Z M 10 0 C 12.75 0 15.1 1 17.05 2.95 C 19 4.9 20 7.25 20 10 L 20 11.45 C 20 12.45 19.65 13.3 19 14 C 18.3 14.67 17.5 15 16.5 15 C 15.3 15 14.31 14.5 13.56 13.5 C 12.56 14.5 11.38 15 10 15 C 8.63 15 7.45 14.5 6.46 13.54 C 5.5 12.55 5 11.38 5 10 C 5 8.63 5.5 7.45 6.46 6.46 C 7.45 5.5 8.63 5 10 5 C 11.38 5 12.55 5.5 13.54 6.46 C 14.5 7.45 15 8.63 15 10 L 15 11.45 C 15 11.86 15.16 12.22 15.46 12.53 C 15.76 12.84 16.11 13 16.5 13 C 16.92 13 17.27 12.84 17.57 12.53 C 17.87 12.22 18 11.86 18 11.45 L 18 10 C 18 7.81 17.23 5.93 15.65 4.35 C 14.07 2.77 12.19 2 10 2 C 7.81 2 5.93 2.77 4.35 4.35 C 2.77 5.93 2 7.81 2 10 C 2 12.19 2.77 14.07 4.35 15.65 C 5.93 17.23 7.81 18 10 18 L 15 18 L 15 20 L 10 20 C 7.25 20 4.9 19 2.95 17.05 C 1 15.1 0 12.75 0 10 C 0 7.25 1 4.9 2.95 2.95 C 4.9 1 7.25 0 10 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconVote": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6.126 0.126 C 6.293 -0.042 6.564 -0.042 6.731 0.126 C 6.898 0.293 6.898 0.564 6.731 0.731 L 2.731 4.731 C 2.564 4.898 2.293 4.898 2.126 4.731 L 0.126 2.731 C -0.042 2.564 -0.042 2.293 0.126 2.126 C 0.293 1.958 0.564 1.958 0.731 2.126 L 2.428 3.823 L 6.126 0.126 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.571 3.571) matrix(1 0 0 1 7.000 6.000)\"/><path d=\"M 18 2.429 C 18 2.012 17.835 1.612 17.54 1.317 C 17.245 1.023 16.845 0.857 16.429 0.857 L 4.429 0.857 C 4.012 0.857 3.612 1.023 3.317 1.317 C 3.023 1.612 2.857 2.012 2.857 2.429 L 2.857 16 L 18 16 L 18 2.429 Z M 18.857 16 L 20.429 16 C 20.665 16 20.857 16.192 20.857 16.429 C 20.857 16.665 20.665 16.857 20.429 16.857 L 0.429 16.857 C 0.192 16.857 0 16.665 0 16.429 C 0 16.192 0.192 16 0.429 16 L 2 16 L 2 2.429 C 2 1.785 2.256 1.167 2.712 0.712 C 3.167 0.256 3.785 0 4.429 0 L 16.429 0 C 17.073 0 17.69 0.256 18.146 0.712 C 18.601 1.167 18.857 1.785 18.857 2.429 L 18.857 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.571 3.571)\"/>"
    },
    "IconWatch": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14.625 10.313 C 14.625 9.152 14.348 8.008 13.818 6.976 C 13.287 5.944 12.519 5.053 11.575 4.377 L 10.978 1.078 C 10.923 0.776 10.764 0.502 10.528 0.305 C 10.292 0.108 9.994 0 9.686 0 L 4.939 0 C 4.631 0 4.334 0.108 4.097 0.305 C 3.861 0.502 3.702 0.776 3.647 1.078 L 3.05 4.377 C 2.106 5.053 1.337 5.944 0.807 6.976 C 0.277 8.008 0 9.152 0 10.313 C 0 11.473 0.277 12.617 0.807 13.649 C 1.337 14.681 2.106 15.572 3.05 16.248 L 3.647 19.547 C 3.702 19.849 3.861 20.123 4.097 20.32 C 4.334 20.517 4.631 20.625 4.939 20.625 L 9.686 20.625 C 9.994 20.625 10.292 20.517 10.528 20.32 C 10.764 20.123 10.923 19.849 10.978 19.547 L 11.575 16.248 C 12.519 15.572 13.287 14.681 13.818 13.649 C 14.348 12.617 14.625 11.473 14.625 10.313 Z M 4.754 1.279 C 4.762 1.235 4.785 1.196 4.82 1.167 C 4.854 1.139 4.897 1.124 4.942 1.125 L 9.689 1.125 C 9.734 1.124 9.777 1.139 9.811 1.167 C 9.845 1.196 9.869 1.235 9.877 1.279 L 10.304 3.64 C 9.365 3.218 8.348 3 7.318 3 C 6.289 3 5.271 3.218 4.332 3.64 L 4.754 1.279 Z M 9.871 19.346 C 9.863 19.39 9.84 19.429 9.806 19.458 C 9.771 19.486 9.728 19.501 9.684 19.5 L 4.939 19.5 C 4.894 19.501 4.851 19.486 4.817 19.458 C 4.783 19.429 4.759 19.39 4.751 19.346 L 4.324 16.985 C 5.263 17.407 6.28 17.625 7.31 17.625 C 8.339 17.625 9.357 17.407 10.296 16.985 L 9.871 19.346 Z M 7.313 16.5 C 6.089 16.5 4.893 16.137 3.875 15.457 C 2.858 14.777 2.064 13.811 1.596 12.68 C 1.128 11.55 1.005 10.306 1.244 9.105 C 1.483 7.905 2.072 6.803 2.937 5.937 C 3.803 5.072 4.905 4.483 6.106 4.244 C 7.306 4.005 8.55 4.128 9.68 4.596 C 10.811 5.064 11.777 5.857 12.457 6.875 C 13.137 7.892 13.5 9.089 13.5 10.313 C 13.498 11.953 12.846 13.526 11.686 14.686 C 10.526 15.845 8.953 16.498 7.313 16.5 Z M 11.625 10.313 C 11.625 10.462 11.566 10.605 11.46 10.71 C 11.355 10.816 11.212 10.875 11.063 10.875 L 7.313 10.875 C 7.163 10.875 7.02 10.816 6.915 10.71 C 6.809 10.605 6.75 10.462 6.75 10.313 L 6.75 6.563 C 6.75 6.413 6.809 6.27 6.915 6.165 C 7.02 6.059 7.163 6 7.313 6 C 7.462 6 7.605 6.059 7.71 6.165 C 7.816 6.27 7.875 6.413 7.875 6.563 L 7.875 9.75 L 11.063 9.75 C 11.212 9.75 11.355 9.809 11.46 9.915 C 11.566 10.02 11.625 10.163 11.625 10.313 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.687 1.688)\"/>"
    },
    "IconWhatsApp": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 0 C 15.523 0 20 4.477 20 10 C 20 15.523 15.523 20 10 20 C 8.233 20.003 6.497 19.535 4.97 18.645 L 0.004 20 L 1.356 15.032 C 0.465 13.505 -0.003 11.768 0 10 C 0 4.477 4.477 0 10 0 Z M 6.592 5.3 L 6.392 5.308 C 6.263 5.317 6.136 5.351 6.02 5.408 C 5.912 5.47 5.813 5.546 5.726 5.636 C 5.606 5.749 5.538 5.847 5.465 5.942 C 5.095 6.423 4.896 7.013 4.899 7.62 C 4.901 8.11 5.029 8.587 5.229 9.033 C 5.638 9.935 6.311 10.89 7.199 11.775 C 7.413 11.988 7.623 12.202 7.849 12.401 C 8.952 13.372 10.267 14.073 11.689 14.447 L 12.257 14.534 C 12.442 14.544 12.627 14.53 12.813 14.521 C 13.104 14.506 13.389 14.427 13.646 14.29 C 13.777 14.222 13.905 14.149 14.029 14.07 C 14.029 14.07 14.071 14.041 14.154 13.98 C 14.289 13.88 14.372 13.809 14.484 13.692 C 14.568 13.605 14.638 13.505 14.694 13.39 C 14.772 13.227 14.85 12.916 14.882 12.657 C 14.906 12.459 14.899 12.351 14.896 12.284 C 14.892 12.177 14.803 12.066 14.706 12.019 L 14.124 11.758 C 14.124 11.758 13.254 11.379 12.722 11.137 C 12.666 11.113 12.607 11.099 12.546 11.096 C 12.478 11.089 12.408 11.096 12.343 11.118 C 12.278 11.14 12.218 11.176 12.168 11.223 C 12.163 11.221 12.096 11.278 11.373 12.154 C 11.332 12.21 11.274 12.252 11.209 12.275 C 11.143 12.298 11.072 12.301 11.005 12.284 C 10.94 12.267 10.876 12.245 10.814 12.218 C 10.69 12.166 10.647 12.146 10.562 12.11 C 9.988 11.86 9.456 11.521 8.987 11.107 C 8.861 10.997 8.744 10.877 8.624 10.761 C 8.231 10.384 7.888 9.958 7.604 9.493 L 7.545 9.398 C 7.503 9.334 7.469 9.265 7.443 9.193 C 7.405 9.046 7.504 8.928 7.504 8.928 C 7.504 8.928 7.747 8.662 7.86 8.518 C 7.97 8.378 8.063 8.242 8.123 8.145 C 8.241 7.955 8.278 7.76 8.216 7.609 C 7.936 6.925 7.647 6.245 7.348 5.568 C 7.289 5.434 7.114 5.338 6.955 5.319 C 6.901 5.312 6.847 5.307 6.793 5.303 C 6.659 5.295 6.524 5.297 6.39 5.307 L 6.592 5.3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.001 2)\"/>"
    },
    "IconYouTube": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8 10 L 13.19 7 L 8 4 L 8 10 Z M 19.56 2.17 C 19.69 2.64 19.78 3.27 19.84 4.07 C 19.91 4.87 19.94 5.56 19.94 6.16 L 20 7 C 20 9.19 19.84 10.8 19.56 11.83 C 19.31 12.73 18.73 13.31 17.83 13.56 C 17.36 13.69 16.5 13.78 15.18 13.84 C 13.88 13.91 12.69 13.94 11.59 13.94 L 10 14 C 5.81 14 3.2 13.84 2.17 13.56 C 1.27 13.31 0.69 12.73 0.44 11.83 C 0.31 11.36 0.22 10.73 0.16 9.93 C 0.09 9.13 0.06 8.44 0.06 7.84 L 0 7 C 0 4.81 0.16 3.2 0.44 2.17 C 0.69 1.27 1.27 0.69 2.17 0.44 C 2.64 0.31 3.5 0.22 4.82 0.16 C 6.12 0.09 7.31 0.06 8.41 0.06 L 10 0 C 14.19 0 16.8 0.16 17.83 0.44 C 18.73 0.69 19.31 1.27 19.56 2.17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 5)\"/>"
    }
  };
} catch {}
Object.assign(__ds_scope, { __ds_default_components_icons_icon_data_12stud1 });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/icon-data.js", error: String((e && e.message) || e) }); }

__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Icon({
  name,
  size,
  ...rest
}) {
  const d = __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1[name];
  if (!d) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: d.viewBox,
    fill: "none"
    // body strings are emitter-controlled <path> markup — geometry,
    // numeric fills and transforms only; no .fig-authored text reaches them.
    ,
    dangerouslySetInnerHTML: {
      __html: d.body
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon, __ds_default_components_icons_Icon_fio49a: Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/FAQAccordeon.jsx
try { (() => {
/**
 * WatchVote FAQ accordion item. Cream panel, Cormorant question, chevron
 * toggle. Expanded reveals Jost body copy. Values from the FAQ Accordeon set.
 */
function FAQAccordeon({
  question = "Lorem ipsum dolor sit amet?",
  children = "",
  defaultOpen = false,
  style = {}
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--bg-secondary)",
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: open ? 24 : 0,
      width: "100%",
      boxSizing: "border-box",
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(o => !o),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      width: "100%",
      background: "transparent",
      border: "none",
      padding: 0,
      cursor: "pointer",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 24,
      lineHeight: 1,
      color: "var(--brand-primary)"
    }
  }, question), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: open ? "IconChevronUp" : "IconChevronDown",
    size: 32,
    style: {
      color: "var(--brand-primary)",
      flexShrink: 0
    }
  })), open && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-sans)",
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1.5,
      color: "var(--text-secondary)"
    }
  }, children));
}
Object.assign(__ds_scope, { FAQAccordeon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FAQAccordeon.jsx", error: String((e && e.message) || e) }); }

// components/forms/FormInput.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote form field. Label + boxed input with an optional leading icon
 * and trailing chevron (for selects). h64, radius 8, Jost. Focus ring is a
 * 2px bronze inset; error state tints the field red.
 */
function FormInput({
  label = "Field Label",
  icon = "IconName",
  placeholder = "Placeholder text",
  value,
  onChange,
  error = false,
  select = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  let ring = "inset 0 0 0 1px var(--border-default)";
  if (error) ring = "inset 0 0 0 1px var(--feedback-error-default)";else if (focused) ring = "inset 0 0 0 2px var(--brand-accent)";
  const accent = error ? "var(--feedback-error-default)" : "var(--brand-primary)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      width: "100%",
      ...style
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 13,
      lineHeight: 1,
      color: error ? "var(--feedback-error-default)" : "var(--text-primary)"
    }
  }, error ? `${label} (required)` : label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "20px 16px",
      borderRadius: 8,
      background: error ? "rgb(255,240,240)" : "var(--neutral-white)",
      boxShadow: ring,
      opacity: disabled ? 0.5 : 1,
      transition: "box-shadow 140ms ease"
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 24,
    style: {
      color: accent,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("input", _extends({
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    readOnly: select,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-sans)",
      fontWeight: 400,
      fontSize: 15,
      lineHeight: 1,
      color: error ? "var(--feedback-error-text)" : "var(--text-primary)",
      cursor: select ? "pointer" : "text"
    }
  }, rest)), select && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronDown",
    size: 24,
    style: {
      color: accent,
      flexShrink: 0
    }
  })));
}
Object.assign(__ds_scope, { FormInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FormInput.jsx", error: String((e && e.message) || e) }); }

// components/forms/InputIcon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote input field-icon — the leading glyph placed inside a form field.
 * A `field` prop maps each collector-profile field to its icon (the 22 "Input
 * Icon" variants). Renders at 24px in navy by default; recolour via `color`.
 */
const FIELD_ICONS = {
  "name": "IconName",
  "username": "IconUsername",
  "email": "IconEmail",
  "password": "IconPassword",
  "phone": "IconPhone",
  "country": "IconCountry",
  "gender": "IconGender",
  "age-range": "IconAgeRange",
  "favorite-watches": "IconFavoriteWatches",
  "favorite-brands": "IconFavoriteBrands",
  "brand-preference": "IconBrandPreference",
  "collecting-focus": "IconCollectingFocus",
  "collection-size": "IconCollectionSize",
  "collection-value": "IconCollectionValue",
  "annual-budget": "IconAnnualBudget",
  "buying-frequency": "IconBuyingFrequency",
  "selling-behavior": "IconSellingBehavior",
  "selling-reason": "IconSellingReason",
  "decision-driver": "IconDecisionDriver",
  "decision-style": "IconDecisionStyle",
  "discovery-channels": "IconDiscoveryChannels",
  "travel-behavior": "IconTravelBehavior"
};
function InputIcon({
  field = "name",
  size = 24,
  color = "var(--brand-primary)",
  style = {},
  ...rest
}) {
  const name = FIELD_ICONS[field] || "IconName";
  return /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
    name: name,
    size: size,
    style: {
      color,
      flexShrink: 0,
      ...style
    }
  }, rest));
}
InputIcon.fields = Object.keys(FIELD_ICONS);
Object.assign(__ds_scope, { InputIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/InputIcon.jsx", error: String((e && e.message) || e) }); }

// components/forms/InputIconField.jsx
try { (() => {
/**
 * WatchVote field-input icon — the kit's second Input Icon set (the same 22
 * profile-field glyphs, used inside labelled fields). Wraps InputIcon.
 */
function InputIconField(props) {
  return /*#__PURE__*/React.createElement(__ds_scope.InputIcon, props);
}
Object.assign(__ds_scope, { InputIconField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/InputIconField.jsx", error: String((e && e.message) || e) }); }

// components/navigation/FooterLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote footer link. Jost 16px navy, underline on hover.
 */
function FooterLink({
  children = "FOOTER LINK",
  href = "#",
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1,
      color: "var(--brand-primary)",
      textDecoration: hover ? "underline" : "none",
      cursor: "pointer",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { FooterLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/FooterLink.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
const H = ({
  children
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: "var(--font-sans)",
    fontWeight: 500,
    fontSize: 21,
    lineHeight: 1,
    color: "var(--brand-accent)"
  }
}, children);

/**
 * WatchVote site footer. White surface with the logo, an INFORMATION link
 * column plus FOLLOW US socials, a JOIN THE COMMUNITY newsletter sign-up, and
 * a bordered copyright bar. Layout & copy from the Footer set.
 */
function Footer({
  logoBasePath = "../../assets/logos",
  style = {}
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--neutral-white)",
      padding: "80px 24px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 80,
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    orientation: "horizontal",
    color: "color",
    slogan: true,
    basePath: logoBasePath,
    style: {
      height: 146
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 64,
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "flex-start",
      width: "100%",
      maxWidth: 1440
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 40,
      flex: 1,
      minWidth: 260
    }
  }, /*#__PURE__*/React.createElement(H, null, "INFORMATION"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FooterLink, null, "ABOUT US"), /*#__PURE__*/React.createElement(__ds_scope.FooterLink, null, "FAQ"), /*#__PURE__*/React.createElement(__ds_scope.FooterLink, null, "REGISTER"), /*#__PURE__*/React.createElement(__ds_scope.FooterLink, null, "CONTACT US"), /*#__PURE__*/React.createElement(__ds_scope.FooterLink, null, "ADVERTISE")), /*#__PURE__*/React.createElement(H, null, "FOLLOW US"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "YouTube"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconYouTube",
    size: 24,
    style: {
      color: "var(--brand-primary)"
    }
  })), /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "Twitter"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconTwitter",
    size: 24,
    style: {
      color: "var(--brand-primary)"
    }
  })), /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "Instagram"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconInstagram",
    size: 24,
    style: {
      color: "var(--brand-primary)"
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 40,
      flex: 1,
      minWidth: 300,
      maxWidth: 470
    }
  }, /*#__PURE__*/React.createElement(H, null, "JOIN THE COMMUNITY"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-sans)",
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1.35,
      color: "var(--brand-primary)"
    }
  }, "Subscribe to receive the latest watch news straight to your inbox"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "Email",
    style: {
      flex: 1,
      minWidth: 0,
      height: 64,
      padding: "0 16px",
      borderRadius: 10,
      border: "none",
      boxShadow: "inset 0 0 0 1px var(--bg-secondary)",
      background: "rgb(253,251,249)",
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      color: "var(--brand-primary)",
      outline: "none"
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary"
  }, "SUBSCRIBE")))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 1440,
      border: "1px solid var(--bg-secondary)",
      padding: "24px 0",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1.35,
      color: "var(--brand-primary)",
      textAlign: "center"
    }
  }, "Copyright \xA9 2026, WatchVote. All Rights Reserved.")));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MenuItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote top-nav menu item. Jost 18px; optional dropdown chevron.
 * Text shifts to bronze on hover.
 */
function MenuItem({
  children = "Menu Item",
  dropdown = false,
  active = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const color = hover || active ? "var(--brand-accent)" : "var(--text-primary)";
  return /*#__PURE__*/React.createElement("a", _extends({
    href: "#",
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: 10,
      textDecoration: "none",
      fontFamily: "var(--font-sans)",
      fontWeight: 400,
      fontSize: 18,
      lineHeight: 1,
      color,
      transition: "color 140ms ease",
      whiteSpace: "nowrap",
      cursor: "pointer",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", null, children), dropdown && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronDown",
    size: 18,
    style: {
      color
    }
  }));
}
Object.assign(__ds_scope, { MenuItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MenuItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MenuItemMobile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote mobile menu item — the kit's Device=Mobile Menu Item set.
 * Full-width row for the mobile nav drawer. Wraps MenuItem.
 */
function MenuItemMobile({
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.MenuItem, _extends({
    style: {
      padding: "12px 4px",
      width: "100%",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { MenuItemMobile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MenuItemMobile.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote nav icon button — hamburger menu / close toggle for mobile nav.
 * 40x40, radius 8, cream hover.
 */
function NavButton({
  icon = "menu",
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    "aria-label": icon === "menu" ? "Open menu" : "Close menu",
    style: {
      width: 40,
      height: 40,
      flexShrink: 0,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 8,
      border: "none",
      cursor: "pointer",
      background: hover ? "var(--bg-secondary)" : "transparent",
      transition: "background-color 140ms ease",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon === "menu" ? "IconMenu" : "IconClose",
    size: 24,
    style: {
      color: "var(--brand-primary)"
    }
  }));
}
Object.assign(__ds_scope, { NavButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavButton.jsx", error: String((e && e.message) || e) }); }

// components/navigation/UserButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote user/account button. "user" shows the user glyph; "logged" shows
 * the member's initial on a cream chip. 40x40, radius 8.
 */
function UserButton({
  type = "user",
  initial = "E",
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const logged = type === "logged";
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    "aria-label": "Account",
    style: {
      width: 40,
      height: 40,
      flexShrink: 0,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 8,
      border: "none",
      cursor: "pointer",
      background: logged || hover ? "var(--bg-secondary)" : "transparent",
      transition: "background-color 140ms ease",
      ...style
    }
  }, rest), logged ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 24,
      lineHeight: 1,
      color: "var(--text-primary)"
    }
  }, initial) : /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconUser",
    size: 24,
    style: {
      color: "var(--brand-primary)"
    }
  }));
}
Object.assign(__ds_scope, { UserButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/UserButton.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavigationDesktop.jsx
try { (() => {
const DEFAULT_ITEMS = [{
  label: "About Us"
}, {
  label: "Vote"
}, {
  label: "Past Winners"
}, {
  label: "Blog",
  dropdown: true
}, {
  label: "Collector's Choice Awards"
}];
const SLOGAN = "Elevating horology by strengthening the collector\u2019s voice";

/**
 * WatchVote desktop site navigation (pass variant="mobile" for the collapsed layout, or use NavigationMobile).
 * Navy slogan strip over a white bar with the centered logo and account button;
 * desktop shows a centered menu row, mobile collapses it behind a hamburger.
 * Values from the Navigation set.
 */
function NavigationDesktop({
  items = DEFAULT_ITEMS,
  logged = false,
  initial = "E",
  variant = "desktop",
  logoBasePath = "../../assets/logos",
  style = {}
}) {
  const [open, setOpen] = React.useState(false);
  const mobile = variant === "mobile";
  if (mobile) {
    return /*#__PURE__*/React.createElement("nav", {
      style: {
        borderRadius: "var(--radius-md)",
        background: "var(--neutral-white)",
        boxShadow: "inset 0 0 0 1px var(--border-subtle)",
        padding: 10,
        ...style
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.NavButton, {
      icon: open ? "close" : "menu",
      onClick: () => setOpen(o => !o)
    }), /*#__PURE__*/React.createElement(__ds_scope.Logo, {
      orientation: "horizontal",
      color: "color",
      basePath: logoBasePath,
      style: {
        height: 44
      }
    }), /*#__PURE__*/React.createElement(__ds_scope.UserButton, {
      type: logged ? "logged" : "user",
      initial: initial
    })), open && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: "24px 0"
      }
    }, items.map((it, i) => /*#__PURE__*/React.createElement("a", {
      key: i,
      href: "#",
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 52,
        padding: "0 4px",
        textDecoration: "none",
        borderBottom: "1px solid var(--border-subtle)",
        fontFamily: "var(--font-sans)",
        fontWeight: 400,
        fontSize: 18,
        color: it.active ? "var(--brand-accent)" : "var(--text-primary)"
      }
    }, /*#__PURE__*/React.createElement("span", null, it.label), it.dropdown && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "IconChevronDown",
      size: 18,
      style: {
        color: "var(--brand-primary)"
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
        padding: "20px 10px",
        borderRadius: "var(--radius-md)",
        boxShadow: "inset 0 0 0 1px var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: 16,
        color: "var(--text-primary)"
      }
    }, "Socials"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 20,
        alignItems: "center",
        color: "var(--brand-primary)"
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#",
      "aria-label": "YouTube"
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "IconYouTube",
      size: 24,
      style: {
        color: "var(--brand-primary)"
      }
    })), /*#__PURE__*/React.createElement("a", {
      href: "#",
      "aria-label": "Twitter"
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "IconTwitter",
      size: 24,
      style: {
        color: "var(--brand-primary)"
      }
    })), /*#__PURE__*/React.createElement("a", {
      href: "#",
      "aria-label": "Instagram"
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "IconInstagram",
      size: 24,
      style: {
        color: "var(--brand-primary)"
      }
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: 10,
        fontFamily: "var(--font-sans)",
        fontSize: 16,
        color: "var(--text-secondary)"
      }
    }, /*#__PURE__*/React.createElement("span", null, "Terms and Conditions"), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 4,
        height: 4,
        borderRadius: "50%",
        background: "var(--text-secondary)"
      }
    }), /*#__PURE__*/React.createElement("span", null, "Privacy Policy"))));
  }

  // desktop
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
      boxShadow: "inset 0 0 0 1px var(--border-subtle)",
      background: "var(--neutral-white)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--brand-primary)",
      color: "var(--text-on-dark)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: 48,
      padding: "0 16px",
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 16,
      lineHeight: 1,
      textAlign: "center"
    }
  }, SLOGAN), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      padding: "24px",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    orientation: "horizontal",
    color: "color",
    slogan: true,
    basePath: logoBasePath,
    style: {
      height: 88
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.UserButton, {
    type: logged ? "logged" : "user",
    initial: initial
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 16,
      padding: "16px 0"
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(__ds_scope.MenuItem, {
    key: i,
    dropdown: it.dropdown,
    active: it.active
  }, it.label))));
}
Object.assign(__ds_scope, { NavigationDesktop });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavigationDesktop.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavigationMobile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WatchVote mobile site navigation — the collapsed header with a hamburger
 * drawer. A thin wrapper over NavigationDesktop's mobile variant.
 */
function NavigationMobile(props) {
  return /*#__PURE__*/React.createElement(__ds_scope.NavigationDesktop, _extends({}, props, {
    variant: "mobile"
  }));
}
Object.assign(__ds_scope, { NavigationMobile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavigationMobile.jsx", error: String((e && e.message) || e) }); }

if (__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 === undefined) __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.ButtonDark = __ds_scope.ButtonDark;

__ds_ns.ButtonLight = __ds_scope.ButtonLight;

__ds_ns.VoteButton = __ds_scope.VoteButton;

__ds_ns.WatchOfTheWeekCard = __ds_scope.WatchOfTheWeekCard;

__ds_ns.WatchReviewCard = __ds_scope.WatchReviewCard;

__ds_ns.FAQAccordeon = __ds_scope.FAQAccordeon;

__ds_ns.StatusPill = __ds_scope.StatusPill;

__ds_ns.Checkbutton = __ds_scope.Checkbutton;

__ds_ns.FormInput = __ds_scope.FormInput;

__ds_ns.InputIcon = __ds_scope.InputIcon;

__ds_ns.InputIconField = __ds_scope.InputIconField;

__ds_ns.InputText = __ds_scope.InputText;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.FooterLink = __ds_scope.FooterLink;

__ds_ns.MenuItem = __ds_scope.MenuItem;

__ds_ns.MenuItemMobile = __ds_scope.MenuItemMobile;

__ds_ns.NavButton = __ds_scope.NavButton;

__ds_ns.NavigationDesktop = __ds_scope.NavigationDesktop;

__ds_ns.NavigationMobile = __ds_scope.NavigationMobile;

__ds_ns.UserButton = __ds_scope.UserButton;

})();
