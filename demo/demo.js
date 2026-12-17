import { playMotion } from "../src/index.js";

for (const [index, card] of document.querySelectorAll("[data-card]").entries()) {
  const sample = card.querySelector("[data-motion-target]");
  if (!sample) continue;

  sample.style.setProperty("--poko-delay", `${index * 180}ms`);
  sample.classList.add("poko-loop");
  playMotion(sample, card.dataset.card);
}

for (const toggle of document.querySelectorAll("[data-switch]")) {
  toggle.addEventListener("click", () => {
    const isOn = toggle.classList.toggle("is-on");
    toggle.setAttribute("aria-checked", String(isOn));

    const stateLabel = toggle.closest(".tile-toggle")?.querySelector(".tile-caption");
    if (stateLabel) stateLabel.textContent = isOn ? "ON" : "OFF";

    if (toggle.matches(".big-switch")) playMotion(toggle, "jelly");
  });
}

const duration = document.querySelector("#duration");
const durationValue = document.querySelector("#duration-value");

duration.addEventListener("input", () => {
  document.documentElement.style.setProperty("--poko-duration", duration.value + "ms");
  durationValue.value = duration.value + " ms";
  durationValue.textContent = duration.value + " ms";
});

const motionToggle = document.querySelector("#toggle-motion");
motionToggle.addEventListener("click", () => {
  const isPaused = motionToggle.getAttribute("aria-pressed") !== "true";
  motionToggle.setAttribute("aria-pressed", String(isPaused));
  document.querySelector("#top").classList.toggle("is-paused", isPaused);
  motionToggle.querySelector("[aria-hidden]").textContent = isPaused ? "▶" : "Ⅱ";
  motionToggle.querySelector(".pause-label").textContent = isPaused ? "再開" : "一時停止";
});

const copyButton = document.querySelector("#copy-example");
const copyStatus = document.querySelector("#copy-status");
const example = 'import { playMotion } from "poko-motion";\n' +
  'import "poko-motion/poko-motion.css";\n\n' +
  '// Add a little wiggle to a notification icon.\n' +
  'button.addEventListener("click", () => {\n' +
  '  playMotion(notice, "wiggle");\n' +
  '});';

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(example);
    copyStatus.textContent = "Copied to clipboard";
    copyButton.textContent = "Copied";
  } catch {
    copyStatus.textContent = "Select the example above to copy it.";
  }
});

