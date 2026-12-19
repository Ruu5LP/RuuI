export default {
  name: "Forms",
  note: "fill me in",
  scenes: [
    {
      id: 7,
      label: "検索",
      period: 2750,
      draw({ t, tau, sin, ink, fog, white, oval, box, path, boo, wave, lines }) {
        const x = 59 + 73 * wave();
        box(18, 56, 164, 50, 25, white);
        lines(42, 72, 105);
        path(`M${x} 81l32 32`, ink, 8);
        oval(x, 79, 27, 27, ink);
        oval(x, 79, 23, 23, fog);
        boo(x, 78, 0.65, 0.17 * sin(t * tau));
      },
    },
    {
      id: 17,
      label: "暗証番号",
      period: 4000,
      draw({ tau, sin, ink, white, oval, box, peng, pulse }) {
        const p = pulse(0.06, 0.65, 0.82, 0.98) * 3;
        for (let i = 0; i < 4; i++) {
          const x = 43 + i * 38;
          box(x - 16, 72, 32, 45, 8, white);
          if (i <= p) oval(x, 94, 5, 5, ink);
        }
        peng(43 + 38 * p, 55 - 17 * Math.abs(sin(Math.PI * p)), 0.62, 0.18 * sin(p * tau));
      },
    },
    {
      id: 18,
      label: "プルダウン",
      period: 3800,
      draw({ c, ink, light, fog, white, box, path, at, boo, wave, pulse, lines }) {
        const p = pulse(0.1, 0.37, 0.69, 0.92);
        box(35, 29, 130, 34, 9, white);
        lines(47, 38, 56);
        at(145, 46, p * Math.PI, 1, () => path("M-6 -3L0 3L6 -3", ink, 3));
        c.beginPath();
        c.rect(35, 65, 130, 74 * p);
        c.clip();
        box(35, 66, 130, 72, 9, fog);
        for (let i = 0; i < 3; i++) box(48, 76 + i * 23, 48 + i * 12, 5, 3, light);
        boo(140, 82 + 39 * wave(), 0.52);
      },
    },
    {
      id: 20,
      label: "日付選択",
      period: 5100,
      draw({ t, sin, ink, light, white, oval, box, ease, peng, glyph }) {
        box(39, 21, 122, 118, 11, white);
        for (const x of [67, 133]) box(x, 15, 6, 18, 3, light);
        for (let i = 0; i < 12; i++)
          glyph(i + 1, 58 + (i % 4) * 28, 56 + Math.floor(i / 4) * 32, 12);
        const j = Math.floor(t * 6),
          n = [0, 2, 7, 10, 8, 5, 0],
          p = ease(t * 6 - j);
        const x = (i) => 58 + (i % 4) * 28,
          y = (i) => 56 + Math.floor(i / 4) * 32;
        oval(x(n[j]), y(n[j]), 15, 15, ink);
        glyph(n[j] + 1, x(n[j]), y(n[j]), 12, white);
        peng(
          x(n[j]) * (1 - p) + x(n[j + 1]) * p,
          y(n[j]) * (1 - p) + y(n[j + 1]) * p - 21 * sin(Math.PI * p),
          0.54,
        );
      },
    },
  ],
};
