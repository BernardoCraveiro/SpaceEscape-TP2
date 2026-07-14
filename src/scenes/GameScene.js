import { t } from "../i18n/i18n.js";

const STARTING_LIVES = 3;
const BULLET_COOLDOWN_MS = 260;
const PLAYER_SPEED = 260;
const INVULNERABLE_MS = 1200;

// GameScene: mecânica principal do "Space Escape".
// O jogador move-se livremente (cima/baixo/esquerda/direita) e dispara contra
// naves inimigas; deve também desviar-se (ou destruir) asteroides. Perde uma
// vida ao colidir com qualquer obstáculo; o jogo termina quando as vidas
// chegam a zero.
export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
  }

  create() {
    const { width, height } = this.scale;

    this.score = 0;
    this.lives = STARTING_LIVES;
    this.isInvulnerable = false;
    this.lastFiredAt = 0;
    this.elapsedMs = 0;
    this.isGameOver = false;

    // Fundo com parallax simples (tileSprite a deslocar-se verticalmente).
    this.bg = this.add.tileSprite(0, 0, width, height, "background").setOrigin(0, 0);

    // Jogador
    this.player = this.physics.add.sprite(width / 2, height - 80, "ship");
    this.player.setCollideWorldBounds(true);
    this.player.setDamping(true);
    this.player.setDrag(0.85);
    this.player.setMaxVelocity(PLAYER_SPEED);

    // Grupos de física
    this.bullets = this.physics.add.group({ defaultKey: "bullet", maxSize: 30 });
    this.enemies = this.physics.add.group();
    this.asteroids = this.physics.add.group();

    // Input
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys("W,A,S,D");
    this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.input.on("pointerdown", () => this.fireBullet());

    // Sons
    this.sfxShoot = this.sound.add("shoot", { volume: 0.5 });
    this.sfxExplosion = this.sound.add("explosion", { volume: 0.6 });
    this.bgm = this.sound.add("bgm", { volume: 0.25, loop: true });
    this.bgm.play();

    // Spawners (dificuldade progressiva: o intervalo diminui com o tempo)
    this.baseSpawnDelay = 1000;
    this.minSpawnDelay = 350;
    this.enemySpawnEvent = this.time.addEvent({
      delay: this.baseSpawnDelay,
      loop: true,
      callback: () => this.spawnEnemy(),
    });
    this.asteroidSpawnEvent = this.time.addEvent({
      delay: this.baseSpawnDelay * 1.3,
      loop: true,
      callback: () => this.spawnAsteroid(),
    });

    // Colisões / overlaps
    this.physics.add.overlap(this.bullets, this.enemies, this.handleBulletHitsTarget, null, this);
    this.physics.add.overlap(this.bullets, this.asteroids, this.handleBulletHitsTarget, null, this);
    this.physics.add.overlap(this.player, this.enemies, this.handlePlayerHit, null, this);
    this.physics.add.overlap(this.player, this.asteroids, this.handlePlayerHit, null, this);

    // HUD
    const hudStyle = { fontFamily: "monospace", fontSize: "18px", color: "#ffffff" };
    this.scoreText = this.add.text(16, 14, "", hudStyle);
    this.livesText = this.add.text(16, 38, "", hudStyle);
    this.levelText = this.add.text(width - 16, 14, "", hudStyle).setOrigin(1, 0);
    this.updateHud();

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.shutdownScene());
  }

  update(time, delta) {
    if (this.isGameOver) return;

    this.elapsedMs += delta;
    this.bg.tilePositionY -= 60 * (delta / 1000);

    this.handleMovementInput();

    if (this.spaceKey.isDown) {
      this.fireBullet();
    }

    this.rampUpDifficulty();
    this.cleanupOffscreen(this.enemies);
    this.cleanupOffscreen(this.asteroids);
    this.cleanupOffscreen(this.bullets, true);
  }

  handleMovementInput() {
    const speed = PLAYER_SPEED;
    let vx = 0;
    let vy = 0;

    if (this.cursors.left.isDown || this.wasd.A.isDown) vx = -speed;
    else if (this.cursors.right.isDown || this.wasd.D.isDown) vx = speed;

    if (this.cursors.up.isDown || this.wasd.W.isDown) vy = -speed;
    else if (this.cursors.down.isDown || this.wasd.S.isDown) vy = speed;

    this.player.setVelocity(vx, vy);
  }

  fireBullet() {
    if (this.isGameOver) return;
    const now = this.time.now;
    if (now - this.lastFiredAt < BULLET_COOLDOWN_MS) return;
    this.lastFiredAt = now;

    const bullet = this.bullets.get(this.player.x, this.player.y - 24, "bullet");
    if (!bullet) return;
    bullet.setActive(true).setVisible(true);
    bullet.body.enable = true;
    bullet.setVelocity(0, -420);
    this.sfxShoot.play();
  }

  spawnEnemy() {
    if (this.isGameOver) return;
    const { width } = this.scale;
    const x = Phaser.Math.Between(30, width - 30);
    const enemy = this.enemies.create(x, -30, "enemy");
    const speed = 90 + Math.min(140, this.elapsedMs / 400);
    enemy.setVelocityY(speed);
    // Alguns inimigos fazem zig-zag horizontal (diversidade de padrões de movimento).
    enemy.driftDirection = Phaser.Math.Between(0, 1) === 0 ? -1 : 1;
    enemy.driftSpeed = Phaser.Math.Between(0, 100) < 50 ? 0 : Phaser.Math.Between(40, 90);
    enemy.setVelocityX(enemy.driftSpeed * enemy.driftDirection);
  }

  spawnAsteroid() {
    if (this.isGameOver) return;
    const { width } = this.scale;
    const x = Phaser.Math.Between(30, width - 30);
    const asteroid = this.asteroids.create(x, -30, "asteroid");
    const speed = 70 + Math.min(160, this.elapsedMs / 350);
    asteroid.setVelocityY(speed);
    asteroid.setAngularVelocity(Phaser.Math.Between(-60, 60));
  }

  rampUpDifficulty() {
    const progress = Math.min(1, this.elapsedMs / 45000); // atinge o máximo aos 45s
    const newEnemyDelay = Phaser.Math.Linear(this.baseSpawnDelay, this.minSpawnDelay, progress);
    const newAsteroidDelay = Phaser.Math.Linear(this.baseSpawnDelay * 1.3, this.minSpawnDelay * 1.3, progress);

    if (Math.abs(this.enemySpawnEvent.delay - newEnemyDelay) > 20) {
      this.enemySpawnEvent.delay = newEnemyDelay;
    }
    if (Math.abs(this.asteroidSpawnEvent.delay - newAsteroidDelay) > 20) {
      this.asteroidSpawnEvent.delay = newAsteroidDelay;
    }

    this.currentLevel = 1 + Math.floor(progress * 4);
  }

  cleanupOffscreen(group, isBulletGroup = false) {
    const { height } = this.scale;
    group.children.each((child) => {
      if (!child.active) return;
      if (child.y > height + 40 || child.y < -60) {
        if (isBulletGroup) {
          child.setActive(false).setVisible(false);
          child.body.enable = false;
        } else {
          child.destroy();
        }
      }
    });
  }

  handleBulletHitsTarget(bullet, target) {
    bullet.setActive(false).setVisible(false);
    bullet.body.enable = false;
    target.destroy();

    this.score += 10;
    this.sfxExplosion.play();
    this.tweenPop(target.x, target.y);
    this.updateHud();
  }

  handlePlayerHit(player, obstacle) {
    if (this.isInvulnerable || this.isGameOver) return;

    obstacle.destroy();
    this.sfxExplosion.play();
    this.cameras.main.shake(180, 0.01);
    this.tweenPop(player.x, player.y);

    this.lives -= 1;
    this.updateHud();

    if (this.lives <= 0) {
      this.triggerGameOver();
      return;
    }

    this.isInvulnerable = true;
    this.tweens.add({
      targets: this.player,
      alpha: 0.25,
      duration: 120,
      yoyo: true,
      repeat: 4,
      onComplete: () => {
        this.player.setAlpha(1);
      },
    });
    this.time.delayedCall(INVULNERABLE_MS, () => {
      this.isInvulnerable = false;
    });
  }

  tweenPop(x, y) {
    // Pequeno efeito visual de "explosão" feito com tween (sem depender da
    // API de partículas, que varia entre versões do Phaser).
    const flash = this.add.circle(x, y, 4, 0xffcc66, 0.9);
    this.tweens.add({
      targets: flash,
      scale: 6,
      alpha: 0,
      duration: 260,
      onComplete: () => flash.destroy(),
    });
  }

  updateHud() {
    this.scoreText.setText(`${t(this.game, "score_label")}: ${this.score}`);
    this.livesText.setText(`${t(this.game, "lives_label")}: ${this.lives}`);
    this.levelText.setText(`${t(this.game, "level_label")}: ${this.currentLevel || 1}`);
  }

  triggerGameOver() {
    this.isGameOver = true;
    this.enemySpawnEvent.remove();
    this.asteroidSpawnEvent.remove();
    this.physics.pause();

    this.time.delayedCall(300, () => {
      this.scene.start("GameOverScene", { score: this.score });
    });
  }

  shutdownScene() {
    if (this.bgm) {
      this.bgm.stop();
    }
  }
}
