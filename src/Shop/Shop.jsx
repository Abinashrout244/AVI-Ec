import React, { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../utilis/CartSlice";
import { addToast } from "../utilis/ToastSlice";
import "./runway.css";

const ASSETS = "https://reel-ref-try-the-look.vercel.app/assets";
const SECTION_ID = "template--28035983671601__the_runway_wdM8BG";
const LOOK_KEYS = ["bndthK", "XckgG6", "rLfAhC", "FKg67q", "8KREEE", "N3bfm9"];

const CATALOG = {
  source: "https://nike-makknzjs.myshopify.com/pages/runway",
  items: [
    {
      id: "tatum-5-orbit-copy",
      name: "Air Jordan 12 Retro",
      vendor: "Nikey | Password: 1",
      type: "From the original lookbook",
      price: 149,
      image: `${ASSETS}/source-tatum-5-orbit-copy.webp`,
      natH: 400,
      mH: 160,
      legend: "Shoe size",
      sizes: ["40", "41", "42", "43", "44", "45", "46"],
      variants: [
        { id: 57015167025457, a: true, o: ["40"] },
        { id: 57015167058225, a: true, o: ["41"] },
        { id: 57015167090993, a: true, o: ["42"] },
        { id: 57015167123761, a: true, o: ["43"] },
        { id: 57015167156529, a: true, o: ["44"] },
        { id: 57015167189297, a: true, o: ["45"] },
        { id: 57015167222065, a: true, o: ["46"] },
      ],
      url: "https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy",
    },
    {
      id: "tshirt",
      name: "Tshirt",
      vendor: "Nike",
      type: "From the original lookbook",
      price: 199,
      image: `${ASSETS}/source-tshirt.webp`,
      natH: 563,
      mH: 225,
      legend: "Size",
      sizes: ["S", "L", "M", "XL"],
      variants: [
        { id: 56835911582001, a: true, o: ["S"] },
        { id: 56835911614769, a: true, o: ["L"] },
        { id: 56835911647537, a: true, o: ["M"] },
        { id: 56835911680305, a: true, o: ["XL"] },
      ],
      url: "https://nike-makknzjs.myshopify.com/products/tshirt",
    },
    {
      id: "sweatshirt",
      name: "Sweatshirt",
      vendor: "Nike",
      type: "From the original lookbook",
      price: 199,
      image: `${ASSETS}/source-sweatshirt.webp`,
      natH: 581,
      mH: 232,
      legend: "Size",
      sizes: ["S", "L", "M", "XL"],
      variants: [
        { id: 56835806396721, a: true, o: ["S"] },
        { id: 56835806429489, a: true, o: ["L"] },
        { id: 56835806462257, a: true, o: ["M"] },
        { id: 56835806495025, a: true, o: ["XL"] },
      ],
      url: "https://nike-makknzjs.myshopify.com/products/sweatshirt",
    },
    {
      id: "tatum-5-orbit",
      name: "Tatum 5 Orbit",
      vendor: "Nikey | Password: 1",
      type: "From the original lookbook",
      price: 149,
      image: `${ASSETS}/source-tatum-5-orbit.webp`,
      natH: 400,
      mH: 160,
      legend: "Shoe size",
      sizes: ["40", "41", "42", "43", "44", "45", "46"],
      variants: [
        { id: 57015166730545, a: true, o: ["40"] },
        { id: 57015166763313, a: true, o: ["41"] },
        { id: 57015166796081, a: true, o: ["42"] },
        { id: 57015166828849, a: true, o: ["43"] },
        { id: 57015166861617, a: true, o: ["44"] },
        { id: 57015166894385, a: true, o: ["45"] },
        { id: 57015166927153, a: true, o: ["46"] },
      ],
      url: "https://nike-makknzjs.myshopify.com/products/tatum-5-orbit",
    },
    {
      id: "hoodie-black",
      name: "Hoodie Black",
      vendor: "Nike",
      type: "From the original lookbook",
      price: 199,
      image: `${ASSETS}/source-hoodie-black.webp`,
      natH: 536,
      mH: 214,
      legend: "Size",
      sizes: ["S", "L", "M", "XL"],
      variants: [
        { id: 56836251681073, a: true, o: ["S"] },
        { id: 56836251713841, a: true, o: ["L"] },
        { id: 56836251746609, a: true, o: ["M"] },
        { id: 56836251779377, a: true, o: ["XL"] },
      ],
      url: "https://nike-makknzjs.myshopify.com/products/hoodie-black",
    },
    {
      id: "sweatshirt-plus",
      name: "Sweatshirt Plus",
      vendor: "Nike",
      type: "From the original lookbook",
      price: 199,
      image: `${ASSETS}/source-sweatshirt-plus.webp`,
      natH: 610,
      mH: 244,
      legend: "Size",
      sizes: ["S", "L", "M", "XL"],
      variants: [
        { id: 56836143743281, a: true, o: ["S"] },
        { id: 56836143776049, a: true, o: ["L"] },
        { id: 56836143808817, a: true, o: ["M"] },
        { id: 56836143841585, a: true, o: ["XL"] },
      ],
      url: "https://nike-makknzjs.myshopify.com/products/sweatshirt-plus",
    },
    {
      id: "hoodie",
      name: "Hoodie",
      vendor: "Nike",
      type: "From the original lookbook",
      price: 199,
      image: `${ASSETS}/source-hoodie.webp`,
      natH: 555,
      mH: 222,
      legend: "Size",
      sizes: ["S", "L", "M", "XL"],
      variants: [
        { id: 56836002185521, a: true, o: ["S"] },
        { id: 56836002218289, a: true, o: ["L"] },
        { id: 56836002251057, a: true, o: ["M"] },
        { id: 56836002283825, a: true, o: ["XL"] },
      ],
      url: "https://nike-makknzjs.myshopify.com/products/hoodie",
    },
    {
      id: "air-jordan-12-retro-copy",
      name: "Luka 5",
      vendor: "Nikey | Password: 1",
      type: "From the original lookbook",
      price: 149,
      image: `${ASSETS}/source-air-jordan-12-retro-copy.webp`,
      natH: 400,
      mH: 160,
      legend: "Shoe size",
      sizes: ["40", "41", "42", "43", "44", "45", "46"],
      variants: [
        { id: 57015176364337, a: true, o: ["40"] },
        { id: 57015176397105, a: true, o: ["41"] },
        { id: 57015176429873, a: true, o: ["42"] },
        { id: 57015176462641, a: true, o: ["43"] },
        { id: 57015176495409, a: true, o: ["44"] },
        { id: 57015176528177, a: true, o: ["45"] },
        { id: 57015176560945, a: true, o: ["46"] },
      ],
      url: "https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy",
    },
  ],
};

const LOOKS = [
  {
    name: "The City Edit",
    img640: `${ASSETS}/model-1-640.webp`,
    img1080: `${ASSETS}/original-look-1.webp`,
    pieces: ["tatum-5-orbit-copy", "tshirt", "sweatshirt"],
    tags: [null, null, null],
    pins: [
      { n: 1, name: "Air Jordan 12 Retro", x: 47, y: 27 },
      { n: 2, name: "Tshirt", x: 48, y: 58 },
      { n: 3, name: "Sweatshirt", x: 45, y: 96 },
    ],
  },
  {
    name: "Gallery Opening",
    img640: `${ASSETS}/model-5-640.webp`,
    img1080: `${ASSETS}/original-look-5.webp`,
    pieces: ["tatum-5-orbit", "hoodie-black", "tshirt"],
    tags: [null, "New", null],
    pins: [
      { n: 1, name: "Tatum 5 Orbit", x: 50, y: 28 },
      { n: 2, name: "Hoodie Black", x: 48, y: 58 },
      { n: 3, name: "Tshirt", x: 45, y: 88 },
    ],
  },
  {
    name: "Gallery Opening",
    img640: `${ASSETS}/model-4-640.webp`,
    img1080: `${ASSETS}/original-look-4.webp`,
    pieces: ["sweatshirt-plus", "tatum-5-orbit", "tshirt"],
    tags: [null, "New", null],
    pins: [
      { n: 1, name: "Sweatshirt Plus", x: 50, y: 28 },
      { n: 2, name: "Tatum 5 Orbit", x: 48, y: 58 },
      { n: 3, name: "Tshirt", x: 45, y: 88 },
    ],
  },
  {
    name: "Studio Day",
    img640: `${ASSETS}/model-6-640.webp`,
    img1080: `${ASSETS}/original-look-6.webp`,
    pieces: ["hoodie-black", "tatum-5-orbit-copy", "tshirt"],
    tags: [null, null, null],
    pins: [
      { n: 1, name: "Hoodie Black", x: 50, y: 28 },
      { n: 2, name: "Air Jordan 12 Retro", x: 48, y: 58 },
      { n: 3, name: "Tshirt", x: 45, y: 88 },
    ],
  },
  {
    name: "Studio Day",
    img640: `${ASSETS}/model-3-640.webp`,
    img1080: `${ASSETS}/original-look-3.webp`,
    pieces: ["sweatshirt", "tatum-5-orbit", "tshirt"],
    tags: [null, null, null],
    pins: [
      { n: 1, name: "Sweatshirt", x: 50, y: 28 },
      { n: 2, name: "Tatum 5 Orbit", x: 48, y: 58 },
      { n: 3, name: "Tshirt", x: 45, y: 88 },
    ],
  },
  {
    name: "Studio Day",
    img640: `${ASSETS}/model-2-640.webp`,
    img1080: `${ASSETS}/original-look-2.webp`,
    pieces: ["hoodie", "air-jordan-12-retro-copy", "tshirt"],
    tags: [null, null, null],
    pins: [
      { n: 1, name: "Hoodie", x: 50, y: 28 },
      { n: 2, name: "Luka 5", x: 48, y: 58 },
      { n: 3, name: "Tshirt", x: 45, y: 88 },
    ],
  },
];

const money = (v) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(v);

const byId = Object.fromEntries(CATALOG.items.map((p) => [p.id, p]));
const byVariant = new Map();
CATALOG.items.forEach((p) =>
  p.variants.forEach((v) => byVariant.set(v.id, { product: p, variant: v })),
);

function decodeModelImg(img) {
  if (!img) return;
  if (img.decode) {
    img
      .decode()
      .then(() => img.classList.add("is-decoded"))
      .catch(() => {
        if (img.naturalWidth) img.classList.add("is-decoded");
      });
  } else {
    img.addEventListener("load", () => img.classList.add("is-decoded"), {
      once: true,
    });
    if (img.complete && img.naturalWidth) img.classList.add("is-decoded");
  }
}

function registerRunwayElement(getBagApi) {
  if (customElements.get("runway-section")) return;

  class RunwaySection extends HTMLElement {
    connectedCallback() {
      this.reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      this.stage = this.querySelector("[data-rw-stage]");
      this.actorsEl = this.querySelector("[data-rw-actors]");
      this.heroesEl = this.querySelector("[data-rw-heroes]");
      this.liveEl = this.querySelector("[data-rw-live]");
      this.piecesEl = this.querySelector("[data-rw-pieces]");
      this.lb = this.querySelector("[data-rw-lb]");
      this.lbStage = this.querySelector("[data-rw-lb-stage]");
      this.lbKicker = this.querySelector("[data-rw-lb-kicker]");
      this.lbName = this.querySelector("[data-rw-lb-name]");
      this.autoBtn = this.querySelector("[data-rw-auto]");
      this.cursorEl = this.querySelector("[data-rw-cursor]");

      this.n = LOOKS.length;
      this.N = this.n * Math.ceil(8 / this.n);
      this.index = 0;
      this.target = 0;
      this.cur = this.reduced ? 0 : -1.15;
      this.vel = 0;
      this.K = 95;
      this.C = 2 * Math.sqrt(this.K);
      this.still = false;
      this.playing = false;
      this.engaged = false;
      this.panelHover = false;
      this.zoomed = false;
      this.dragging = false;
      this.visible = true;
      this.autoTimer = null;
      this.raf = null;
      this.lastT = 0;
      this.wheelAcc = 0;
      this.wheelLock = false;
      this.dragSuppress = false;
      this.vh = window.innerHeight;
      this.lastW = window.innerWidth;

      const origBodies = Array.from(
        this.actorsEl.querySelectorAll("[data-rw-model]"),
      );
      for (let i = 0; i < this.N - this.n; i++) {
        const clone = origBodies[i % this.n].cloneNode(true);
        clone.setAttribute("data-rw-clone", "");
        const img = clone.querySelector("img");
        if (img) img.setAttribute("loading", "lazy");
        this.actorsEl.appendChild(clone);
      }

      this.bodies = Array.from(
        this.actorsEl.querySelectorAll("[data-rw-model]"),
      ).map((el, a) => ({
        el,
        a,
        look: a % this.n,
        w: 240,
        x: a + (this.reduced ? 0 : 1.15),
        g: a + (this.reduced ? 0 : 1.15),
        v: 0,
        from: 0,
        goal: a,
        trip: false,
        lastBlur: "",
      }));
      this.heroes = Array.from(
        this.heroesEl.querySelectorAll("[data-rw-hero]"),
      );
      this.panels = Array.from(this.querySelectorAll("[data-rw-panel]"));
      this.ticks = Array.from(this.querySelectorAll("[data-rw-tick]"));

      this.querySelectorAll("img[data-model-image]").forEach(decodeModelImg);
      this.probeFeet();

      this.classList.add("rw--js");
      this.measure();
      this.setIndex(0, true);

      if (this.reduced) {
        this.classList.add("is-revealed");
      } else {
        this.revealIO = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              requestAnimationFrame(() =>
                requestAnimationFrame(() => this.classList.add("is-revealed")),
              );
              this.revealIO.disconnect();
            }
          },
          { threshold: 0, rootMargin: "0px 0px -22% 0px" },
        );
        this.revealIO.observe(this);
      }

      this.visIO = new IntersectionObserver(
        (entries) => {
          this.visible = entries.some((e) => e.isIntersecting);
          if (this.visible) this.kick();
        },
        { threshold: 0 },
      );
      this.visIO.observe(this);

      this.ro = new ResizeObserver(() => this.measure());
      this.ro.observe(this.stage);

      this.onResize = () => {
        clearTimeout(this.rTimer);
        this.rTimer = setTimeout(() => this.measure(), 120);
      };
      window.addEventListener("resize", this.onResize);

      this.onClick = (e) => this.handleClick(e);
      this.addEventListener("click", this.onClick);
      this.addEventListener(
        "click",
        (e) => {
          if (this.dragSuppress) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true,
      );
      this.onChange = (e) => this.handleChange(e);
      this.addEventListener("change", this.onChange);

      const panelEl = this.querySelector(".rw__panel");
      if (panelEl) {
        panelEl.addEventListener("pointerenter", (e) => {
          if (e.pointerType === "mouse") this.panelHover = true;
        });
        panelEl.addEventListener("pointerleave", () => {
          this.panelHover = false;
          this.restartAutoBar();
        });
        panelEl.addEventListener("pointerover", (e) => {
          const card = e.target.closest("[data-rw-card]");
          if (card && e.pointerType === "mouse")
            this.hot(card.dataset.rwCard, false);
        });
        panelEl.addEventListener("pointerout", (e) => {
          const card = e.target.closest("[data-rw-card]");
          if (card && !card.contains(e.relatedTarget)) this.hot(null);
        });
      }

      this.stage.addEventListener("pointerdown", (e) => this.onPointerDown(e));
      this.stage.addEventListener("pointermove", (e) => this.onPointerMove(e));
      this.stage.addEventListener("pointerup", (e) => this.onPointerUp(e));
      this.stage.addEventListener("pointercancel", (e) => this.onPointerUp(e));

      this.stage.addEventListener(
        "wheel",
        (e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            e.preventDefault();
            if (this.wheelLock) return;
            this.wheelAcc += e.deltaX;
            if (Math.abs(this.wheelAcc) > 45) {
              this.wheelAcc > 0 ? this.next() : this.prev();
              this.wheelAcc = 0;
              this.wheelLock = true;
              setTimeout(() => (this.wheelLock = false), 520);
            }
          }
        },
        { passive: false },
      );

      this.onKey = (e) => {
        if (e.key === "Escape") {
          if (this.sheetHost?.classList.contains("is-open"))
            return this.closeSheet();
          if (this.zoomed) return this.closePopup();
          return;
        }
        if (document.activeElement === this.stage) {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            this.next();
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            this.prev();
          }
        }
      };
      this.addEventListener("keydown", this.onKey);

      this.initCursor();
      if (this.dataset.autoplay === "true" && !this.reduced) this.play(true);
      this.kick();
      this._getBagApi = getBagApi;
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.raf);
      cancelAnimationFrame(this.cRaf);
      clearTimeout(this.autoTimer);
      clearTimeout(this.rTimer);
      this.revealIO?.disconnect();
      this.visIO?.disconnect();
      this.ro?.disconnect();
      window.removeEventListener("resize", this.onResize);
      this.removeEventListener("click", this.onClick);
      this.removeEventListener("change", this.onChange);
      this.removeEventListener("keydown", this.onKey);
      this.sheetHost?.remove();
    }

    isPhone() {
      return window.innerWidth <= 749;
    }

    measure() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w !== this.lastW || Math.abs(h - this.vh) >= 160) {
        this.vh = h;
        this.lastW = w;
      }
      const phone = this.isPhone();
      this.mode = phone ? "classic" : "ring";

      if (phone) {
        this.frameH = Math.round(this.vh * 1.09);
      } else {
        const hdr = document.querySelector(
          ".shopify-section-group-header-group, header",
        );
        const hh = hdr ? hdr.getBoundingClientRect().height : 68;
        this.frameH = Math.max(380, Math.round(h - hh));
      }
      this.style.setProperty("--rw-frame-h", `${this.frameH}px`);

      const rect = this.stage.getBoundingClientRect();
      this.W = Math.max(1, rect.width);
      this.H = Math.max(1, rect.height);
      this.fs = this.mode === "ring" ? 1.08 : 1;
      this.style.setProperty("--rw-fs", String(this.fs));

      const modelH =
        this.mode === "ring"
          ? Math.max(200, Math.round((this.H - 34 - 18) / 1.08))
          : Math.max(200, Math.round(this.H - 24 - 18));
      this.stage.style.setProperty("--rw-model-h", `${modelH}px`);

      const hx = this.mode === "ring" ? 0.5 * this.W : 0.3 * this.W;
      const hy = this.mode === "ring" ? 34 : 22;
      this.stage.style.setProperty("--rw-hx", `${hx}px`);
      this.stage.style.setProperty("--rw-hy", `${hy}px`);
      this.style.setProperty("--rw-ax", `${((hx / this.W) * 100).toFixed(2)}%`);

      this.bodies.forEach((b) => {
        b.w = b.el.offsetWidth || modelH * 0.5625;
      });
      if (!phone && this.sheetHost?.classList.contains("is-open"))
        this.closeSheet();
      this.renderAll();
    }

    probeFeet() {
      this.heroes.forEach((hero, i) => {
        const url = hero.dataset.probe;
        if (!url) return;
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          try {
            const cw = 48;
            const ch = Math.round((img.naturalHeight / img.naturalWidth) * cw);
            const c = document.createElement("canvas");
            c.width = cw;
            c.height = ch;
            const ctx = c.getContext("2d");
            ctx.drawImage(img, 0, 0, cw, ch);
            const data = ctx.getImageData(0, 0, cw, ch).data;
            let lastRow = ch - 1;
            for (let y = ch - 1; y >= 0; y--) {
              let found = false;
              for (let x = 0; x < cw; x++) {
                if (data[(y * cw + x) * 4 + 3] > 40) {
                  found = true;
                  break;
                }
              }
              if (found) {
                lastRow = y;
                break;
              }
            }
            const foot = Math.max(0, Math.min(0.4, (ch - 1 - lastRow) / ch));
            hero.style.setProperty("--rw-foot", foot.toFixed(4));
            this.bodies
              .filter((b) => b.look === i)
              .forEach((b) =>
                b.el.style.setProperty("--rw-foot", foot.toFixed(4)),
              );
          } catch {}
        };
        img.src = url;
      });
    }

    put(b, x, bottom, scale, opacity, blur, z) {
      if (x + (b.w * scale) / 2 < -4 || x - (b.w * scale) / 2 > this.W + 4)
        opacity = 0;
      const el = b.el;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${(-bottom).toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(z);
      el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      el.style.pointerEvents = opacity < 0.5 ? "none" : "auto";
      const br = blur <= 0.05 ? "" : `blur(${blur.toFixed(1)}px)`;
      if (br !== b.lastBlur) {
        el.style.filter = br;
        b.lastBlur = br;
      }
    }

    renderAll() {
      const W = this.W,
        H = this.H;
      if (this.mode === "ring") {
        const cx = 0.5 * W,
          R = 0.62 * W,
          P = 1.65 * W,
          floor = H - 34,
          horizon = 0.36 * H;
        const step = (Math.PI * 2) / this.N;
        this.bodies.forEach((b) => {
          let phi = ((b.a - this.cur) * step) % (Math.PI * 2);
          if (phi > Math.PI) phi -= Math.PI * 2;
          if (phi <= -Math.PI) phi += Math.PI * 2;
          const z = R * (1 - Math.cos(phi));
          const persp = P / (P + z);
          const sl = Math.abs(phi) / step;
          const scale =
            persp * (1 + (this.fs - 1) * Math.max(0, Math.min(1, 1 - sl)));
          const x = cx + R * Math.sin(phi) * persp;
          const feet = horizon + (floor - horizon) * persp;
          const bottom = H - feet;
          const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
          let opacity = Math.max(0, Math.min(1, (Math.cos(phi) + 0.55) / 0.3));
          if (this.still && sl < 0.02) opacity = 0;
          this.put(
            b,
            x,
            bottom,
            scale,
            opacity,
            blur,
            Math.round(scale * 1000),
          );
        });
      } else {
        const ax = 0.3,
          ay = 22,
          sx = 0.32,
          sy = 22,
          sr = 0.76,
          ex = 0.55,
          d = 4;
        this.bodies.forEach((b) => {
          let k = b.x,
            e = -1;
          if (b.trip) {
            const u =
              Math.abs(b.x - b.from) /
              Math.max(0.001, Math.abs(b.goal - b.from));
            if (b.goal > b.from) {
              if (u < 0.5) e = 2 * u * 1.4;
              else k = b.goal + 2 * (1 - u);
            } else {
              if (u < 0.5) k = b.from + 2 * u;
              else e = 2 * (1 - u) * 1.4;
            }
          } else if (k < 0) e = Math.min(-k, 1.4);

          if (e >= 0) {
            this.put(
              b,
              W * (ax - ex * e),
              ay - 22 * e,
              1 + 0.14 * e,
              Math.max(0, 1 - 1.05 * e),
              4 * Math.min(e, 1),
              1100,
            );
          } else {
            const op = k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (4 - k));
            const finalOp = this.still && Math.abs(k) < 0.02 ? 0 : op;
            this.put(
              b,
              W * (ax + sx * k),
              ay + sy * k,
              Math.pow(sr, k),
              finalOp,
              Math.min(0.9 * k, 3.2),
              1000 - Math.round(10 * k),
            );
          }
        });
      }
    }

    setStill(v) {
      this.still = v;
      this.classList.toggle("rw--still", v);
    }

    kick() {
      if (this.raf || !this.visible || document.hidden) return;
      this.lastT = 0;
      const tick = (now) => {
        const dt = this.lastT
          ? Math.min(0.034, (now - this.lastT) / 1000)
          : 1 / 60;
        this.lastT = now;
        let settled = true;
        if (this.mode === "ring") {
          if (this.reduced) {
            this.cur = this.target;
            this.vel = 0;
          } else {
            const h = dt / 3;
            for (let s = 0; s < 3; s++) {
              const acc =
                -this.K * (this.cur - this.target) - this.C * this.vel;
              this.vel += acc * h;
              this.cur += this.vel * h;
            }
            if (
              Math.abs(this.cur - this.target) > 0.0005 ||
              Math.abs(this.vel) > 0.0005
            )
              settled = false;
            else {
              this.cur = this.target;
              this.vel = 0;
            }
          }
        } else {
          this.bodies.forEach((b) => {
            const goal = (((b.a - this.target) % this.N) + this.N) % this.N;
            if (Math.abs(goal - b.goal) > this.N / 2) {
              b.trip = true;
              b.from = b.x;
            }
            b.goal = goal;
            if (this.reduced) {
              b.x = goal;
              b.g = goal;
              b.v = 0;
              b.trip = false;
              return;
            }
            const tau = this.dragging
              ? 0.016
              : b.trip
                ? 0.1
                : 0.03 + 0.04 * Math.min(goal, 4);
            b.g += (goal - b.g) * (1 - Math.exp(-dt / tau));
            const h = dt / 3;
            for (let s = 0; s < 3; s++) {
              const acc = -this.K * (b.x - b.g) - this.C * b.v;
              b.v += acc * h;
              b.x += b.v * h;
            }
            if (b.trip && Math.abs(b.x - goal) < 0.02) b.trip = false;
            if (Math.abs(b.x - goal) > 0.0006 || Math.abs(b.v) > 0.0006)
              settled = false;
            else {
              b.x = goal;
              b.v = 0;
            }
          });
        }
        if (settled && !this.dragging) {
          this.setStill(true);
          this.renderAll();
          this.raf = null;
          return;
        }
        this.setStill(false);
        this.renderAll();
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }

    moveTo(T) {
      this.target = T;
      this.setStill(false);
      this.setIndex(((T % this.n) + this.n) % this.n, false);
    }
    next() {
      this.moveTo(Math.round(this.target) + 1);
    }
    prev() {
      this.moveTo(Math.round(this.target) - 1);
    }
    go(i) {
      let d = (i - this.index + this.n) % this.n;
      if (d > this.n / 2) d -= this.n;
      this.moveTo(Math.round(this.target) + d);
    }

    setIndex(i, silent) {
      const prev = this.index;
      this.index = i;
      this.kick();
      this.bodies.forEach((b) => {
        let rank =
          (((b.a - Math.round(this.target)) % this.N) + this.N) % this.N;
        if (this.mode === "ring" && rank > this.N / 2) rank -= this.N;
        const hit = b.el.querySelector(".rw__hit");
        const active =
          rank !== 0 && Math.abs(rank) <= (this.mode === "ring" ? 2 : 3);
        if (hit) hit.tabIndex = active ? 0 : -1;
        b.el.setAttribute("aria-hidden", active ? "false" : "true");
      });
      this.style.setProperty("--rw-progress", ((i + 1) / this.n).toFixed(3));
      this.heroes.forEach((h, idx) => {
        h.classList.toggle("is-on", idx === i);
        h.classList.toggle("was", idx === prev && idx !== i);
        h.setAttribute("aria-hidden", idx === i ? "false" : "true");
        const z = h.querySelector("[data-rw-zoom]");
        if (z) z.tabIndex = idx === i ? 0 : -1;
      });
      this.ticks.forEach((t, idx) => {
        t.setAttribute("aria-current", idx === i ? "true" : "false");
        t.classList.toggle("is-past", idx < i);
      });
      this.panels.forEach((p, idx) => {
        p.hidden = idx !== i;
        if (!silent) {
          p.classList.remove("is-in");
          void p.offsetWidth;
          if (idx === i) p.classList.add("is-in");
        }
      });
      if (this.piecesEl) {
        this.piecesEl.textContent = "3 pieces";
        if (!silent) {
          this.piecesEl.classList.remove("is-swap");
          void this.piecesEl.offsetWidth;
          this.piecesEl.classList.add("is-swap");
        }
      }
      if (!silent) {
        this.closePopup();
        this.closeSheet();
        this.hot(null);
        if (this.liveEl)
          this.liveEl.textContent = `Look ${i + 1}: ${LOOKS[i].name}`;
        if (!this.reduced) {
          this.stage.classList.remove("is-sweep");
          void this.stage.offsetWidth;
          this.stage.classList.add("is-sweep");
        }
      }
      this.restartAutoBar();
    }

    play(on) {
      this.playing = on;
      this.classList.toggle("is-playing", on);
      this.autoBtn?.setAttribute("aria-pressed", on ? "true" : "false");
      this.autoBtn?.classList.toggle("is-playing", on);
      this.restartAutoBar();
    }

    restartAutoBar() {
      clearTimeout(this.autoTimer);
      this.ticks.forEach((t) => t.classList.remove("is-run"));
      if (!this.playing) return;
      const curTick = this.ticks[this.index];
      if (curTick) {
        void curTick.offsetWidth;
        curTick.classList.add("is-run");
      }
      this.autoTimer = setTimeout(() => {
        if (
          this.playing &&
          this.visible &&
          !this.dragging &&
          !document.hidden &&
          !this.panelHover &&
          !this.zoomed &&
          !this.engaged
        )
          this.next();
        else this.restartAutoBar();
      }, 5000);
    }

    engage() {
      this.engaged = true;
      this.play(false);
    }

    onPointerDown(e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      this.drag = {
        id: e.pointerId,
        sx: e.clientX,
        sy: e.clientY,
        t: this.target,
        active: false,
        samples: [{ x: e.clientX, time: e.timeStamp }],
      };
    }
    onPointerMove(e) {
      if (e.pointerType === "mouse") this.updateCursor(e);
      if (!this.drag || e.pointerId !== this.drag.id) return;
      if (e.pointerType === "mouse" && e.buttons === 0)
        return this.onPointerUp(e);
      const dx = e.clientX - this.drag.sx,
        dy = e.clientY - this.drag.sy;
      if (!this.drag.active) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          this.drag = null;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          this.drag.active = true;
          this.dragging = true;
          this.classList.add("is-dragging");
          this.stage.setPointerCapture(e.pointerId);
        } else return;
      }
      const unit =
        this.mode === "ring"
          ? Math.max(120, 0.3 * this.W)
          : Math.max(90, this.W * 0.32 * 1.6);
      this.target = this.drag.t - dx / unit;
      this.drag.samples.push({ x: e.clientX, time: e.timeStamp });
      if (this.drag.samples.length > 6) this.drag.samples.shift();
      this.kick();
    }
    onPointerUp(e) {
      if (!this.drag || e.pointerId !== this.drag.id) return;
      const d = this.drag;
      this.drag = null;
      if (!d.active) return;
      this.dragging = false;
      this.classList.remove("is-dragging");
      this.dragSuppress = true;
      setTimeout(() => (this.dragSuppress = false), 60);
      const dx = e.clientX - d.sx,
        s0 = d.samples[0],
        s1 = d.samples[d.samples.length - 1];
      const vx = s1.time > s0.time ? (s1.x - s0.x) / (s1.time - s0.time) : 0;
      const from = Math.round(d.t);
      const unit =
        this.mode === "ring"
          ? Math.max(120, 0.3 * this.W)
          : Math.max(90, this.W * 0.32 * 1.6);
      if (this.isPhone()) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3)
          this.moveTo(from + (dx > 0 ? -1 : 1));
        else this.moveTo(from);
      } else {
        let i = Math.round(this.target - (vx * 160) / unit);
        if (i === from && Math.abs(vx) > 0.3) i = from + (vx > 0 ? -1 : 1);
        this.moveTo(Math.max(from - 2, Math.min(from + 2, i)));
      }
    }

    initCursor() {
      if (!this.cursorEl) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
        return this.cursorEl.remove();
      this.classList.add("rw--cursor");
      this.cx = 0;
      this.cy = 0;
      this.ctx = 0;
      this.cty = 0;
      this.stage.addEventListener("pointerleave", () =>
        this.cursorEl.classList.remove("is-on", "is-link", "is-view"),
      );
    }
    updateCursor(e) {
      if (!this.cursorEl?.isConnected) return;
      const rect = this.stage.getBoundingClientRect();
      this.ctx = e.clientX - rect.left;
      this.cty = e.clientY - rect.top;
      if (!this.cursorEl.classList.contains("is-on")) {
        this.cx = this.ctx;
        this.cy = this.cty;
        this.cursorEl.classList.add("is-on");
      }
      const isLink = Boolean(e.target.closest(".rw__pin, .rw__hit"));
      const isView = Boolean(e.target.closest(".rw__zoom")) && !this.dragging;
      this.cursorEl.classList.toggle("is-link", isLink && !this.dragging);
      this.cursorEl.classList.toggle("is-view", isView && !isLink);
      if (!this.cRaf) {
        const loop = () => {
          const k = this.reduced ? 1 : 0.18;
          this.cx += (this.ctx - this.cx) * k;
          this.cy += (this.cty - this.cy) * k;
          this.cursorEl.style.transform = `translate3d(${this.cx.toFixed(1)}px, ${this.cy.toFixed(1)}px, 0)`;
          if (Math.hypot(this.ctx - this.cx, this.cty - this.cy) > 0.2)
            this.cRaf = requestAnimationFrame(loop);
          else this.cRaf = null;
        };
        this.cRaf = requestAnimationFrame(loop);
      }
    }

    hot(n, scroll = false) {
      this.querySelectorAll(".is-hot").forEach((el) =>
        el.classList.remove("is-hot"),
      );
      if (!n) return;
      const pinRoot = this.zoomed ? this.lbStage : this.heroes[this.index];
      pinRoot?.querySelector(`[data-rw-pin="${n}"]`)?.classList.add("is-hot");
      const panel = this.panels[this.index];
      const card = panel?.querySelector(`[data-rw-card="${n}"]`);
      if (card) {
        card.classList.add("is-hot");
        if (scroll) {
          const list = panel.querySelector(".rw__items");
          const behavior = this.reduced ? "auto" : "smooth";
          if (list && list.scrollWidth > list.clientWidth + 2)
            list.scrollTo({ left: card.offsetLeft - 20, behavior });
          else if (list && list.scrollHeight > list.clientHeight + 2)
            list.scrollTo({
              top: card.offsetTop - list.offsetTop - 12,
              behavior,
            });
        }
      }
    }

    openPopup() {
      if (this.zoomed) return;
      this.engage();
      this.hot(null);
      const hero = this.heroes[this.index];
      const origFig = hero.querySelector(".rw__figure");
      const a = origFig.getBoundingClientRect();
      this.lbStage.innerHTML = "";
      const wrap = document.createElement("div");
      wrap.className = "rw__lb-model";
      const shadow = hero.querySelector(".rw__shadow")?.cloneNode(true);
      const fig = origFig.cloneNode(true);
      fig.querySelector("[data-rw-zoom]")?.remove();
      fig.querySelectorAll("[data-rw-pin]").forEach((p) => (p.tabIndex = 0));
      const img = fig.querySelector("img");
      if (img) {
        img.loading = "eager";
        img.classList.add("is-decoded");
      }
      if (shadow) wrap.appendChild(shadow);
      wrap.appendChild(fig);
      this.lbStage.appendChild(wrap);
      const sr = this.lbStage.getBoundingClientRect();
      const mh = Math.max(160, Math.min(sr.height, sr.width / 0.5625));
      wrap.style.setProperty("--rw-model-h", `${mh}px`);
      wrap.style.setProperty(
        "--rw-foot",
        hero.style.getPropertyValue("--rw-foot") || "0",
      );
      if (img) img.sizes = `${Math.round(mh * 0.5625)}px`;
      this.lbKicker.textContent = `Look 0${this.index + 1}`;
      this.lbName.textContent = LOOKS[this.index].name;
      this.zoomed = true;
      this.classList.add("rw--zoom");
      this.lb.setAttribute("aria-hidden", "false");
      if (!this.reduced) {
        const b = fig.getBoundingClientRect();
        wrap.style.transformOrigin = "0 100%";
        wrap.style.transition = "none";
        wrap.style.transform = `translate3d(${a.left - b.left}px, ${a.bottom - b.bottom}px, 0) scale(${a.height / b.height})`;
        void wrap.offsetWidth;
        wrap.style.transition = "";
        wrap.style.transform = "";
      }
      this.querySelector("[data-rw-zoom-close]")?.focus();
    }

    closePopup() {
      if (!this.zoomed) return;
      this.zoomed = false;
      this.classList.remove("rw--zoom");
      this.lb.setAttribute("aria-hidden", "true");
      setTimeout(() => {
        if (!this.zoomed) this.lbStage.innerHTML = "";
      }, 950);
    }

    openPicker(card) {
      const picker = card.querySelector("[data-rw-picker]");
      if (!picker) return;
      if (this.isPhone()) {
        this.closeSheet();
        if (!this.sheetHost) {
          this.sheetHost = document.createElement("div");
          this.sheetHost.className = "rw-sheet-host";
          const scrim = document.createElement("button");
          scrim.className = "rw__pick-scrim";
          scrim.setAttribute("data-rw-pick-close", "");
          scrim.setAttribute("aria-hidden", "true");
          scrim.tabIndex = -1;
          this.sheetHost.appendChild(scrim);
          this.sheetHost.addEventListener("click", (e) => this.handleClick(e));
          this.sheetHost.addEventListener("change", (e) =>
            this.handleChange(e),
          );
          document.body.appendChild(this.sheetHost);
        }
        this.sheetCard = card;
        this.sheetPicker = picker;
        picker.hidden = false;
        this.sheetHost.appendChild(picker);
        this.sheetHost.classList.add("is-open");
        this.classList.add("rw--picking");
      } else {
        picker.hidden = false;
      }
      card.classList.add("is-picking");
      card
        .querySelector("[data-rw-add]")
        ?.setAttribute("aria-expanded", "true");
      picker.querySelector("input:checked")?.focus({ preventScroll: true });
    }

    closePicker(card) {
      const picker =
        card.querySelector("[data-rw-picker]") ||
        (this.sheetCard === card ? this.sheetPicker : null);
      if (picker) {
        picker.hidden = true;
        if (this.sheetCard === card) {
          card.appendChild(picker);
          this.sheetHost?.classList.remove("is-open");
          this.classList.remove("rw--picking");
          this.sheetCard = null;
          this.sheetPicker = null;
        }
      }
      card.classList.remove("is-picking");
      card
        .querySelector("[data-rw-add]")
        ?.setAttribute("aria-expanded", "false");
    }

    closeSheet() {
      if (this.sheetCard) this.closePicker(this.sheetCard);
    }

    handleChange(e) {
      const input = e.target.closest("[data-rw-option]");
      if (!input) return;
      this.engage();
      const picker = input.closest("[data-rw-picker]");
      const card = this.sheetCard || picker?.closest("[data-rw-card]");
      if (!card || !picker) return;
      const variants = JSON.parse(
        picker.querySelector("[data-rw-variants]")?.textContent || "[]",
      );
      const match = variants.find((v) => v.o[0] === input.value);
      if (match) {
        card.dataset.selected = String(match.id);
        card.dataset.touched = "1";
      }
    }

    handleClick(e) {
      if (e.target.closest("[data-rw-pick-close]")) return this.closeSheet();
      if (e.target.closest("[data-rw-zoom-close]")) return this.closePopup();
      if (this.zoomed && e.target === this.lbStage) return this.closePopup();
      if (e.target.closest("[data-rw-zoom]")) return this.openPopup();
      if (e.target.closest("[data-rw-next]")) return this.next();
      if (e.target.closest("[data-rw-prev]")) return this.prev();
      const tick = e.target.closest("[data-rw-tick]");
      if (tick) return this.go(Number(tick.dataset.rwTick));
      if (e.target.closest("[data-rw-auto]")) {
        if (!this.playing) this.engaged = false;
        return this.play(!this.playing);
      }
      const pin = e.target.closest("[data-rw-pin]");
      if (pin) {
        this.engage();
        return this.hot(pin.dataset.rwPin, true);
      }
      const goBtn = e.target.closest("[data-rw-go]");
      if (goBtn) {
        const idx = Number(goBtn.closest("[data-rw-model]").dataset.index);
        return idx === this.index ? this.openPopup() : this.go(idx);
      }
      const confirm = e.target.closest("[data-rw-confirm]");
      if (confirm) {
        this.engage();
        const picker = confirm.closest("[data-rw-picker]");
        const card = this.sheetCard || picker?.closest("[data-rw-card]");
        const checked = picker?.querySelector("input:checked");
        const variants = JSON.parse(
          picker?.querySelector("[data-rw-variants]")?.textContent || "[]",
        );
        const match = variants.find((v) => v.o[0] === checked?.value);
        if (!card || !match) return;
        card.dataset.selected = String(match.id);
        card.dataset.touched = "1";
        card.classList.add("is-loading");
        setTimeout(() => {
          this._getBagApi()?.add([{ id: match.id, quantity: 1 }]);
          card.classList.remove("is-loading");
          card.classList.add("is-added");
          this.closePicker(card);
          this.checkComplete(card.closest("[data-rw-panel]"));
        }, 280);
        return;
      }
      const addBtn = e.target.closest("[data-rw-add]");
      if (addBtn) {
        this.engage();
        const card = addBtn.closest("[data-rw-card]");
        if (card.classList.contains("is-added")) return;
        return card.classList.contains("is-picking")
          ? this.closePicker(card)
          : this.openPicker(card);
      }
      const allBtn = e.target.closest("[data-rw-all]");
      if (allBtn) {
        this.engage();
        const panel = allBtn.closest("[data-rw-panel]");
        if (panel.classList.contains("is-complete")) return;
        const msg = panel.querySelector("[data-rw-msg]");
        if (msg) msg.textContent = "";
        const pendingCards = Array.from(
          panel.querySelectorAll("[data-rw-card]"),
        ).filter((c) => !c.classList.contains("is-added"));
        const ready = pendingCards.filter(
          (c) => c.dataset.touched === "1" && c.dataset.selected,
        );
        const missing = pendingCards.filter(
          (c) => !(c.dataset.touched === "1" && c.dataset.selected),
        );
        if (ready.length) {
          allBtn.classList.add("is-loading");
          setTimeout(() => {
            this._getBagApi()?.add(
              ready.map((c) => ({
                id: Number(c.dataset.selected),
                quantity: 1,
              })),
            );
            ready.forEach((c) => {
              c.classList.add("is-added");
              this.closePicker(c);
            });
            allBtn.classList.remove("is-loading");
            this.checkComplete(panel);
          }, 300);
        }
        if (missing.length) {
          missing.forEach((c, idx) => {
            if (!this.isPhone() || idx === 0) this.openPicker(c);
          });
          if (msg)
            msg.textContent = `Pick a size for: ${missing.map((c) => c.dataset.title).join(", ")}`;
        }
      }
    }

    checkComplete(panel) {
      if (!panel) return;
      const cards = Array.from(panel.querySelectorAll("[data-rw-card]"));
      if (
        cards.length >= 2 &&
        cards.every((c) => c.classList.contains("is-added"))
      ) {
        panel.classList.add("is-complete");
        const msg = panel.querySelector("[data-rw-msg]");
        if (msg) msg.textContent = "";
      }
    }
  }

  customElements.define("runway-section", RunwaySection);
}

