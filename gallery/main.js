import { groups } from "./catalog.js";
import { drawFrame } from "./drawing.js";
import { copyScene } from "./export.js";

const canvases = [];
const filters = document.querySelector(".filters");
const indexToggle = document.querySelector(".index-toggle");
const notebook = document.querySelector(".notebook");
indexToggle.onclick = () => {
  indexToggle.ariaExpanded = String(indexToggle.ariaExpanded !== "true");
};
const cards = [];
let selected = -1;
function selectGroup(id) {
  selected = id;
  indexToggle.querySelector("span").textContent = groups[id]?.name ?? "すべて";
  cards.forEach((card, i) => {
    card.hidden = id !== -1 && i !== id;
  });
  Array.from(filters.children).forEach((b, i) => {
    b.setAttribute("aria-pressed", String(id === i - 1));
  });
  sync();
}
function switchGroup(id) {
  const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  selectGroup(id);
  indexToggle.ariaExpanded = "false";
  if (indexToggle.offsetWidth) indexToggle.focus({ preventScroll: true });
  if (notebook.getBoundingClientRect().top < 0) {
    notebook.scrollIntoView({ block: "start", behavior: animate ? "smooth" : "instant" });
  }
  if (!animate) return;
  const targets = notebook.querySelectorAll("article:not([hidden]) figure");
  targets.forEach((item, i) => {
    for (const animation of item.getAnimations()) animation.cancel();
    item.animate(
      [
        { opacity: 0, translate: "0 13px", rotate: i % 2 ? "1.6deg" : "-1.6deg" },
        { opacity: 1, translate: "0 -2px", rotate: "0deg", offset: 0.74 },
        { opacity: 1, translate: "0 0", rotate: "0deg" },
      ],
      { duration: 390, delay: Math.min(i, 5) * 42, easing: "ease-out", fill: "backwards" },
    );
  });
}
function addFilter(name, id) {
  const filter = document.createElement("button");
  const number = document.createElement("span");
  number.setAttribute("aria-hidden", "true");
  number.textContent = id < 0 ? "✳" : String(id + 1).padStart(2, "0");
  number.insertAdjacentHTML(
    "beforeend",
    '<svg viewBox="0 0 34 28"><path pathLength="1" d="M26 4C14 -1 0 8 2 17S19 29 28 21S31 1 16 5"/></svg>',
  );
  const label = document.createElement("span");
  label.textContent = name;
  filter.append(number, label);
  filter.onclick = () => switchGroup(id);
  filters.append(filter);
}
addFilter("すべて", -1);
for (const [i, { name, note, scenes }] of groups.entries()) {
  addFilter(name, i);
  const card = document.createElement("article");
  cards.push(card);
  card.innerHTML =
    "<em>" +
    String(i + 1).padStart(2, "0") +
    "</em><h2><button>" +
    name +
    "</button></h2><section></section>";
  card.querySelector("button").onclick = () => {
    switchGroup(selected === i ? -1 : i);
  };
  const memo = document.createElement("aside");
  memo.innerHTML =
    '<svg viewBox="0 0 50 30" aria-hidden="true"><path d="M47 5Q20 1 5 26M6 15L4 27L17 23"/></svg>' +
    note;
  if (note) card.querySelector("h2").after(memo);
  document.querySelector("main").append(card);
  for (const scene of scenes) {
    const number = scene.id;
    const el = document.createElement("canvas");
    el.width = 600;
    el.height = 480;
    el.setAttribute("aria-label", scene.label);
    const figure = document.createElement("figure");
    const caption = document.createElement("figcaption");
    caption.innerHTML = `No.${String(number).padStart(3, "0")}<span>${scene.label}</span>`;
    const copy = document.createElement("button");
    copy.className = "copy";
    copy.title = copy.ariaLabel = `${scene.label}のCSSをコピー（画像埋め込み）`;
    copy.innerHTML =
      '<svg viewBox="0 0 18 18" aria-hidden="true"><rect x="6" y="6" width="10" height="10" rx="2"/><path d="M3 12H2V2H12V3"/></svg>CSS';
    copy.onclick = () => copyScene(scene);
    caption.append(copy);
    figure.append(el, caption);
    card.querySelector("section").append(figure);
    canvases.push({ ctx: el.getContext("2d"), scene, card });
  }
}
const button = document.querySelector("nav button");
let frame,
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  elapsed = 1350,
  last = performance.now();
function render(now) {
  if (!paused) elapsed += now - last;
  last = now;
  for (const { ctx, scene, card } of canvases) {
    if (card.hidden) continue;
    ctx.setTransform(3, 0, 0, 3, 0, 0);
    drawFrame(ctx, scene, (elapsed / scene.period + (scene.id - 1) * 0.137) % 1);
  }
  if (!paused) frame = requestAnimationFrame(render);
}
function sync() {
  cancelAnimationFrame(frame);
  button.textContent = paused ? "▶ 再生" : "Ⅱ 一時停止";
  last = performance.now();
  render(last);
}
button.onclick = () => {
  paused = !paused;
  sync();
};
selectGroup(-1);
