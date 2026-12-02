import Phaser from 'phaser';
import { BrowserControls } from '../input/browserControls';
import { GAME_CONFIG } from '../config/game';
import { move, START_X } from '../systems/movement';

import type { SpriteAsset } from '../assets/catalog';
import { queueSprite, createActor } from '../assets/phaserSprites';

export class LabScene extends Phaser.Scene {
  private asset!: SpriteAsset;
  private xPos = START_X;
  private actor!: Phaser.GameObjects.Sprite;
  private controls!: BrowserControls;
  constructor() { super('lab'); }
  preload() {
    this.asset = this.registry.get('lab-fixture') as SpriteAsset;
    queueSprite(this, this.asset);
  }
  create() {
    this.xPos = START_X;
    const { width, height } = GAME_CONFIG.viewport;
    const { groundY, groundColor, lineColor, lineHeightPx } = GAME_CONFIG.lab;
    const groundHeight = height - groundY;
    this.add.rectangle(width / 2, groundY + groundHeight / 2, width, groundHeight, groundColor);
    this.add.rectangle(width / 2, groundY, width, lineHeightPx, lineColor);
    if (!this.textures.exists(this.asset.key)) {
      document.body.dataset.ready = 'error';
      document.getElementById('status')!.textContent = 'Falha ao carregar sprite de teste';
      this.scene.pause();
      return;
    }
    this.actor = createActor(this, this.asset, this.xPos, groundY);
    this.controls = new BrowserControls(
      document.getElementById('left') as HTMLButtonElement,
      document.getElementById('right') as HTMLButtonElement,
      document.getElementById('reset') as HTMLButtonElement
    );
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.controls.dispose());
    document.body.dataset.fixture = this.textures.exists(this.asset.key) ? 'loaded' : 'missing';
    this.report();
    document.body.dataset.ready = 'true';
  }
  update(_time: number, delta: number) {
    if (!this.controls) return;
    const { axis, reset } = this.controls.sample();
    if (reset) {
      this.controls.clear();
      this.xPos = START_X;
      this.actor.x = START_X;
      this.actor.anims.stop();
      this.actor.setFlipX(false);
      this.actor.setFrame(0);
      this.report();
      return;
    }
    const old = this.xPos;
    this.xPos = move(this.xPos, axis, Math.min(delta, GAME_CONFIG.movement.maxDeltaMs) / 1000);
    this.actor.x = this.xPos;
    if (axis) this.actor.setFlipX(axis < 0);
    if (this.anims.exists(this.asset.key)) {
      if (old !== this.xPos) this.actor.play(this.asset.key, true);
      else if (this.actor.anims.isPlaying) {
        this.actor.anims.stop();
        this.actor.setFrame(0);
      }
    }
    this.report();
  }
  private report() {
    document.getElementById('status')!.textContent = 'X: ' + Math.round(this.xPos);
    document.body.dataset.animation = this.actor.anims.isPlaying ? 'walk' : 'idle';
    document.body.dataset.frame = String(this.actor.frame.name);
  }
}
