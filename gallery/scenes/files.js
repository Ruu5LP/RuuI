export default {
  name: "Files",
  note: "peek inside",
  scenes: [
    {
      id: 10,
      label: "ダウンロード",
      period: 4100,
      draw({ c, tau, sin, cos, ink, light, white, path, beat, boo, pulse, ring }) {
        const p = beat(0.12, 0.68),
          q = pulse(0.58, 0.71, 0.82, 0.99);
        ring(100, 80, 49, 1, white, 8);
        ring(100, 80, 49, p, light, 8);
        c.globalAlpha = 1 - q;
        path("M100 48V91M85 78L100 93L115 78M80 107H120", ink, 5);
        c.globalAlpha = q;
        path("M80 80l14 14 26 -29", ink, 6);
        c.globalAlpha = 1;
        boo(100 + 49 * sin(p * tau), 80 - 49 * cos(p * tau), 0.54);
      },
    },
    {
      id: 21,
      label: "フォルダー",
      period: 3400,
      draw({ t, tau, sin, light, fog, white, box, peng, boo, pulse }) {
        box(39, 49, 59, 36, 9, light);
        box(39, 59, 122, 69, 9, light);
        const p = pulse(0.08, 0.38, 0.61, 0.93);
        boo(113, 99 - 58 * p, 0.93, 0.17 * sin(t * tau));
        peng(78, 103 - 34 * p, 0.74, -0.16);
        box(34, 71 + 17 * p, 132, 60 - 17 * p, 10, fog);
        box(81, 84 + 17 * p, 38, 5, 3, white);
      },
    },
    {
      id: 22,
      label: "複製",
      period: 3900,
      draw({ fog, white, box, at, peng, pulse, lines }) {
        const p = pulse(0.14, 0.48, 0.7, 0.98);
        for (const k of [-1, 1])
          at(100 + k * 36 * p, 80 + k * 9 * p, k * 0.14 * p, 1, () => {
            box(-32, -44, 64, 88, 6, white);
            box(-25, -37, 50, 50, 4, fog);
            peng(0, -13, 0.75, k * p * 0.18);
            lines(-23, 20, 43);
          });
      },
    },
    {
      id: 23,
      label: "ゴミ箱",
      period: 3200,
      draw({ t, tau, sin, ink, light, fog, box, at, boo, pulse }) {
        const p = pulse(0.1, 0.27, 0.72, 0.94);
        box(67, 75, 66, 60, 10, light);
        for (const x of [84, 100, 116]) box(x, 86, 4, 33, 2, fog);
        if (p > 0.01) boo(100, 99 - 47 * p, 0.81 * p, 0.2 * sin(t * tau));
        box(67, 75, 66, 10, 3, light);
        at(135, 73, 0.89 * p, 1, () => {
          box(-75, -7, 80, 9, 4, ink);
          box(-48, -15, 25, 10, 3, ink);
        });
      },
    },
    {
      id: 24,
      label: "アップロード",
      period: 3600,
      draw({ c, tau, sin, ink, light, fog, path, beat, peng, pulse }) {
        const p = beat(0.16, 0.62);
        path("M40 96V121H160V96", light, 7);
        path("M100 86V41M82 59L100 41L118 59", fog, 6);
        c.globalAlpha = 1 - beat(0.5, 0.62) + beat(0.83, 1);
        peng(100, 97 - 73 * p, 0.8, 0.2 * sin(p * tau));
        c.globalAlpha = pulse(0.59, 0.7, 0.8, 0.94);
        path("M79 76L93 90L124 58", ink, 7);
      },
    },
  ],
};