const Shop = () => {
  const dispatch = useDispatch();
  const bagApiRef = useRef(null);

  bagApiRef.current = {
    add(items) {
      items.forEach(({ id }) => {
        const hit = byVariant.get(id);
        if (!hit) return;
        const { product, variant } = hit;
        dispatch(
          addItem({
            id: product.id,
            seller: product.vendor,
            name: product.name,
            img: product.image,
            price: product.price,
            size: variant.o[0],
            color: "",
          }),
        );
      });
      dispatch(
        addToast({
          type: "success",
          message:
            items.length > 1 ? "Look added to your cart" : "Added to your cart",
        }),
      );
    },
  };

  useEffect(() => {
    registerRunwayElement(() => bagApiRef.current);

    const params = new URLSearchParams(window.location.search);
    const itemId = params.get("item");
    if (!itemId) return;

    const lookIndex = LOOKS.findIndex((l) => l.pieces.includes(itemId));
    if (lookIndex === -1) return;

    const pinNumber = LOOKS[lookIndex].pieces.indexOf(itemId) + 1;
    const el = document.getElementById(`Runway-${SECTION_ID}`);
    if (!el) return;

    const t = setTimeout(() => {
      el.engage?.();
      el.go?.(lookIndex);
      el.hot?.(pinNumber, true);
    }, 150);

    return () => clearTimeout(t);
  }, []);

  return (
    <div className="rw-page-wrap">
      <main>
        <runway-section
          id={`Runway-${SECTION_ID}`}
          className="rw rw--add-icon rw--popup rw--list has-dividers has-border"
          data-feel="balanced"
          data-blur="true"
          data-mblur="true"
          data-style="ring"
          data-mstyle="classic"
          data-fit="true"
          data-height-mode="original"
          data-height-vh="100"
          data-mheight-mode="custom"
          data-mheight-vh="109"
          data-reflect="false"
          data-autoplay="true"
          data-speed="5000"
          data-after-add="stay"
          data-bundle-code=""
          data-msg-choose="Pick a size for: [items]"
          data-msg-error="Couldn’t add to bag. Please try again."
          data-msg-soldout="Sold out"
          style={{
            "--rw-c-stage": "#ffffff",
            "--rw-c-panel": "#ffffff",
            "--rw-c-text": "#151413",
            "--rw-c-muted": "#66625c",
            "--rw-c-accent": "#0e0e0e",
            "--rw-c-on-accent": "#ffffff",
            "--rw-c-line": "#c8c8c8",
            "--rw-hf": "var(--font-heading--family, inherit)",
            "--rw-hw": "400",
            "--rw-h-d": "46px",
            "--rw-h-m": "24px",
            "--rw-sub-d": "12px",
            "--rw-sub-m": "12px",
            "--rw-label-d": "10px",
            "--rw-label-m": "9px",
            "--rw-chip-d": "17px",
            "--rw-chip-m": "18px",
            "--rw-ph-d": "18px",
            "--rw-ph-m": "16px",
            "--rw-pt-size-d": "13px",
            "--rw-pt-size-m": "12px",
            "--rw-price-d": "12px",
            "--rw-price-m": "12px",
            "--rw-opt-d": "11px",
            "--rw-opt-m": "11px",
            "--rw-total-d": "16px",
            "--rw-total-m": "16px",
            "--rw-thumb-d": "92px",
            "--rw-thumb-m": "62px",
            "--rw-panel-w": "380px",
            "--rw-panel-pad-d": "32px",
            "--rw-speed": "5s",
          }}
        >
          <div className="rw__sticky">
            <div className="rw__grid">
              <div className="rw__left">
                <div className="rw__head">
                  <div className="rw__intro">
                    <h2 className="rw__title">Try the Look.</h2>
                    <p className="rw__sub">
                      Six looks, styled head to toe. Tap a pin to see the piece.
                    </p>
                  </div>
                  <span
                    className="rw__sr"
                    aria-live="polite"
                    aria-atomic="true"
                    data-rw-live=""
                  ></span>
                </div>

                <div
                  className="rw__stage"
                  data-rw-stage=""
                  tabIndex={0}
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Try the Look. — use arrow keys or swipe to change look"
                >
                  <div className="rw__actors" data-rw-actors="">
                    {LOOKS.map((look, i) => (
                      <div
                        className="rw__model"
                        data-rw-model=""
                        data-index={i}
                        aria-hidden="true"
                        key={`m-${i}`}
                      >
                        <span className="rw__shadow"></span>
                        <div
                          className="rw__figure"
                          style={{ "--rw-ar": "0.5625" }}
                        >
                          <div className="rw__art">
                            <img
                              src={look.img640}
                              srcSet={`${look.img640} 640w, ${look.img1080} 1080w`}
                              sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"
                              loading="eager"
                              decoding="async"
                              width="1100"
                              height="1956"
                              draggable="false"
                              data-model-image=""
                              alt={look.name}
                            />
                            <button
                              className="rw__hit"
                              data-rw-go={i}
                              aria-label={`Look ${i + 1}: ${look.name}`}
                              tabIndex={-1}
                            ></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rw__heroes" data-rw-heroes="">
                    {LOOKS.map((look, i) => (
                      <div
                        className={`rw__hero${i === 0 ? " is-on" : ""}`}
                        data-rw-hero=""
                        data-index={i}
                        data-name={look.name}
                        data-label={`Look ${i + 1}: ${look.name}`}
                        data-probe={look.img640}
                        key={`h-${i}`}
                      >
                        <div className="rw__morph">
                          <span className="rw__shadow"></span>
                          <div
                            className="rw__figure"
                            style={{ "--rw-ar": "0.5625" }}
                          >
                            <div className="rw__art">
                              <img
                                src={look.img640}
                                srcSet={`${look.img640} 640w, ${look.img1080} 1080w`}
                                sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"
                                loading="eager"
                                decoding="async"
                                width="1100"
                                height="1956"
                                draggable="false"
                                data-model-image=""
                                alt={look.name}
                              />
                              <button
                                className="rw__zoom"
                                data-rw-zoom=""
                                aria-label={`View look: ${look.name}`}
                                tabIndex={i === 0 ? 0 : -1}
                              ></button>
                              <div className="rw__pins">
                                {look.pins.map((p) => (
                                  <button
                                    key={p.n}
                                    className="rw__pin"
                                    data-rw-pin={p.n}
                                    data-tip={p.name}
                                    style={{
                                      left: `${p.x}%`,
                                      top: `${p.y}%`,
                                      "--pi": p.n,
                                    }}
                                    aria-label={`${p.n}: ${p.name}`}
                                    tabIndex={-1}
                                  >
                                    <span className="rw__pin-dot">{p.n}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <span className="rw__sweep"></span>
                  <span className="rw__cursor" data-rw-cursor="">
                    <span className="rw__cursor-in">
                      <span className="rw__cursor-label rw__cursor-drag">
                        Drag
                      </span>
                      <span className="rw__cursor-label rw__cursor-view">
                        View
                      </span>
                    </span>
                  </span>
                  <span className="rw__walk">
                    <span className="rw__walk-line"></span>
                  </span>
                </div>

                <div className="rw__controls">
                  <button
                    className="rw__icon"
                    data-rw-prev=""
                    aria-label="Previous look"
                  >
                    <svg
                      width="26"
                      height="14"
                      viewBox="0 0 26 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M25 7H1M7 1L1 7l6 6" />
                    </svg>
                  </button>
                  <div className="rw__ticks">
                    {LOOKS.map((look, i) => (
                      <button
                        key={`t-${i}`}
                        className="rw__tick"
                        data-rw-tick={i}
                        aria-current={i === 0 ? "true" : "false"}
                        aria-label={`Look ${i + 1}: ${look.name}`}
                      >
                        <span className="rw__tick-bar"></span>
                        <span className="rw__tick-label">
                          0{i + 1}
                          <span className="rw__tick-name">
                            &nbsp;&nbsp;{look.name}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                  <button
                    className="rw__icon rw__auto"
                    data-rw-auto=""
                    aria-pressed="false"
                    aria-label="Autoplay"
                  >
                    <svg
                      className="rw__ico-play"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M7 4.5v15l12.5-7.5z" />
                    </svg>
                    <svg
                      className="rw__ico-pause"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" />
                    </svg>
                  </button>
                  <button
                    className="rw__icon"
                    data-rw-next=""
                    aria-label="Next look"
                  >
                    <svg
                      width="26"
                      height="14"
                      viewBox="0 0 26 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 7h24M19 1l6 6-6 6" />
                    </svg>
                  </button>
                </div>

                <div
                  className="rw__lb"
                  data-rw-lb=""
                  data-word="Look"
                  role="region"
                  aria-label="View look"
                  aria-hidden="true"
                >
                  <div className="rw__lb-stage" data-rw-lb-stage=""></div>
                  <div className="rw__lb-top">
                    <p className="rw__lb-cap">
                      <span
                        className="rw__lb-kicker"
                        data-rw-lb-kicker=""
                      ></span>
                      <span className="rw__lb-name" data-rw-lb-name=""></span>
                    </p>
                    <button
                      className="rw__lb-close"
                      data-rw-zoom-close=""
                      aria-label="Close"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M5 5l14 14M19 5L5 19" />
                      </svg>
                    </button>
                  </div>
                  <p className="rw__lb-hint">Tap a dot to shop the piece</p>
                </div>
              </div>

              <div className="rw__panel has-rule">
                <div className="rw__panel-inner">
                  <div className="rw__panel-head">
                    <h3 className="rw__panel-title">In this look</h3>
                    <span className="rw__label" data-rw-pieces="">
                      3 pieces
                    </span>
                  </div>

                  {LOOKS.map((look, i) => (
                    <div
                      key={`p-${i}`}
                      className={`rw__look-panel${i === 0 ? " is-in" : ""}`}
                      data-rw-panel={i}
                      hidden={i !== 0}
                    >
                      <div className="rw__mhead">
                        <span className="rw__mhead-title">{look.name}</span>
                        <span className="rw__label">3 pieces</span>
                      </div>
                      {(() => {
                        const bundleTotal = look.pieces.reduce(
                          (sum, pid) => sum + (Number(byId[pid]?.price) || 0),
                          0,
                        );
                        const bundleDiscounted = Math.round(bundleTotal * 0.9);

                        return (
                          <>
                            <ul className="rw__items" role="list">
                              {look.pieces.map((pid, idx) => {
                                const prod = byId[pid];
                                const n = idx + 1;
                                const tag = look.tags[idx];
                                const pickerId = `Picker-${SECTION_ID}-look_${LOOK_KEYS[i]}-${n}`;
                                const radioName = `Opt-${SECTION_ID}-look_${LOOK_KEYS[i]}-${n}-1`;
                                return (
                                  <li
                                    key={`${i}-${n}`}
                                    className="rw__item"
                                    data-rw-card={n}
                                    style={{ "--i": n }}
                                    data-title={prod.name}
                                  >
                                    {tag && (
                                      <span className="rw__tag">
                                        <span className="rw__tag-text">
                                          {tag}
                                        </span>
                                      </span>
                                    )}
                                    <a
                                      className="rw__media"
                                      href={prod.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      tabIndex={-1}
                                      aria-hidden="true"
                                    >
                                      <img
                                        src={prod.image}
                                        width="400"
                                        height={prod.natH}
                                        loading="lazy"
                                        decoding="async"
                                        alt=""
                                      />
                                      <span className="rw__num">{n}</span>
                                    </a>
                                    <div className="rw__info">
                                      <span className="rw__type">
                                        {prod.vendor}
                                      </span>
                                      <a
                                        className="rw__name"
                                        href={prod.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                      >
                                        {prod.name}
                                      </a>
                                      <span className="rw__price">
                                        <span>{money(prod.price)}</span>
                                      </span>
                                    </div>
                                    <button
                                      type="button"
                                      className="rw__add"
                                      data-rw-add=""
                                      aria-expanded="false"
                                      aria-controls={pickerId}
                                      aria-label={`Add to bag: ${prod.name}`}
                                      data-added-label={`Added to bag: ${prod.name}`}
                                    >
                                      <svg
                                        className="rw__ico-plus"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.3"
                                      >
                                        <path d="M12 4v16M4 12h16" />
                                      </svg>
                                      <svg
                                        className="rw__ico-check"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                      >
                                        <path d="M4.5 12.5l5 5L19.5 7" />
                                      </svg>
                                      <svg
                                        className="rw__ico-spin"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                      >
                                        <path d="M12 3a9 9 0 1 1-9 9" />
                                      </svg>
                                    </button>

                                    <div
                                      id={pickerId}
                                      className="rw__picker"
                                      data-rw-picker=""
                                      hidden
                                    >
                                      <div className="rw__picker-head">
                                        <img
                                          src={prod.image}
                                          width="160"
                                          height={prod.mH}
                                          alt=""
                                        />
                                        <div>
                                          <div className="rw__name">
                                            {prod.name}
                                          </div>
                                          <div
                                            className="rw__price"
                                            style={{ color: "var(--rw-muted)" }}
                                          >
                                            {money(prod.price)}
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          className="rw__picker-close"
                                          data-rw-pick-close=""
                                          aria-label="Close"
                                        >
                                          ×
                                        </button>
                                      </div>
                                      <script
                                        type="application/json"
                                        data-rw-variants=""
                                      >
                                        {JSON.stringify(prod.variants)}
                                      </script>
                                      <fieldset className="rw__opt">
                                        <legend className="rw__opt-name">
                                          {prod.legend}
                                        </legend>
                                        <div className="rw__pills">
                                          {prod.sizes.map((val, vi) => (
                                            <label
                                              className="rw__pill"
                                              key={val}
                                            >
                                              <input
                                                type="radio"
                                                name={radioName}
                                                value={val}
                                                defaultChecked={vi === 0}
                                                data-rw-option="0"
                                              />
                                              <span className="rw__pill-label">
                                                {val}
                                              </span>
                                            </label>
                                          ))}
                                        </div>
                                      </fieldset>
                                      <button
                                        type="button"
                                        className="rw__confirm"
                                        data-rw-confirm=""
                                        style={{
                                          color: "#ffffff",
                                          backgroundColor: "#151413",
                                        }}
                                      >
                                        <span
                                          data-rw-confirm-label=""
                                          data-add="Add to bag"
                                        >
                                          Add to bag
                                        </span>
                                        <span className="rw__sr">
                                          {" "}
                                          — {prod.name}
                                        </span>
                                      </button>
                                    </div>
                                  </li>
                                );
                              })}
                            </ul>

                            <div className="rw__bundle has-rule">
                              <p
                                className="rw__msg"
                                data-rw-msg=""
                                role="status"
                                aria-live="polite"
                              ></p>
                              <div className="rw__bundle-row">
                                <div className="rw__bundle-copy">
                                  <span className="rw__bundle-title">
                                    Complete the look
                                  </span>
                                  <span className="rw__bundle-note">
                                    Bundle all {look.pieces.length} and save 10%
                                  </span>
                                </div>
                                <div className="rw__bundle-price">
                                  <s>{money(bundleTotal)}</s>
                                  <strong>{money(bundleDiscounted)}</strong>
                                </div>
                              </div>
                              <button
                                type="button"
                                className="rw__cta"
                                data-rw-all=""
                                style={{
                                  color: "#ffffff",
                                  backgroundColor: "#151413",
                                }}
                              >
                                <span className="rw__cta-add">
                                  Add full look to bag
                                </span>
                                <span className="rw__cta-m">
                                  Add full look — {money(bundleDiscounted)}
                                </span>
                                <span className="rw__cta-done">
                                  Full look in your bag
                                </span>
                                <svg
                                  className="rw__cta-arrow"
                                  width="22"
                                  height="12"
                                  viewBox="0 0 26 14"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.4"
                                >
                                  <path d="M1 7h24M19 1l6 6-6 6" />
                                </svg>
                                <svg
                                  className="rw__cta-spin"
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                >
                                  <path d="M12 3a9 9 0 1 1-9 9" />
                                </svg>
                              </button>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </runway-section>
      </main>
    </div>
  );
};

export default Shop;
