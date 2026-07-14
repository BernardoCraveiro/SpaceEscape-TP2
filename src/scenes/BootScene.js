// BootScene: primeira cena a correr. Configura opções globais leves e
// avança imediatamente para o PreloadScene, que trata do carregamento real.
export default class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  create() {
    this.scale.refresh();
    this.scene.start("PreloadScene");
  }
}
