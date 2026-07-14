# Planeamento — Space Escape (TP2, Época de Recurso)

## Aluno

Bernardo Sousa Craveiro, n.º 31372.

## Conceito

Shooter/avoidance top-down 2D: nave do jogador contra ondas crescentes de inimigos e asteroides, num espaço limitado ao ecrã.

## Mecânicas principais

1. Movimento livre do jogador (cima/baixo/esquerda/direita) com física Arcade.
2. Disparo de projéteis com cooldown, na direção para cima.
3. Dois tipos de obstáculos: inimigos (com padrão de movimento em zig-zag) e asteroides (com rotação), gerados periodicamente com posição X aleatória.
4. Overlap projétil-obstáculo: destrói ambos e soma pontos.
5. Overlap jogador-obstáculo: perde vida, curto período de invulnerabilidade com *flicker*.
6. Dificuldade progressiva: geração mais frequente e obstáculos mais rápidos ao longo do tempo (até um limite, ~45s).
7. Game Over aos 0 vidas, com pontuação final e opção de reiniciar/voltar ao menu.
8. Seletor de idioma (PT/EN) no menu inicial.

## Divisão de responsabilidades (ficheiros)

| Ficheiro | Responsabilidade |
|---|---|
| `main.js` | Configuração do Phaser.Game e registo de cenas |
| `BootScene.js` | Arranque mínimo antes do preload |
| `PreloadScene.js` | Carregamento de imagens, áudio e JSON de i18n, com barra de progresso |
| `MenuScene.js` | Título, instruções, seletor de idioma, início do jogo |
| `GameScene.js` | Toda a mecânica de jogo: input, física, spawners, colisões, HUD, dificuldade |
| `GameOverScene.js` | Pontuação final, reinício, regresso ao menu |
| `i18n/i18n.js` | Helper de traduções partilhado entre cenas |

## Assets

- Imagens geradas (PNG, transparente) proporcionais ao tamanho de utilização em ecrã.
- Áudio gerado internamente e comprimido para OGG (Vorbis).
- Traduções em `assets/i18n/pt.json` e `assets/i18n/en.json`.

## Pontos extra considerados

- Múltiplas cenas (Boot, Preload, Menu, Game, Game Over).
- Diversidade de padrões de movimento dos inimigos (zig-zag vs. asteroides retos com rotação).
- Aumento progressivo de dificuldade.
- Tweens (pulsação de texto, efeito de explosão) e câmara com *shake*.
- Banda sonora com música de fundo + efeitos distintos por evento (disparo, explosão).
- Interface (UI) com pontuação, vidas e nível visíveis durante o jogo.

## Cronograma (indicativo)

1. Estrutura do projeto, geração de assets — feito.
2. Cenas e mecânica de jogo — feito.
3. i18n e testes de jogabilidade — feito.
4. Verificação de sintaxe/carregamento local e commit final + tag `1.0`.
