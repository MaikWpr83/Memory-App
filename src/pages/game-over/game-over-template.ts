import type { GameResult } from "../../app/game-result";
import type { ThemeOption } from "../../app/game-settings";
import {
  applyTemplateTokens,
  readTemplatePartial,
} from "../../app/template-utils";
import { resolveTheme } from "../../app/theme-assets";
import confettiAsset from "../../../puplic/designs/theme_1/Confetti.svg?url";
import codeVibesPlayerLabelIconRaw from "../../../puplic/designs/theme_1/label.svg?raw";
import foodsPlayerLabelIconRaw from "../../../puplic/designs/theme_2/Frame 614.svg?raw";
import gamingPlayerLabelIconRaw from "../../../puplic/designs/theme_3/Frame 614.svg?raw";
import backToGameButtonSprite from "../../../puplic/designs/theme_1/back-to-game-button.svg";
import codeVibesWinnerBluePawnSprite from "../../../puplic/designs/theme_1/player-blue.svg";
import codeVibesWinnerOrangePawnSprite from "../../../puplic/designs/theme_1/player-orange.svg";
import codeVibesWinnerBlueTitleSprite from "../../../puplic/designs/theme_1/winner-blue-player.svg";
import codeVibesWinnerOrangeTitleSprite from "../../../puplic/designs/theme_1/winner-orange-player.svg";
import codeVibesDrawTitleSprite from "../../../puplic/designs/theme_1/draw-title.svg";
import codeVibesDrawPawnSprite from "../../../puplic/designs/theme_1/draw-pawn.svg";
import foodsHomeButtonSprite from "../../../puplic/designs/theme_2/home-button.svg";
import foodsWinnerBluePlayerSprite from "../../../puplic/designs/theme_2/player-blue.svg";
import foodsWinnerOrangePlayerSprite from "../../../puplic/designs/theme_2/player-orange.svg";
import foodsDrawSprite from "../../../puplic/designs/theme_2/draw.svg";
import gamingTrophySprite from "../../../puplic/designs/theme_3/pokal.svg";
import gamingHomeButtonSprite from "../../../puplic/designs/theme_3/home-button.svg";
import gamingDrawSprite from "../../../puplic/designs/theme_3/draw.svg";
import gameOverTemplateMarkup from "./game-over-template.html?raw";
import gameOverPartialsMarkup from "./game-over-partials.html?raw";
const GAME_OVER_CONFETTI_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-confetti",
);
const GAME_OVER_WINNER_CODE_VIBES_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-winner-code-vibes",
);
const GAME_OVER_WINNER_FOODS_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-winner-foods",
);
const GAME_OVER_WINNER_GAMING_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-winner-gaming",
);
const GAME_OVER_WINNER_PLAYER_ICON_CODE_VIBES_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-winner-player-icon-code-vibes",
);
const GAME_OVER_WINNER_PLAYER_ICON_FOODS_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-winner-player-icon-foods",
);
const GAME_OVER_WINNER_PLAYER_ICON_GAMING_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-winner-player-icon-gaming",
);
const GAME_OVER_SUMMARY_FOODS_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-summary-foods",
);
const GAME_OVER_SUMMARY_CODE_VIBES_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-summary-code-vibes",
);
const GAME_OVER_SUMMARY_GAMING_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-summary-gaming",
);
const GAME_OVER_SUMMARY_GAMING_ROW_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-summary-gaming-row",
);
const GAME_OVER_SUMMARY_FOODS_ROW_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-summary-foods-row",
);
const GAME_OVER_SUMMARY_CODE_VIBES_ROW_TEMPLATE = readTemplatePartial(
  gameOverPartialsMarkup,
  "game-over-summary-code-vibes-row",
);

/**
 * Builds the game-over and winner markup for the selected theme.
 *
 * @param result Final score result.
 * @param theme Selected game theme.
 * @returns Game-over screen HTML string.
 */
