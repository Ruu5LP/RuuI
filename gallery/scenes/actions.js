export default {
  name: "Actions",
  note: "give it a try",
  scenes: [
    {
      id: 8,
      label: "スワイプ削除",
      period: 4600,
      draw({ c, light, white, box, peng, boo, pulse, lines }) {
        const p = pulse(0.13, 0.4, 0.65, 0.95);
        box(21, 48, 158, 68, 14, light);
        c.clip();
        boo(151, 81, 0.68);
        box(21 - 59 * p, 48, 158, 68, 14, white);
        peng(55 - 59 * p, 82, 0.79, -0.2 * p);
        lines(87 - 59 * p, 74, 66);
      },
    },
    {
      id: 32,
      label: "ロック解除",
      period: 3500,
      draw({ tau, ink, light, box, path, at, boo, pulse }) {
        const p = pulse(0.08, 0.34, 0.7, 0.93);
        at(76, 77, -p * 0.76, 1, () => path("M0 0V-14C0 -49 48 -49 48 -14V0", light, 10));
        box(56, 70, 88, 65, 12, ink);
        boo(100, 101, 0.35 + 0.5 * p, p * tau);
      },
    },
    {
      id: 36,
      label: "ブックマーク",
      period: 3700,
      draw({ ink, light, fog, white, box, at, path, boo, pulse }) {
        const drop = pulse(0.08, 0.31, 0.69, 0.94);
        const bounce = pulse(0.24, 0.31, 0.31, 0.43);
        box(37, 27, 126, 106, 11, white);
        box(51, 44, 42, 8, 4, ink);
        for (const y of [66, 79, 92, 105]) box(51, y, y === 105 ? 33 : 50, 5, 3, fog);
        box(51, 66, 50, 5, 3, light);
        at(130, 27, 0, 1, () => {
          const h = 47 + 39 * drop + 6 * bounce;
          box(-20, 0, 40, h - 14, 0, ink);
          at(0, h, 0, 1, () => {
            path("M-20 -15H20V0L0 -11L-20 0Z", ink);
            boo(0, -30, 0.59, 0.23 * bounce);
          });
        });
      },
    },
    {
      id: 37,
      label: "並び替え",
      period: 3900,
      draw({ tau, sin, cos, white, ink, fog, box, at, peng, boo, beat }) {
        const angle = (tau / 2) * (beat(0.08, 0.39) + beat(0.57, 0.91));
        for (const side of [-1, 1]) {
          const x = 100 + side * 40 * cos(angle);
          const y = 80 + side * 40 * sin(angle);
          at(x, y, 0, 1 - 0.16 * sin(2 * angle) ** 2, () => {
            box(-30, -31, 60, 62, 13, side < 0 ? white : ink);
            if (side < 0) peng(0, -4, 0.71, 0.24 * sin(angle));
            else boo(0, -4, 0.73, -0.24 * sin(angle));
            box(-9, 21, 18, 3, 2, fog);
          });
        }
      },
    },
    {
      id: 38,
      label: "いいね",
      period: 3300,
      draw({ white, ink, light, box, at, path, peng, pulse }) {
        const hop = pulse(0.05, 0.23, 0.23, 0.38);
        const press = pulse(0.33, 0.39, 0.39, 0.5);
        const liked = pulse(0.38, 0.48, 0.78, 0.94);
        const burst = pulse(0.38, 0.49, 0.49, 0.63);
        const y = 88 + 7 * press;
        box(46, 96, 108, 42, 21, light);
        box(46, y, 108, 42, 21, white);
        peng(100, y - 21 - 32 * hop, 0.74, 0.22 * hop);
        at(100, y + 21, 0, 0.8 + 0.22 * burst, () => {
          const heart = "M0 13C-31 -7 -9 -20 0 -9C9 -20 31 -7 0 13Z";
          path(heart, ink, 3);
          if (liked > 0) at(0, 0, 0, liked, () => path(heart, ink));
        });
        for (const side of [-1, 1]) {
          at(100 + side * 42, 65, side * 0.6, burst, () => {
            path("M0 0V-12M8 4L14 -4", ink, 3);
          });
        }
      },
    },
  ],
};
