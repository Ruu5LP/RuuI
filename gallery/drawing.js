const tau = Math.PI * 2,
  sin = Math.sin,
  cos = Math.cos;
const ink = "#77777d",
  light = "#ababaf",
  fog = "#d9d9dd",
  white = "#fff";
const papers = ["#f1f1f2", "#ededee", "#f4f4f5", "#e9e9eb"];
export function drawFrame(c, scene, t) {
  c.save();
  try {
    c.lineCap = "round";
    c.beginPath();
    c.rect(0, 0, 200, 160);
    c.clip();
    c.fillStyle = papers[(scene.id - 1) % papers.length];
    c.fillRect(0, 0, 200, 160);
    scene.draw(brush(c, t));
  } finally {
    c.restore();
  }
}
function brush(c, t) {
  function oval(x, y, w, h, color = ink) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, tau);
    c.fill();
  }
  function box(x, y, w, h, r = 5, color = fog) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function path(d, color = ink, width = 0) {
    const p = new Path2D(d);
    if (width) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke(p);
    } else {
      c.fillStyle = color;
      c.fill(p);
    }
  }
  function at(x, y, r, s, draw) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.scale(s, s);
    draw();
    c.restore();
  }
  function star(x, y, s) {
    at(x, y, t, s, () => path("M0 -10 Q1 -1 9 0 Q1 1 0 10 Q-1 1 -9 0 Q-1 -1 0 -10", white));
  }
  function ease(x) {
    x = Math.max(0, Math.min(1, x));
    return x * x * (3 - 2 * x);
  }
  function beat(a, b) {
    return ease((t - a) / (b - a));
  }
  const dark = "#555559";
  function eyes(color, sleep = false) {
    for (const x of [-9, 9]) {
      if (sleep || t < 0.035) box(x - 4, -5, 8, 2.6, 1.3, color);
      else oval(x, -5, 2.5, 4, color);
    }
  }
  function peng(x, y, s = 1, r = 0, sleep = false) {
    at(x, y, r, s, () => {
      const step = sleep ? 0 : sin(t * tau * 4);
      for (const k of [-1, 1])
        at(k * 25, 10, -k * (0.5 + step * 0.24), 1, () => oval(0, 0, 5, 12, ink));
      path("M-28 9 C-28 -36 28 -36 28 9 Q28 29 0 29 Q-28 29 -28 9", ink);
      path("M-17 26 C-16 6 16 6 17 26 Q0 30 -17 26", white);
      eyes(white, sleep);
      path("M-5 1 Q0 -2 5 1 L0 5Z", white);
    });
  }
  function boo(x, y, s = 1, r = 0) {
    at(x, y, r, s, () => {
      path(
        "M-24 18 V0 C-24 -34 24 -34 24 0 V18 Q24 27 16 22 Q9 16 4 22 Q0 26 -5 22 Q-11 16 -17 22 Q-24 26 -24 18",
        white,
      );
      eyes(ink);
    });
  }
  function wave() {
    return (1 - cos(t * tau)) / 2;
  }
  function pulse(a, b, d, e) {
    return beat(a, b) - beat(d, e);
  }
  function ring(x, y, r, end, color, width = 5) {
    c.beginPath();
    c.arc(x, y, r, -Math.PI / 2, end * tau - Math.PI / 2);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function lines(x, y, w) {
    box(x, y, w, 6, 3, light);
    box(x, y + 13, w * 0.64, 5, 3, fog);
  }

  function glyph(text, x, y, size = 15, color = ink) {
    c.font = `bold ${size}px system-ui`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = color;
    c.fillText(text, x, y);
  }

  return {
    c,
    t,
    tau,
    sin,
    cos,
    ink,
    light,
    fog,
    white,
    dark,
    oval,
    box,
    path,
    at,
    star,
    ease,
    beat,
    eyes,
    peng,
    boo,
    wave,
    pulse,
    ring,
    lines,
    glyph,
  };
}
