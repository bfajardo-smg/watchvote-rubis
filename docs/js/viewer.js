/* The viewer: shows one screen at a time, with a floating bar to pick the screen and the device.
   The choice lives in the address (?screen=…&device=…), so a link opens the same view. */
(function () {
  "use strict";

  const SCREENS = window.WV_SCREENS;
  const phone = window.matchMedia("(max-width: 767px)");
  const params = new URLSearchParams(location.search);
  const state = {
    screen: SCREENS.some((s) => s.id === params.get("screen")) ? params.get("screen") : SCREENS[0].id,
    device: params.get("device") === "mobile" || params.get("device") === "desktop" ? params.get("device") : null,
  };

  const host = document.getElementById("app");
  const select = document.getElementById("wv-screen");
  const deviceButtons = [...document.querySelectorAll("[data-device]")];
  const bar = document.getElementById("wv-bar");
  const toggle = document.getElementById("wv-toggle");
  let current = null;
  let shownScreen = null;

  for (const s of SCREENS) {
    const option = document.createElement("option");
    option.value = s.id;
    option.textContent = s.label;
    select.appendChild(option);
  }

  const device = () => state.device || (phone.matches ? "mobile" : "desktop");

  function save() {
    const q = new URLSearchParams();
    q.set("screen", state.screen);
    if (state.device) q.set("device", state.device);
    history.replaceState(null, "", "?" + q.toString());
  }

  function fitCard() {
    const card = document.getElementById("wv-card");
    if (!card) return;
    const s = Math.min(1, (window.innerWidth - 32) / 1080, (window.innerHeight - 128) / 1920);
    card.style.transform = "scale(" + s + ")";
    card.parentElement.style.height = 1920 * s + 64 + "px";
  }

  function draw() {
    const screen = SCREENS.find((s) => s.id === state.screen);
    const d = device();
    const isCard = screen.component === "VoteCard";
    document.body.dataset.view = isCard ? "card" : d;
    document.body.classList.toggle("framed", !isCard && d === "mobile" && !phone.matches);
    select.value = screen.id;
    for (const b of deviceButtons) {
      const on = b.dataset.device === d;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.disabled = isCard;
    }
    document.title = screen.label + " · WatchVote Rubis Awards Edition";

    if (current) current.unmount();
    host.replaceChildren();
    if (isCard) {
      const stage = document.createElement("div");
      stage.id = "wv-stage";
      const card = document.createElement("div");
      card.id = "wv-card";
      stage.appendChild(card);
      host.appendChild(stage);
      current = DC.mount(card, "VoteCard", {});
      fitCard();
    } else {
      current = DC.mount(host, screen.component, Object.assign({ layout: d }, screen.props));
    }
    if (shownScreen !== screen.id) window.scrollTo(0, 0);
    shownScreen = screen.id;
    save();
  }

  select.addEventListener("change", () => {
    state.screen = select.value;
    draw();
  });
  for (const b of deviceButtons) {
    b.addEventListener("click", () => {
      state.device = b.dataset.device;
      draw();
    });
  }
  toggle.addEventListener("click", () => {
    const open = bar.dataset.open !== "true";
    bar.dataset.open = open ? "true" : "false";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Hide screen controls" : "Show screen controls");
  });
  // A screen asks to move on (every category voted): show the closing screen.
  window.addEventListener("watchvote:navigate", (e) => {
    const to = e.detail && e.detail.screen;
    if (!SCREENS.some((s) => s.id === to)) return;
    state.screen = to;
    setTimeout(draw, 0);
  });
  phone.addEventListener("change", draw);
  window.addEventListener("resize", fitCard);

  // On a phone the bar starts folded so it does not sit over the screen.
  bar.dataset.open = phone.matches ? "false" : "true";
  toggle.setAttribute("aria-expanded", bar.dataset.open);
  toggle.setAttribute("aria-label", phone.matches ? "Show screen controls" : "Hide screen controls");
  draw();
})();
