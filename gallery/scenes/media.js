export default {
  name: "Media",
  note: "sound on!",
  scenes: [
    {
      id: 12,
      label: "音声再生",
      period: 4300,
      draw({ t, tau, sin, ink, white, oval, box, boo }) {
        box(19, 47, 162, 74, 17, white);
        oval(53, 84, 23, 23, ink);
        boo(53, 84, 0.6, 0.2 * sin(t * tau));
        for (let i = 0; i < 10; i++) {
          const height = 8 + 36 * sin(t * tau * 2 + i * 0.57) ** 2;
          box(86 + i * 8, 84 - height / 2, 5, height, 3, ink);
        }
      },
    },
    {
      id: 33,
      label: "レコード再生",
      period: 4800,
      draw({ t, tau, sin, dark, ink, fog, white, box, oval, ring, at, path, peng, pulse }) {
        const play = pulse(0.03, 0.2, 0.76, 0.95);
        box(21, 22, 158, 116, 15, white);
        oval(83, 80, 50, 50, dark);
        at(83, 80, t * tau, 1, () => {
          for (const r of [34, 39, 44]) {
            ring(0, 0, r, 1, ink, 1);
            ring(0, 0, r, 0.09, fog, 1.5);
          }
        });
        oval(83, 80, 29, 29, fog);
        peng(83, 79, 0.8, play * 0.23 * sin(t * tau * 4), play < 0.1);
        at(154, 47, 0.55 * play, 1, () => {
          path("M0 0V51L-8 60", ink, 5);
          box(-15, 54, 13, 17, 4, dark);
        });
        oval(154, 47, 10, 10, fog);
        oval(154, 47, 4, 4, ink);
      },
    },
    {
      id: 34,
      label: "ミニプレイヤー",
      period: 4600,
      draw({ t, tau, sin, ink, white, box, at, boo, star, pulse, lines }) {
        const p = pulse(0.15, 0.41, 0.68, 0.94);
        box(20, 23, 160, 114, 15, white);
        lines(35, 43, 106);
        lines(35, 84, 49);
        at(100 + 37 * p, 80 + 25 * p, 0, 1 - 0.57 * p, () => {
          box(-74, -51, 148, 102, 11, ink);
          star(-46, -24, 0.85);
          star(44, 7, 0.6);
          boo(0, -5 + 5 * sin(t * tau * 2), 1, 0.16 * sin(t * tau));
          for (const x of [-58, -52]) box(x, 32, 3, 9, 1, white);
          box(-39, 35, 98, 3, 2, white);
        });
      },
    },
    {
      id: 35,
      label: "フィルム送り",
      period: 5100,
      draw({ c, ink, fog, white, box, peng, boo, beat }) {
        const offset = 104 * (beat(0.08, 0.26) + beat(0.4, 0.58) + beat(0.73, 0.91));
        box(15, 30, 170, 100, 9, ink);
        c.clip();
        for (let i = -1; i <= 4; i++) {
          const x = 100 + 104 * i - offset;
          if (x < -34 || x > 234) continue;
          for (let j = -4; j < 4; j++) {
            for (const y of [35, 119]) box(x + j * 13 + 3, y, 7, 6, 1, white);
          }
          box(x - 49, 46, 98, 68, 4, fog);
          if (i % 3 === 0) peng(x, 79, 1, -0.16);
          else if (i % 3 === 1) boo(x, 80, 1.04, 0.22);
          else {
            peng(x - 19, 88, 0.74, -0.18);
            boo(x + 20, 71, 0.72, 0.22);
          }
        }
      },
    },
  ],
};
