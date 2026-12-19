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
  ],
};
