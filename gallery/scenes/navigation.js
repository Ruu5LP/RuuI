export default {
  name: "Navigation",
  note: "this way!",
  scenes: [
    {
      id: 11,
      label: "ページ送り",
      period: 3700,
      draw({ t, tau, sin, ink, fog, box, peng, wave }) {
        const p = wave() * 3;
        for (let i = 0; i < 4; i++) {
          const s = Math.max(0, 1 - Math.abs(i - p)),
            x = 46 + 36 * i;
          box(x - 5 - 9 * s, 107, 10 + 18 * s, 9, 5, s > 0.5 ? ink : fog);
        }
        peng(46 + 36 * p, 82 - 28 * Math.abs(sin(p * Math.PI)), 0.77, 0.25 * sin(t * tau));
      },
    },
    {
      id: 16,
      label: "スライドパネル",
      period: 4200,
      draw({ c, fog, white, box, peng, boo, pulse }) {
        const p = pulse(0.11, 0.35, 0.66, 0.92);
        box(22, 39, 156, 92, 13, fog);
        c.clip();
        boo(130, 84, 0.96, 0.18);
        box(22 + 151 * p, 39, 156, 92, 12, white);
        peng(91 + 151 * p, 97, 0.92, -0.11);
        box(158 + 151 * p, 70, 6, 31, 3, fog);
      },
    },
    {
      id: 25,
      label: "タブ移動",
      period: 4200,
      draw({ sin, ink, fog, white, box, peng, wave, lines }) {
        const p = wave() * 2;
        box(23, 43, 154, 79, 10, white);
        for (let i = 0; i < 3; i++) box(34 + 48 * i, 57, 35, 5, 3, fog);
        box(33 + 48 * p, 69, 37, 4, 2, ink);
        peng(51 + 48 * p, 51 - 15 * Math.abs(sin(Math.PI * p)), 0.6);
        lines(39, 87, 115);
      },
    },
    {
      id: 26,
      label: "スクロール",
      period: 4800,
      draw({ c, t, tau, sin, fog, white, box, peng, wave, lines }) {
        box(36, 20, 128, 120, 13, white);
        c.clip();
        const p = wave();
        for (let i = 0; i < 6; i++) lines(48, 34 + i * 40 - p * 110, 70 + (i % 2) * 12);
        box(137, 26, 21, 108, 10, fog);
        peng(147, 42 + 76 * p, 0.49, 0.2 * sin(t * tau));
      },
    },
    {
      id: 27,
      label: "ホームに戻る",
      period: 3900,
      draw({ t, tau, sin, ink, light, fog, box, path, boo, pulse }) {
        const p = pulse(0.14, 0.46, 0.61, 0.98);
        path("M55 71L100 31L145 71V126H55Z", fog);
        path("M44 77L100 27L156 77", ink, 7);
        box(79, 77, 42, 49, 6, light);
        boo(33 + 67 * p, 105 - 32 * sin(Math.PI * p), 0.7, 0.25 * sin(t * tau));
      },
    },
    {
      id: 28,
      label: "地図ピン",
      period: 4700,
      draw({ c, sin, ink, light, fog, white, oval, box, path, at, boo, pulse }) {
        box(22, 24, 156, 112, 12, fog);
        c.clip();
        path("M14 62L190 112M41 152L133 10M138 159L106 69", white, 10);
        const p = pulse(0.11, 0.45, 0.65, 0.94);
        at(63 + 70 * p, 100 + 13 * p, 0, 1, () => {
          oval(0, 0, 14, 4, light);
          at(0, -29 - 27 * sin(Math.PI * p), 0, 1, () => {
            path("M0 29Q-43 -16 0 -22Q43 -16 0 29", ink);
            boo(0, -4, 0.54);
          });
        });
      },
    },
  ],
};
