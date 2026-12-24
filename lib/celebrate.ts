export async function celebrate(strength = 1) {
  const confetti = (await import("canvas-confetti")).default;

  confetti({
    particleCount: Math.round(34 * strength),
    spread: 68,
    startVelocity: 26,
    gravity: 0.9,
    scalar: 0.8,
    ticks: 160,
    colors: [
      "#E59BA8",
      "#A8C3A0",
      "#E9C46A",
      "#A7C7E7",
      "#C7B8E8",
      "#F6D7DC",
    ],
    origin: { x: 0.5, y: 0.68 },
    disableForReducedMotion: true,
  });
}
