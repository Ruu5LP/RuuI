import { playMotion } from "../src/index.js";

for (const button of document.querySelectorAll("[data-play]")) {
  button.addEventListener("click", () => {
    const card = button.closest("[data-card]");
    const sample = card && card.querySelector(".shape");
    if (sample) playMotion(sample, button.dataset.play);
  });
}

const duration = document.querySelector("#duration");
const durationValue = document.querySelector("#duration-value");

duration.addEventListener("input", () => {
  document.documentElement.style.setProperty("--poko-duration", duration.value + "ms");
  durationValue.value = duration.value + " ms";
  durationValue.textContent = duration.value + " ms";
});

const copyButton = document.querySelector("#copy-example");
const copyStatus = document.querySelector("#copy-status");
const example = 'import { playMotion } from "poko-motion";\n' +
  'import "poko-motion/poko-motion.css";\n\n' +
  'button.addEventListener("click", () => {\n' +
  '  playMotion(badge, "jelly");\n' +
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