export function createGameOverTemplate(
  result: GameResult,
  theme: ThemeOption | null,
): string {
  const resolvedTheme = resolveTheme(theme);
  const isFoodsTheme = resolvedTheme === "foods";
  const isGamingTheme = resolvedTheme === "gaming";
  const winner = getWinnerPresentation(result);
  const scoreSummary = createScoreSummaryMarkup(result, resolvedTheme);

  return applyTemplateTokens(gameOverTemplateMarkup, {
    BACK_HOME_BUTTON_IMAGE_CLASS_NAME:
      readBackHomeButtonImageClassName(isFoodsTheme),
    BACK_HOME_BUTTON_SRC: readBackHomeButtonSprite(isFoodsTheme, isGamingTheme),
    CONFETTI_MARKUP:
      isFoodsTheme || isGamingTheme ? "" : createConfettiMarkup(),
    SCORE_SUMMARY_MARKUP: scoreSummary,
    THEME_CLASS_NAME: isFoodsTheme
      ? "game-over-screen--foods"
      : isGamingTheme
        ? "game-over-screen--gaming"
        : "game-over-screen--code-vibes",
    WINNER_CONTENT_MARKUP: createWinnerContentMarkup(
      winner,
      isFoodsTheme,
      isGamingTheme,
    ),
  });
}

function createWinnerContentMarkup(
  winner: WinnerPresentation,
  isFoodsTheme: boolean,
  isGamingTheme: boolean,
): string {
  if (isGamingTheme) {
    return createGamingWinnerContentMarkup(winner);
  }

  if (isFoodsTheme) {
    return createFoodsWinnerContentMarkup(winner);
  }

  return createCodeVibesWinnerContentMarkup(winner);
}

function createConfettiMarkup(): string {
  return applyTemplateTokens(GAME_OVER_CONFETTI_TEMPLATE, {
    CONFETTI_SRC: confettiAsset,
  });
}

function createCodeVibesWinnerTitleMarkup(winner: WinnerPresentation): string {
  const isOrangeWinner =
    winner.className === "game-over-screen__winner-player--orange";

  const titleImage = winner.isDraw
    ? codeVibesDrawTitleSprite
    : isOrangeWinner
      ? codeVibesWinnerOrangeTitleSprite
      : codeVibesWinnerBlueTitleSprite;

  return `
    <img
      class="game-over-screen__winner-title-image"
      src="${titleImage}"
      alt="${winner.label}"
    />
  `;
}

function createCodeVibesWinnerContentMarkup(
  winner: WinnerPresentation,
): string {
  return applyTemplateTokens(GAME_OVER_WINNER_CODE_VIBES_TEMPLATE, {
    WINNER_TITLE_MARKUP: createCodeVibesWinnerTitleMarkup(winner),

    PLAYER_ICON_MARKUP: createCodeVibesWinnerPlayerIconMarkup(winner),
  });
}

function createFoodsWinnerContentMarkup(winner: WinnerPresentation): string {
  if (winner.isDraw) {
    return `
      <div class="game-over-screen__winner-icon">
        <img
          class="game-over-screen__winner-icon-image"
          src="${foodsDrawSprite}"
          alt="It's a DRAW"
        />
      </div>
    `;
  }

  return applyTemplateTokens(GAME_OVER_WINNER_FOODS_TEMPLATE, {
    PLAYER_ICON_MARKUP: createFoodsWinnerPlayerIconMarkup(winner),
    WINNER_LABEL: winner.label,
    WINNER_PLAYER_CLASS_NAME: winner.className,
    WINNER_PREFIX_MARKUP:
      '<p class="game-over-screen__winner-prefix">The winner is</p>',
  });
}

