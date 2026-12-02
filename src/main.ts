import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { LabScene } from './scenes/LabScene';
import { WIDTH, HEIGHT } from './systems/movement';
import './style.css';
new Phaser.Game({ type: Phaser.AUTO, parent: 'game', width: WIDTH, height: HEIGHT, backgroundColor: '#18202c', pixelArt: true, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: [BootScene, LabScene] });
