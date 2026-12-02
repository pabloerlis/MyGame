import Phaser from 'phaser';
import { parseCatalog } from '../assets/catalog';
export class BootScene extends Phaser.Scene {
  constructor() { super('boot'); }
  preload() {
    this.load.json('production-catalog', 'assets/manifest.json');
    this.load.json('lab-catalog', 'assets/_lab/manifest.json');
  }
  create() {
    try {
      const production = parseCatalog(this.cache.json.get('production-catalog'));
      const lab = parseCatalog(this.cache.json.get('lab-catalog'));
      if (production.has('qa-walk')) throw new Error('Reserved QA fixture key');
      const fixture = lab.get('qa-walk');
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
