/* dc-lite: a small renderer for the WatchVote Rubis Awards screens.
   It reads the same templates the design canvas uses ({{ holes }}, <sc-if>, <sc-for>,
   <x-import>, <dc-import>) and draws them with plain DOM, mounting the WatchVote
   design system's React components where the templates ask for them. */
(function () {
  "use strict";

  class DCLogic {
    constructor(props, rerender) {
      this.props = props || {};
      this.state = undefined;
      this._rerender = rerender;
    }
    setState(next) {
      this.state = Object.assign({}, this.state, next);
      this._rerender();
    }
  }
  window.DCLogic = DCLogic;

  const registry = {};
  const styled = new Set();

  function define(name, def) {
    registry[name] = def;
  }

  const HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
  const WHOLE = /^\s*\{\{\s*([^}]*?)\s*\}\}\s*$/;

  function lookup(expr, scope) {
    if (expr === "true") return true;
    if (expr === "false") return false;
    if (expr === "null") return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    if (/^(['"]).*\1$/.test(expr)) return expr.slice(1, -1);
    let value = scope;
    for (const part of expr.split(".")) {
      if (value == null) return undefined;
      value = value[part];
    }
    return value;
  }

  // An attribute or text that is one hole keeps its value as is; mixed text becomes a string.
  function resolve(text, scope) {
    const whole = text.match(WHOLE);
    if (whole) return lookup(whole[1], scope);
    return text.replace(HOLE, (_, expr) => {
      const value = lookup(expr, scope);
      return value == null ? "" : String(value);
    });
  }

  const camel = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

  function propsFrom(el, scope, skip) {
    const props = {};
    for (const attr of el.attributes) {
      if (skip.includes(attr.name) || attr.name.startsWith("hint-")) continue;
      let key = camel(attr.name);
      if (key.startsWith("on") && key.length > 2) key = "on" + key[2].toUpperCase() + key.slice(3);
      props[key] = resolve(attr.value, scope);
    }
    return props;
  }

  function injectHelmet(name, css) {
    if (!css || styled.has(name)) return;
    styled.add(name);
    const style = document.createElement("style");
    style.dataset.dc = name;
    style.textContent = css;
    document.head.appendChild(style);
  }

  // One mounted component: its logic instance, its root element and the React roots inside it.
  class Instance {
    constructor(name, props, host) {
      const def = registry[name];
      if (!def) throw new Error("dc-lite: unknown component " + name);
      this.def = def;
      this.host = host;
      this.roots = [];
      this.children = [];
      injectHelmet(name, def.helmet);
      const Logic = def.logic;
      this.logic = new Logic(props, () => this.render());
      if (!def.parsed) {
        const t = document.createElement("template");
        t.innerHTML = def.template;
        def.parsed = t.content;
      }
    }
    setProps(props) {
      this.logic.props = props;
      this.render();
    }
    unmount() {
      for (const root of this.roots) root.unmount();
      for (const child of this.children) child.unmount();
      this.roots = [];
      this.children = [];
    }
    render() {
      // Build the new tree first and swap it in at once, then let go of the old one.
      // Taking the old tree down first collapses the page for a moment, and the
      // browser pulls the scroll position up to fit (the jump when picking a watch).
      const oldRoots = this.roots, oldChildren = this.children;
      this.roots = [];
      this.children = [];
      const x = window.scrollX, y = window.scrollY;
      const vals = this.logic.renderVals();
      const frag = document.createDocumentFragment();
      for (const node of this.def.parsed.childNodes) this.draw(node, vals, frag);
      this.host.replaceChildren(frag);
      for (const root of oldRoots) root.unmount();
      for (const child of oldChildren) child.unmount();
      if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
    }
    draw(node, scope, parent) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue;
        if (!text.includes("{{")) return parent.appendChild(document.createTextNode(text));
        const value = resolve(text, scope);
        parent.appendChild(document.createTextNode(value == null ? "" : String(value)));
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const tag = node.localName;

      if (tag === "helmet") return;
      if (tag === "sc-if") {
        if (resolve(node.getAttribute("value") || "", scope)) {
          for (const child of node.childNodes) this.draw(child, scope, parent);
        }
        return;
      }
      if (tag === "sc-for") {
        const list = resolve(node.getAttribute("list") || "", scope) || [];
        const as = node.getAttribute("as") || "item";
        list.forEach((item, index) => {
          const inner = Object.create(scope);
          inner[as] = item;
          inner[as + "Index"] = index;
          for (const child of node.childNodes) this.draw(child, inner, parent);
        });
        return;
      }
      if (tag === "x-import") {
        const path = node.getAttribute("component-from-global-scope") || "";
        const [ns, name] = path.split(".");
        const Comp = window[ns] && window[ns][name];
        const props = propsFrom(node, scope, ["component-from-global-scope", "style"]);
        const style = node.getAttribute("style");
        const host = document.createElement("div");
        if (style) host.setAttribute("style", resolve(style, scope));
        else host.style.display = "contents";
        parent.appendChild(host);
        const text = node.textContent.trim() ? resolve(node.textContent.trim(), scope) : undefined;
        if (!Comp) {
          console.warn("dc-lite: missing component", path);
          return;
        }
        const root = ReactDOM.createRoot(host);
        ReactDOM.flushSync(() => root.render(React.createElement(Comp, props, text)));
        this.roots.push(root);
        return;
      }
      if (tag === "dc-import") {
        const name = node.getAttribute("name");
        const props = propsFrom(node, scope, ["name"]);
        const host = document.createElement("div");
        host.style.display = "contents";
        parent.appendChild(host);
        const child = new Instance(name, props, host);
        child.render();
        this.children.push(child);
        return;
      }

      const el = document.importNode(node, false);
      for (const attr of [...el.attributes]) {
        const name = attr.name;
        if (name.startsWith("hint-")) {
          el.removeAttribute(name);
          continue;
        }
        if (/^on[a-z]/.test(name) && attr.value.includes("{{")) {
          const fn = resolve(attr.value, scope);
          el.removeAttribute(name);
          if (typeof fn === "function") el.addEventListener(name.slice(2).toLowerCase(), fn);
          continue;
        }
        if (attr.value.includes("{{")) {
          const value = resolve(attr.value, scope);
          if (value == null || value === false) el.removeAttribute(name);
          else el.setAttribute(name, value === true ? "" : String(value));
        }
      }
      parent.appendChild(el);
      for (const child of node.childNodes) this.draw(child, scope, el);
    }
  }

  function mount(target, name, props) {
    const host = typeof target === "string" ? document.querySelector(target) : target;
    const instance = new Instance(name, props, host);
    instance.render();
    return instance;
  }

  window.DC = { define, mount, DCLogic };
})();