function createGamingWinnerContentMarkup(winner: WinnerPresentation): string {
  if (winner.isDraw) {
    return `
      <p class="game-over-screen__winner-prefix">
        It's a
      </p>

      <p class="game-over-screen__winner-player game-over-screen__winner-player--draw">
        DRAW
      </p>

      <div class="game-over-screen__winner-icon">
        <img
          class="game-over-screen__winner-icon-image"
          src="${gamingDrawSprite}"
          alt="Draw"
        />
      </div>
    `;
  }

  return applyTemplateTokens(GAME_OVER_WINNER_GAMING_TEMPLATE, {
    PLAYER_ICON_MARKUP: createGamingWinnerPlayerIconMarkup(winner),

    WINNER_LABEL: winner.label,

    WINNER_PLAYER_CLASS_NAME: winner.className,

    WINNER_PREFIX_MARKUP:
      '<p class="game-over-screen__winner-prefix">The winner is</p>',
  });
}

function createGamingWinnerPlayerIconMarkup(
  winner: WinnerPresentation,
): string {
  const iconSrc = winner.isDraw ? gamingDrawSprite : gamingTrophySprite;

  return applyTemplateTokens(GAME_OVER_WINNER_PLAYER_ICON_GAMING_TEMPLATE, {
    WINNER_ICON_SRC: iconSrc,
    WINNER_ICON_ALT: winner.isDraw ? "Draw" : "Winner Trophy",
  });
}

function createFoodsWinnerPlayerIconMarkup(winner: WinnerPresentation): string {
  const isOrangeWinner =
    winner.className === "game-over-screen__winner-player--orange";
  return applyTemplateTokens(GAME_OVER_WINNER_PLAYER_ICON_FOODS_TEMPLATE, {
    WINNER_ICON_ALT: isOrangeWinner ? "Orange player icon" : "Blue player icon",
    WINNER_ICON_SRC: isOrangeWinner
      ? foodsWinnerOrangePlayerSprite
      : foodsWinnerBluePlayerSprite,
  });
}

function createCodeVibesWinnerPlayerIconMarkup(
  winner: WinnerPresentation,
): string {
  const isOrangeWinner =
    winner.className === "game-over-screen__winner-player--orange";

  const iconImage = winner.isDraw
    ? codeVibesDrawPawnSprite
    : isOrangeWinner
      ? codeVibesWinnerOrangePawnSprite
      : codeVibesWinnerBluePawnSprite;

  return applyTemplateTokens(GAME_OVER_WINNER_PLAYER_ICON_CODE_VIBES_TEMPLATE, {
    WINNER_ICON_ALT: winner.isDraw
      ? "Draw icon"
      : isOrangeWinner
        ? "Orange player icon"
        : "Blue player icon",

    WINNER_ICON_SRC: iconImage,
  });
}

function createCodeVibesPlayerLabelIconMarkup(): string {
  return codeVibesPlayerLabelIconRaw
    .replace(/fill="#2BB1FF"/gi, 'fill="currentColor"')
    .trim();
}

function createFoodsPlayerLabelIconMarkup(): string {
  return foodsPlayerLabelIconRaw
    .replace(/fill="#097FC5"/gi, 'fill="currentColor"')
    .trim();
}

function createGamingPlayerLabelIconMarkup(): string {
  return gamingPlayerLabelIconRaw
    .replace(/fill="#097FC5"/gi, 'fill="currentColor"')
    .trim();
}

function createScoreSummaryMarkup(
  result: GameResult,
  theme: ThemeOption,
): string {
  if (theme === "foods") {
    return createFoodsScoreSummaryMarkup(result);
  }

  if (theme === "gaming") {
    return createGamingScoreSummaryMarkup(result);
  }

  return createCodeVibesScoreSummaryMarkup(result);
}

function createGamingScoreRow(
  playerColor: "blue" | "orange",
  playerScore: number,
  playerLabelIcon: string,
): string {
  return applyTemplateTokens(GAME_OVER_SUMMARY_GAMING_ROW_TEMPLATE, {
    PLAYER_COLOR: playerColor,
    PLAYER_LABEL_ICON: playerLabelIcon,
    PLAYER_SCORE: String(playerScore),
  });
}

