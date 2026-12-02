import Phaser from 'phaser';
import { move, START_X } from '../systems/movement';
export class LabScene extends Phaser.Scene {
  private xPos = START_X;
  private actor!: Phaser.GameObjects.Rectangle;
  private keys!: Phaser.Types.Input.Keyboard.CursorKeys;
  private left = false;
  private right = false;
  constructor() { super('lab'); }
  create() {
    this.add.rectangle(320, 290, 640, 140, 0x252e38);
    this.add.rectangle(320, 220, 640, 2, 0x59697a);
    this.actor = this.add.rectangle(this.xPos, 204, 18, 32, 0xd6b47c);
    this.keys = this.input.keyboard!.createCursorKeys();
    const bind = (id: string, set: (value: boolean) => void) => {
      const button = document.getElementById(id)!;
      button.addEventListener('pointerdown', (e) => { button.setPointerCapture(e.pointerId); set(true); });
      for (const type of ['pointerup','pointercancel','lostpointercapture']) button.addEventListener(type, () => set(false));
    };
    bind('left', v => this.left = v);
    bind('right', v => this.right = v);
    document.getElementById('reset')!.addEventListener('click', () => { this.xPos = START_X; this.left = this.right = false; });
    this.report();
    document.body.dataset.ready = 'true';
  }
  update(_time: number, delta: number) {
    const axis = Number(this.right || this.keys.right.isDown) - Number(this.left || this.keys.left.isDown);
    this.xPos = move(this.xPos, axis, Math.min(delta, 100) / 1000);
    this.actor.x = this.xPos;
    this.report();
  }
  private report() { document.getElementById('status')!.textContent = 'X: ' + Math.round(this.xPos); }
}
