# Space Escape — TP2 Phaser 3 (Época de Recurso)

**Disciplina:** Tecnologias Multimédia 2025/2026
**Entrega:** Época de Recurso

## Aluno

- Bernardo Sousa Craveiro — n.º 31372 (trabalho individual)

## Versão do Phaser

**Phaser 3.80.1**, incluído via **CDN** (`https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js`, ver `index.html`). Não é necessário `npm install` para o Phaser em si — não há build step nem bundler.

## Descrição do jogo

**Space Escape** é um *shooter/avoidance* top-down: a nave do jogador move-se livremente pelo ecrã, deve desviar-se de asteroides e destruir naves inimigas antes que estas colidam consigo. O objetivo é sobreviver o máximo de tempo possível e fazer a maior pontuação, já que a dificuldade aumenta progressivamente.

### Funcionalidades implementadas

- 5 cenas: `BootScene`, `PreloadScene` (com barra de progresso), `MenuScene`, `GameScene` e `GameOverScene`.
- Movimento do jogador em 4 direções (física Arcade, `setVelocity`/`setDrag`) e disparo de projéteis com cooldown.
- Dois grupos de obstáculos com física Arcade: inimigos (alguns com movimento em zig-zag) e asteroides (com rotação), gerados periodicamente.
- Colisões/interações via `physics.add.overlap`: projétil vs. inimigo/asteroide (destrói e pontua) e jogador vs. obstáculo (perde vida, com breve invulnerabilidade e *flicker*).
- Estado de jogo visível: pontuação, vidas e nível de dificuldade no HUD.
- Game Over quando as vidas chegam a zero, com pontuação final e reinício (tecla `R` ou clique) ou regresso ao menu (tecla `M`).
- Dificuldade progressiva: o intervalo de geração de obstáculos e a sua velocidade aumentam com o tempo de jogo.
- Efeitos extra: `tween` de pulsação nos textos de menu/Game Over, *tween* de "explosão" (círculo a crescer e desvanecer) e câmara a tremer (`camera.shake`) quando o jogador é atingido — sem depender da API de partículas do Phaser (que varia entre versões).
- Som: efeito de disparo, efeito de explosão e música de fundo em loop (todos em `.ogg`, comprimidos).
- Suporte multilíngue (PT/EN) com seletor no menu — ver secção seguinte.

## Suporte multilíngue (i18n)

- Línguas suportadas: **Português (pt)** e **Inglês (en)** — o mínimo exigido.
- Estrutura: um ficheiro JSON por língua em `assets/i18n/pt.json` e `assets/i18n/en.json`, carregados pelo Phaser Loader em `PreloadScene` e guardados na `registry` do jogo.
- Toda a UI textual (menu, HUD, Game Over) usa o helper `src/i18n/i18n.js` (`t(game, chave)`) — não há strings de interface escritas diretamente no código das cenas.
- Seletor de idioma: no `MenuScene`, premir `1` (Português) ou `2` (English), ou clicar no texto do idioma.

## Jogabilidade

| Ação | Tecla |
|---|---|
| Mover | Setas ou `W`/`A`/`S`/`D` |
| Disparar | `Espaço` (ou clique/toque) |
| Escolher idioma (no menu) | `1` = PT, `2` = EN |
| Reiniciar (no Game Over) | `R` ou clique |
| Voltar ao menu (no Game Over) | `M` |

**Objetivo:** destruir naves inimigas e desviar de asteroides para sobreviver e fazer a maior pontuação possível, antes de perder as 3 vidas.

## Como executar

Não é exigido um bundler — o projeto corre servido por qualquer servidor HTTP local (não abrir diretamente com `file://`, porque o carregamento de JSON/módulos ES6 exige HTTP).

Escolher **uma** das opções:

```bash
# Opção 1: usando o script incluído (via npx, sem instalar nada globalmente)
npm start

# Opção 2: servidor HTTP simples do Python (já vem com o Python 3)
python3 -m http.server 8080

# Opção 3: extensão "Live Server" do VS Code
# clicar com o botão direito em index.html > "Open with Live Server"
```

Depois, abrir `http://localhost:8080` (ou o endereço indicado) num browser moderno (Chrome, Firefox, Edge).

## Estrutura do repositório

```
index.html              -> carrega Phaser (CDN) e src/main.js
package.json            -> script "start" (opcional, apenas conveniência)
.gitignore
README.md
src/
  main.js               -> configuração do jogo e registo de cenas
  scenes/
    BootScene.js
    PreloadScene.js       -> carrega imagens, áudio e traduções
    MenuScene.js          -> título, instruções e seletor de idioma
    GameScene.js          -> mecânica principal (movimento, tiro, colisões, HUD)
    GameOverScene.js
  i18n/
    i18n.js               -> helper de traduções (t, getLanguage, setLanguage)
assets/
  images/                 -> sprites (ship, enemy, asteroid, bullet, background)
  audio/                  -> shoot.ogg, explosion.ogg, bgm.ogg
  i18n/                   -> pt.json, en.json
docs/
  planeamento.md
```

## Aspectos multimédia

- **Imagens:** PNG com transparência, geradas especificamente para este jogo em tamanhos proporcionais ao uso em ecrã: nave do jogador 48×48 px, inimigo e asteroide 40×40 px, projétil 6×16 px, fundo estelar (tile) 128×128 px. Nenhuma imagem excede as dimensões necessárias para o tamanho a que é desenhada no jogo.
- **Sons:** todos em formato **OGG (Vorbis)**, comprimidos a partir de WAV gerado internamente (sem gravações externas com direitos associados). Duração curta para os efeitos (disparo ~0.15 s, explosão ~0.4 s) e uma música de fundo em loop de ~4 s. Tamanho total dos sons: **≈ 18 KB**.
- **Tamanho total dos assets:** imagens ≈ 2,5 KB + áudio ≈ 18 KB ≈ **20 KB no total**, muito abaixo do limite indicativo de 10 MB.
- Não existem assets no repositório que não sejam usados pelo jogo.

## Observações e lacunas conhecidas

- Os sprites são geométricos/gerados por código (não são ilustrações desenhadas à mão), para manter o foco na mecânica e no tamanho reduzido dos ficheiros.
- Apenas 2 línguas implementadas (mínimo exigido); a estrutura em JSON permite adicionar facilmente mais línguas.
- Não foi ativado GitHub Pages (bónus opcional) — o jogo destina-se a correr localmente, conforme indicado no enunciado.
- Sugestões de melhoria futura: power-ups, mais variedade de inimigos, menu de opções de som.
