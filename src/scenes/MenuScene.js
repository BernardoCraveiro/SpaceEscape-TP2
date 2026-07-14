import { t, getLanguage, setLanguage } from "../i18n/i18n.js";

// MenuScene: ecrã inicial com título, instruções e o seletor de idioma
// (requisito obrigatório de suporte multilíngue). Também demonstra tweens
// simples (pulsar do texto "prime para começar").
export default class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    const { width, height } = this.scale;

    this.bg = this.add.tileSprite(0, 0, width, height, "background").setOrigin(0, 0);

    this.titleText = this.add
      .text(width / 2, height * 0.28, "", {
        fontFamily: "monospace",
        fontSize: "40px",
        color: "#ffffff",
      })
      .setOrigin(0.5);

    this.subtitleText = this.add
      .text(width / 2, height * 0.28 + 46, "", {
        fontFamily: "monospace",
        fontSize: "16px",
        color: "#bcd7ff",
      })
      .setOrigin(0.5);

    this.instructionsText = this.add
      .text(width / 2, height * 0.55, "", {
        fontFamily: "monospace",
        fontSize: "16px",
        color: "#e0e0e0",
      })
      .setOrigin(0.5);

    this.startText = this.add
      .text(width / 2, height * 0.66, "", {
        fontFamily: "monospace",
        fontSize: "18px",
        color: "#ffe066",
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    this.langHintText = this.add
      .text(width / 2, height * 0.8, "", {
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#9fb3c8",
      })
      .setOrigin(0.5);

    this.langLabelText = this.add
      .text(width / 2, height * 0.87, "", {
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#9fb3c8",
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    this.refreshTexts();

    // Tween a pulsar sobre o texto de "começar", para dar vida ao menu.
    this.tweens.add({
      targets: this.startText,
      alpha: { from: 1, to: 0.4 },
      duration: 700,
      yoyo: true,
      repeat: -1,
    });

    this.input.keyboard.on("keydown-ONE", () => this.changeLanguage("pt"));
    this.input.keyboard.on("keydown-TWO", () => this.changeLanguage("en"));
    this.langLabelText.on("pointerdown", () => this.toggleLanguage());

    this.input.keyboard.on("keydown-SPACE", () => this.startGame());
    this.startText.on("pointerdown", () => this.startGame());
  }

  refreshTexts() {
    this.titleText.setText(t(this.game, "game_title"));
    this.subtitleText.setText(t(this.game, "subtitle"));
    this.instructionsText.setText(t(this.game, "instructions"));
    this.startText.setText(t(this.game, "start_prompt"));
    this.langHintText.setText(t(this.game, "language_switch_hint"));
    const lang = getLanguage(this.game).toUpperCase();
    this.langLabelText.setText(`${t(this.game, "language_label")}: ${lang}  (PT | EN)`);
  }

  changeLanguage(lang) {
    setLanguage(this.game, lang);
    this.refreshTexts();
  }

  toggleLanguage() {
    const current = getLanguage(this.game);
    this.changeLanguage(current === "pt" ? "en" : "pt");
  }

  startGame() {
    this.scene.start("GameScene");
  }
}
