/** Runtime defaults for the neutral 2D laboratory; no engine dependency. */
export interface GameConfig {
  viewport: { width: number; height: number; backgroundColor: string; pixelArt: boolean };
  movement: { startX: number; speedPxPerSecond: number; marginPx: number; maxDeltaMs: number };
  lab: { groundY: number; groundColor: number; lineColor: number; lineHeightPx: number };
  assets: { productionCatalog: string; labCatalog: string; fixtureKey: string };
}

export function defineGameConfig(config: GameConfig) {
  const { viewport: v, movement: m, lab: l, assets: a } = config;
  const positive = (n: number) => Number.isFinite(n) && n > 0;
  if (!Number.isInteger(v.width) || !Number.isInteger(v.height) || !positive(v.width) || !positive(v.height))
    throw new Error('Invalid viewport dimensions');
  if (!/^#[0-9a-f]{6}$/i.test(v.backgroundColor) || typeof v.pixelArt !== 'boolean')
    throw new Error('Invalid viewport rendering options');
  if (!positive(m.speedPxPerSecond) || !positive(m.maxDeltaMs) ||
      !Number.isFinite(m.marginPx) || m.marginPx < 0 || m.marginPx * 2 >= v.width ||
      !Number.isFinite(m.startX) || m.startX < m.marginPx || m.startX > v.width - m.marginPx)
    throw new Error('Invalid movement configuration');
  if (!positive(l.groundY) || l.groundY >= v.height || !positive(l.lineHeightPx) ||
      l.lineHeightPx / 2 > Math.min(l.groundY, v.height - l.groundY) ||
      ![l.groundColor, l.lineColor].every(n => Number.isInteger(n) && n >= 0 && n <= 0xffffff))
    throw new Error('Invalid laboratory ground configuration');
  if (!a.productionCatalog.trim() || !a.labCatalog.trim() || a.productionCatalog === a.labCatalog || !a.fixtureKey.trim())
    throw new Error('Invalid asset configuration');
  return Object.freeze({
    viewport: Object.freeze({ ...v }), movement: Object.freeze({ ...m }),
    lab: Object.freeze({ ...l }), assets: Object.freeze({ ...a })
  });
}

export const GAME_CONFIG = defineGameConfig({
  viewport: { width: 640, height: 360, backgroundColor: '#18202c', pixelArt: true },
  movement: { startX: 320, speedPxPerSecond: 110, marginPx: 12, maxDeltaMs: 100 },
  lab: { groundY: 220, groundColor: 0x252e38, lineColor: 0x59697a, lineHeightPx: 2 },
  assets: { productionCatalog: 'assets/manifest.json', labCatalog: 'assets/_lab/manifest.json', fixtureKey: 'qa-walk' }
});