function createGamingScoreSummaryMarkup(result: GameResult): string {
  const playerLabelIcon = createGamingPlayerLabelIconMarkup();

  return applyTemplateTokens(GAME_OVER_SUMMARY_GAMING_TEMPLATE, {
    GAMING_BLUE_SCORE_ROW: createGamingScoreRow(
      "blue",
      result.blueScore,
      playerLabelIcon,
    ),

    GAMING_ORANGE_SCORE_ROW: createGamingScoreRow(
      "orange",
      result.orangeScore,
      playerLabelIcon,
    ),
  });
}

function createFoodsScoreSummaryMarkup(result: GameResult): string {
  const playerLabelIcon = createFoodsPlayerLabelIconMarkup();
  return applyTemplateTokens(GAME_OVER_SUMMARY_FOODS_TEMPLATE, {
    FOODS_BLUE_SCORE_ROW: createFoodsScoreRow(
      "blue",
      result.blueScore,
      playerLabelIcon,
    ),
    FOODS_ORANGE_SCORE_ROW: createFoodsScoreRow(
      "orange",
      result.orangeScore,
      playerLabelIcon,
    ),
  });
}

function createFoodsScoreRow(
  playerColor: "blue" | "orange",
  playerScore: number,
  playerLabelIcon: string,
): string {
  return applyTemplateTokens(GAME_OVER_SUMMARY_FOODS_ROW_TEMPLATE, {
    PLAYER_COLOR: playerColor,
    PLAYER_LABEL_ICON: playerLabelIcon,
    PLAYER_SCORE: String(playerScore),
  });
}

function createCodeVibesScoreSummaryMarkup(result: GameResult): string {
  const playerLabelIcon = createCodeVibesPlayerLabelIconMarkup();
  return applyTemplateTokens(GAME_OVER_SUMMARY_CODE_VIBES_TEMPLATE, {
    CODE_VIBES_BLUE_SCORE_ROW: createCodeVibesScoreRow(
      "blue",
      "Blue",
      result.blueScore,
      playerLabelIcon,
    ),
    CODE_VIBES_ORANGE_SCORE_ROW: createCodeVibesScoreRow(
      "orange",
      "Orange",
      result.orangeScore,
      playerLabelIcon,
    ),
  });
}

function createCodeVibesScoreRow(
  playerColor: "blue" | "orange",
  playerName: string,
  playerScore: number,
  playerLabelIcon: string,
): string {
  return applyTemplateTokens(GAME_OVER_SUMMARY_CODE_VIBES_ROW_TEMPLATE, {
    PLAYER_COLOR: playerColor,
    PLAYER_LABEL_ICON: playerLabelIcon,
    PLAYER_NAME: playerName,
    PLAYER_SCORE: String(playerScore),
  });
}

function readBackHomeButtonSprite(
  isFoodsTheme: boolean,
  isGamingTheme: boolean,
): string {
  if (isFoodsTheme) {
    return foodsHomeButtonSprite;
  }

  if (isGamingTheme) {
    return gamingHomeButtonSprite;
  }

  return backToGameButtonSprite;
}

function readBackHomeButtonImageClassName(isFoodsTheme: boolean): string {
  if (isFoodsTheme) {
    return "game-over-screen__back-home-button-image game-over-screen__back-home-button-image--foods";
  }

  return "game-over-screen__back-home-button-image";
}

interface WinnerPresentation {
  isDraw: boolean;
  className: string;
  label: string;
}

function getWinnerPresentation(result: GameResult): WinnerPresentation {
  if (result.blueScore > result.orangeScore) {
    return {
      isDraw: false,
      className: "game-over-screen__winner-player--blue",
      label: "BLUE PLAYER",
    };
  }

  if (result.orangeScore > result.blueScore) {
    return {
      isDraw: false,
      className: "game-over-screen__winner-player--orange",
      label: "ORANGE PLAYER",
    };
  }

  return {
    isDraw: true,
    className: "game-over-screen__winner-player--draw",
    label: "It's a DRAW",
  };
}
