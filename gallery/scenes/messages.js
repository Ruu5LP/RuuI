export default {
  name: "Messages",
  note: "hello, ghost!",
  scenes: [
    {
      id: 6,
      label: "入力中",
      period: 2400,
      draw({ t, tau, sin, light, white, oval, box, path, peng }) {
        box(34, 47, 132, 65, 24, white);
        path("M43 95L35 124L67 107Z", white);
        for (let i = 0; i < 3; i++) {
          const p = Math.max(0, sin(t * tau - i * 1.1)) ** 3,
            x = 65 + i * 35;
          oval(x, 83, 6, 6, light);
          if (p > 0.02) peng(x, 83 - 21 * p, 0.53 * p);
        }
      },
    },
    {
      id: 13,
      label: "受信トレイ",
      period: 3700,
      draw({ light, fog, white, box, peng, boo, pulse }) {
        const p = pulse(0.15, 0.42, 0.62, 0.93);
        box(34, 31, 132, 98, 12, fog);
        peng(74, 102 - 32 * p, 0.86);
        boo(128, 60 + 53 * p, 0.81);
        box(34, 88, 132, 46, 10, light);
        box(83, 97, 34, 5, 3, white);
      },
    },
  ],
};
