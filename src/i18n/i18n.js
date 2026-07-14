// Pequeno helper de internacionalização (i18n).
// As traduções são carregadas como JSON pelo Phaser Loader (ver PreloadScene)
// e guardadas na registry do jogo. Isto evita strings duplicadas espalhadas
// pelo código: todos os textos vêm de assets/i18n/<lang>.json.

export const SUPPORTED_LANGUAGES = ["pt", "en"];
export const DEFAULT_LANGUAGE = "pt";

/**
 * Devolve o texto traduzido para a chave indicada, na língua atualmente
 * selecionada (guardada em game.registry).
 * @param {Phaser.Game} game
 * @param {string} key
 * @returns {string}
 */
export function t(game, key) {
  const lang = getLanguage(game);
  const dict = game.registry.get(`i18n_${lang}`) || {};
  if (Object.prototype.hasOwnProperty.call(dict, key)) {
    return dict[key];
  }
  return key;
}

export function getLanguage(game) {
  return game.registry.get("lang") || DEFAULT_LANGUAGE;
}

export function setLanguage(game, lang) {
  if (!SUPPORTED_LANGUAGES.includes(lang)) return;
  game.registry.set("lang", lang);
}
