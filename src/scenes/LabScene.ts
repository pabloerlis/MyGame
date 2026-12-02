import Phaser from 'phaser';
import { GAME_CONFIG } from '../config/game';
import { move, START_X } from '../systems/movement';

import type { SpriteAsset } from '../assets/catalog';
import { queueSprite, createActor } from '../assets/phaserSprites';

export class LabScene extends Phaser.Scene {
  private asset!: SpriteAsset;
  private xPos = START_X;
  private actor!: Phaser.GameObjects.Sprite;
  private keys!: Phaser.Types.Input.Keyboard.CursorKeys;
  private left = false;
  private right = false;
  private cleanup = new AbortController();
  constructor() { super('lab'); }
  preload() {
    this.asset = this.registry.get('lab-fixture') as SpriteAsset;
    queueSprite(this, this.asset);
  }
  create() {
    this.cleanup = new AbortController();
    const signal = this.cleanup.signal;
    this.xPos = START_X;
    this.left = this.right = false;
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
    this.keys = this.input.keyboard!.createCursorKeys();
    const bind = (id: string, set: (value: boolean) => void) => {
      const button = document.getElementById(id)!;
      button.addEventListener('pointerdown', e => { button.setPointerCapture(e.pointerId); set(true); }, { signal });
      for (const type of ['pointerup','pointercancel','lostpointercapture']) button.addEventListener(type, () => set(false), { signal });
    };
    bind('left', v => this.left = v);
    bind('right', v => this.right = v);
    const clear = () => {
      this.left = this.right = false;
      this.input.keyboard?.resetKeys();
    };
    window.addEventListener('blur', clear, { signal });
    document.getElementById('reset')!.addEventListener('click', () => {
      this.xPos = START_X;
      clear();
      this.actor.anims.stop();
      this.actor.setFlipX(false);
      if (this.textures.exists(this.asset.key)) this.actor.setFrame(0);
    }, { signal });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.cleanup.abort());
    document.body.dataset.fixture = this.textures.exists(this.asset.key) ? 'loaded' : 'missing';
    this.report();
    document.body.dataset.ready = 'true';
  }
  update(_time: number, delta: number) {
    const axis = Number(this.right || this.keys.right.isDown) - Number(this.left || this.keys.left.isDown);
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
