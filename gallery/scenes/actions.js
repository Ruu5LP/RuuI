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
  ],
};
