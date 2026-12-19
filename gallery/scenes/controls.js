export default {
  name: "Controls",
  note: "slide to 100%",
  scenes: [
    {
      id: 1,
      label: "音量スライダー",
      period: 4200,
      draw({ c, t, tau, sin, ink, light, white, box, path, at, peng, wave }) {
        const p = wave(),
          x = 37 + 126 * p;
        box(25, 87, 150, 10, 5, white);
        box(25, 87, x - 25, 10, 5, light);
        peng(x, 90, 0.8, 0.18 * sin(t * tau));
        at(x, 47, 0, 1, () => {
          box(-21, -12, 42, 22, 8, ink);
          path("M-5 9H5L0 15Z", ink);
          c.fillStyle = white;
          c.font = "bold 12px system-ui";
          c.textAlign = "center";
          c.fillText(`${Math.round(p * 100)}%`, 0, 4);
        });
      },
    },
    {
      id: 2,
      label: "チェック",
      period: 4500,
      draw({ c, sin, ink, fog, white, box, path, peng, pulse, lines }) {
        const p = pulse(0.16, 0.32, 0.68, 0.84);
        box(25, 52, 150, 58, 15, white);
        lines(87, 72, 70);
        box(37, 62, 38, 38, 10, p > 0.5 ? ink : fog);
        c.save();
        c.globalAlpha = p;
        path("M46 81l7 7 13 -15", white, 4);
        c.restore();
        peng(56 + 79 * p, 80 - 44 * sin(Math.PI * p) - 39 * p, 0.65, -0.25 * p);
      },
    },
    {
      id: 3,
      label: "切り替え",
      period: 5400,
      draw({ t, tau, sin, fog, white, box, peng, boo, pulse }) {
        const p = pulse(0.09, 0.42, 0.61, 0.94);
        box(21, 54, 158, 55, 17, fog);
        box(25 + 75 * p, 58, 75, 47, 14, white);
        peng(62 + 75 * p, 82, 0.69, 0.2 * sin(t * tau));
        boo(137 - 75 * p, 81 - 38 * sin(Math.PI * p), 0.62);
      },
    },
    {
      id: 4,
      label: "音量",
      period: 3700,
      draw({ t, tau, sin, ink, light, fog, box, path, boo, wave }) {
        const p = wave();
        path("M25 73H36L51 59V105L36 91H25Z", ink);
        for (let i = 0; i < 6; i++) {
          const height = 16 + i * 8;
          box(65 + 17 * i, 110 - height, 12, height, 5, i <= 5 * p ? light : fog);
        }
        boo(71 + 85 * p, 77 - 40 * p, 0.62, 0.18 * sin(t * tau));
      },
    },
    {
      id: 14,
      label: "スイッチ",
      period: 2800,
      draw({ tau, sin, light, fog, box, peng, boo, pulse }) {
        const p = pulse(0.1, 0.39, 0.65, 0.96);
        box(30, 61, 140, 52, 26, p > 0.5 ? light : fog);
        peng(58 + 84 * p, 85 - 27 * sin(p * Math.PI), 0.78, p * tau);
        boo(142 - 84 * p, 86, 0.68, -p * tau);
      },
    },
    {
      id: 19,
      label: "数量変更",
      period: 3600,
      draw({ t, tau, sin, fog, white, oval, box, peng, pulse, glyph }) {
        const p = pulse(0.14, 0.24, 0.62, 0.72);
        box(25, 69, 150, 46, 23, white);
        for (const k of [-1, 1]) {
          const x = 100 + k * 52;
          oval(x, 92, 17, 17, fog);
          glyph(k > 0 ? "+" : "−", x, 91, 19);
        }
        glyph(1 + Math.round(p), 100, 92, 21);
        peng(152 - 104 * pulse(0.24, 0.58, 0.72, 0.99), 54 - 25 * Math.abs(sin(t * tau * 2)), 0.66);
      },
    },
    {
      id: 29,
      label: "明るさ",
      period: 4100,
      draw({ c, t, tau, ink, light, white, box, at, peng, wave }) {
        const p = wave();
        box(68, 17, 64, 126, 32, ink);
        c.clip();
        box(68, 126 - 94 * p, 64, 120, 0, white);
        for (let i = 0; i < 8; i++)
          at(100, 126 - 94 * p, (i * tau) / 8 + t * tau, 1, () => box(-1, -24, 2, 5, 1, light));
        peng(100, 126 - 94 * p, 0.57);
      },
    },
    {
      id: 31,
      label: "テーマ変更",
      period: 4200,
      draw({ c, t, tau, sin, fog, white, dark, oval, box, star, peng, boo, pulse }) {
        const p = pulse(0.13, 0.38, 0.62, 0.88);
        box(27, 34, 146, 92, 13, white);
        c.clip();
        peng(100, 80, 1.1);
        oval(51, 55, 9, 9, fog);
        c.beginPath();
        c.rect(173 - 146 * p, 34, 148, 92);
        c.clip();
        box(27, 34, 146, 92, 13, dark);
        boo(100, 80 + 6 * sin(t * tau), 1.1);
        star(62, 62, 0.8);
        star(143, 99, 0.55);
      },
    },
  ],
};
