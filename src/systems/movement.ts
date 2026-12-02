export const WIDTH = 640;
export const HEIGHT = 360;
export const START_X = 320;
export const SPEED = 110;
export function move(x: number, axis: number, dt: number): number {
  return Math.min(WIDTH - 12, Math.max(12, x + Math.max(-1, Math.min(1, axis)) * SPEED * Math.max(0, dt)));
}
