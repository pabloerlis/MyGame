import Phaser from 'phaser';
import { GAME_CONFIG } from '../config/game';
import { parseCatalog } from '../assets/catalog';
export class BootScene extends Phaser.Scene {
  constructor() { super('boot'); }
  preload() {
    this.load.json('production-catalog', GAME_CONFIG.assets.productionCatalog);
    this.load.json('lab-catalog', GAME_CONFIG.assets.labCatalog);
  }
  create() {
    try {
      const production = parseCatalog(this.cache.json.get('production-catalog'));
      const lab = parseCatalog(this.cache.json.get('lab-catalog'));
      if (production.has(GAME_CONFIG.assets.fixtureKey)) throw new Error('Reserved QA fixture key');
      const fixture = lab.get(GAME_CONFIG.assets.fixtureKey);
      if (!fixture) throw new Error('Missing QA fixture');
      this.registry.set('sprite-catalog', production);
      this.registry.set('lab-fixture', fixture);
      this.scene.start('lab');
    } catch (error) {
      document.body.dataset.ready = 'error';
      document.getElementById('status')!.textContent = 'Erro no catálogo: ' + String(error);
      console.error(error);
    }
  }
}
