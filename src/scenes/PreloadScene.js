import { DEFAULT_LANGUAGE } from "../i18n/i18n.js";

// PreloadScene: carrega todos os assets (imagens, áudio, JSON de traduções)
// e mostra uma barra de progresso simples enquanto isso acontece.
export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super("PreloadScene");
  }

  preload() {
    this.createLoadingBar();

    // Imagens
    this.load.image("ship", "assets/images/ship.png");
    this.load.image("enemy", "assets/images/enemy.png");
    this.load.image("asteroid", "assets/images/asteroid.png");
    this.load.image("bullet", "assets/images/bullet.png");
    this.load.image("background", "assets/images/background.png");

    // Áudio (formato comprimido OGG)
    this.load.audio("shoot", "assets/audio/shoot.ogg");
    this.load.audio("explosion", "assets/audio/explosion.ogg");
    this.load.audio("bgm", "assets/audio/bgm.ogg");

    // Traduções (i18n) — um ficheiro JSON por língua
    this.load.json("pt", "assets/i18n/pt.json");
    this.load.json("en", "assets/i18n/en.json");
  }

  create() {
    // Guarda as traduções carregadas na registry do jogo, acessível de
    // qualquer cena através do helper src/i18n/i18n.js.
    this.game.registry.set("i18n_pt", this.cache.json.get("pt"));
    this.game.registry.set("i18n_en", this.cache.json.get("en"));
    if (!this.game.registry.get("lang")) {
      this.game.registry.set("lang", DEFAULT_LANGUAGE);
    }

    this.scene.start("MenuScene");
  }

  createLoadingBar() {
    const { width, height } = this.scale;
    const boxWidth = 240;
    const boxHeight = 20;
    const x = width / 2 - boxWidth / 2;
    const y = height / 2 - boxHeight / 2;

    const bg = this.add.graphics();
    bg.fillStyle(0x222222, 1);
    bg.fillRect(x - 4, y - 4, boxWidth + 8, boxHeight + 8);

    const bar = this.add.graphics();

    this.load.on("progress", (value) => {
      bar.clear();
      bar.fillStyle(0x4fa8ff, 1);
      bar.fillRect(x, y, boxWidth * value, boxHeight);
    });

    this.load.on("complete", () => {
      bar.destroy();
      bg.destroy();
    });
  }
}
