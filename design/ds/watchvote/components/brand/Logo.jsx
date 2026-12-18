import React from "react";

/**
 * WatchVote logo. Renders the correct SVG lockup from assets/logos based on
 * orientation, color and slogan. The "icon" orientation renders the brand
 * mark (check or x variant). These are the real brand SVGs — never redraw them.
 *
 * basePath must point at the assets/logos directory relative to the page that
 * renders this component (default assumes a page two levels deep, e.g. a card
 * or a ui_kit index).
 */
export function Logo({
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
  return (
    <img
      src={`${basePath}/${file}.svg`}
      alt={alt}
      style={{ display: "block", height: "auto", ...style }}
      {...rest}
    />
  );
}
