import { drawFrame } from "./drawing.js";

function sceneCSS(scene) {
  const sheet = document.createElement("canvas");
  sheet.width = 320 * 8;
  sheet.height = 256 * 8;
  const ctx = sheet.getContext("2d");
  for (let k = 0; k < 64; k++) {
    ctx.setTransform(1.6, 0, 0, 1.6, (k % 8) * 320, Math.floor(k / 8) * 256);
    drawFrame(ctx, scene, k / 64);
  }
  const id = `ruui-${String(scene.id).padStart(3, "0")}`;
  const image = sheet.toDataURL("image/webp", 0.94);
  const markup = `<div class="${id}"></div>`;
  const css = `/* ${scene.label} · ${markup} */
.${id} {
  display: block;
  width: min(100%, 320px);
  aspect-ratio: 5 / 4;
  background: url("${image}") 0 0 / 800% 800% no-repeat;
  animation: ${id}-x ${scene.period / 8}ms steps(8) infinite,
             ${id}-y ${scene.period}ms steps(8) infinite;
}
@keyframes ${id}-x { to { background-position-x: 114.285714%; } }
@keyframes ${id}-y { to { background-position-y: 114.285714%; } }
@media (prefers-reduced-motion: reduce) {
  .${id} { animation: none; }
}`;
  return { css, markup };
}
let noticeTimer;
export async function copyScene(scene) {
  const { css, markup } = sceneCSS(scene);
  try {
    await navigator.clipboard.writeText(css);
    const notice = document.querySelector("output");
    notice.textContent = `CSSをコピーしました　${markup}`;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => (notice.textContent = ""), 5000);
  } catch {
    const dialog = document.querySelector("dialog"),
      field = dialog.querySelector("textarea");
    field.value = css;
    dialog.showModal();
    field.focus();
    field.select();
  }
}
