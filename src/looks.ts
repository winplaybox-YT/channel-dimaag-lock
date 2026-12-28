/** Look rotation, copied from Winplaybox/Remotion channels/looks.ts. Posts before LOOKS_FROM keep the engine's look. */
export const LOOK = {
  from: "2026-11-22",
  rotation: ["sci-fi-hud", "matrix-terminal", "sci-fi-hud", "crt-arcade", "sci-fi-hud", "neon-glow", "matrix-terminal"],
} as const;

/** The look for post n on `date`. */
export function lookFor(n: number, date: string): string | undefined {
  if (date < LOOK.from || n < 1) return undefined;
  return LOOK.rotation[(n - 1) % LOOK.rotation.length];
}
