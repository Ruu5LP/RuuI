export default {
  name: "Feedback",
  note: "almost there…",
  scenes: [
    {
      id: 5,
      label: "通知",
      period: 4100,
      draw({ t, tau, sin, ink, fog, white, oval, box, peng, boo, pulse, lines }) {
        const p = pulse(0.08, 0.33, 0.69, 0.94);
        box(21, 61, 158, 57, 15, white);
        lines(80, 80, 74);
        oval(51, 89, 21, 21, fog);
        peng(51, 89, 0.62);
        oval(159, 62, 12, 12, ink);
        boo(159 - 13 * p, 61 - 25 * p, 0.32 + 0.32 * p, 0.22 * sin(t * tau));
      },
    },
    {
      id: 9,
      label: "進捗バー",
      period: 3350,
      draw({ sin, light, white, box, beat, peng }) {
        const p = beat(0.04, 0.72) - beat(0.87, 0.99);
        box(23, 98, 154, 15, 8, white);
        box(23, 98, 12 + 142 * p, 15, 8, light);
        peng(30 + 140 * p, 77 - 10 * Math.abs(sin(p * 15)), 0.72, 0.15 * sin(p * 30));
      },
    },
    {
      id: 15,
      label: "読み込み中",
      period: 3200,
      draw({ t, tau, sin, cos, box, at, peng, boo }) {
        for (let i = 0; i < 8; i++)
          at(100, 80, t * tau + (i * tau) / 8, 1, () =>
            box(-3, -65, 6, 13, 3, `rgba(110,110,118,${0.12 + i * 0.1})`),
          );
        peng(100, 84, 0.99, 0.12 * sin(t * tau), true);
        boo(100 + 56 * cos(t * tau), 80 + 56 * sin(t * tau), 0.52);
      },
    },
    {
      id: 30,
      label: "通知ベル",
      period: 3000,
      draw({ t, tau, sin, ink, light, white, dark, oval, path, at, boo, pulse, glyph }) {
        const p = pulse(0.14, 0.36, 0.64, 0.92);
        at(100, 72, 0.38 * sin(t * tau * 4) * p, 1, () => {
          oval(0, 31, 10, 10, light);
          path("M-42 25Q-30 13 -30 -7C-30 -52 30 -52 30 -7Q30 13 42 25Z", ink);
          boo(0, 1, 0.71);
        });
        if (p > 0.01) {
          oval(136, 41, 15 * p, 15 * p, dark);
          glyph("1", 136, 41, 14 * p, white);
        }
      },
    },
  ],
};
