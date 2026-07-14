import { t } from "../i18n/i18n.js";

// GameOverScene: mostra a pontuação final e permite reiniciar (tecla R ou
// clique) ou voltar ao menu (tecla M).
export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super("GameOverScene");
  }

  init(data) {
    this.finalScore = data && typeof data.score === "number" ? data.score : 0;
  }

  create() {
    const { width, height } = this.scale;

    this.add.rectangle(0, 0, width, height, 0x05060f, 0.92).setOrigin(0, 0);

    this.add
      .text(width / 2, height * 0.32, t(this.game, "game_over_title"), {
        fontFamily: "monospace",
        fontSize: "44px",
        color: "#ff6b6b",
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height * 0.45, `${t(this.game, "final_score_label")}: ${this.finalScore}`, {
        fontFamily: "monospace",
        fontSize: "22px",
        color: "#ffffff",
      })
      .setOrigin(0.5);

    const restartText = this.add
      .text(width / 2, height * 0.6, t(this.game, "restart_prompt"), {
        fontFamily: "monospace",
        fontSize: "18px",
        color: "#ffe066",
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    const menuText = this.add
      .text(width / 2, height * 0.68, t(this.game, "menu_prompt"), {
        fontFamily: "monospace",
        fontSize: "16px",
        color: "#9fb3c8",
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    this.tweens.add({
      targets: restartText,
      alpha: { from: 1, to: 0.4 },
      duration: 700,
      yoyo: true,
      repeat: -1,
    });

    this.input.keyboard.on("keydown-R", () => this.restart());
    restartText.on("pointerdown", () => this.restart());

    this.input.keyboard.on("keydown-M", () => this.goToMenu());
    menuText.on("pointerdown", () => this.goToMenu());
  }

  restart() {
    this.scene.start("GameScene");
  }

  goToMenu() {
    this.scene.start("MenuScene");
  }
}
