import { hasCompleteSettings } from "./game-settings";
import { hasGameResult } from "./game-result";
import { mountGamePage } from "../pages/game/game-page";
import { mountGameOverPage } from "../pages/game-over/game-over-page";
import { mountHomePage } from "../pages/home/home-page";
import { mountSettingsPage } from "../pages/settings/settings-page";

type RouteName = "game" | "game-over" | "home" | "settings";

/**
 * Starts hash-based routing and renders the initial screen.
 *
 * @param target Root element that receives route content.
 */
export function startRouter(target: HTMLElement): void {
  renderRoute(target);
  window.addEventListener("hashchange", () => {
    renderRoute(target);
  });
}

/**
 * Renders (displays) the current route in the application.
 *
 * @param target - The HTML element into which the route's content is rendered
 */
function renderRoute(target: HTMLElement): void {
  const routeName = readRoute();
  const routeRenderer = ROUTE_RENDERERS[routeName];
  routeRenderer(target);
}

/**
 * Renders the application's game page.
 *
 * @param target - The HTML element into which the game page is rendered
 */
function renderGameRoute(target: HTMLElement): void {
  if (!hasCompleteSettings()) {
    window.location.hash = "#settings";
    return;
  }

  mountGamePage(target);
}

/**
 * Rendert die Game-Over-Seite der Anwendung.
 *
 * @param target - Das HTML-Element, in das die Game-Over-Seite gerendert wird
 */
function renderGameOverRoute(target: HTMLElement): void {
  if (!hasCompleteSettings()) {
    window.location.hash = "#settings";
    return;
  }

  if (!hasGameResult()) {
    window.location.hash = "#game";
    return;
  }

  mountGameOverPage(target);
}

/**
 * Reads the current route from the URL (hash portion).
 *
 * @returns RouteName - The internal name of the current route
 */
function readRoute(): RouteName {
  const hash = window.location.hash.toLowerCase();
  return ROUTE_HASH_MAP[hash] ?? "home";
}

/**
 * Mapping table that maps URL hash values (e.g., “#game”)
 * to internal route names within the application.
 * Example:
 * “#game” → ‘game’
 * “#settings” → “settings”
 */
const ROUTE_HASH_MAP: Partial<Record<string, RouteName>> = {
  "#game": "game",
  "#game-over": "game-over",
  "#home": "home",
  "#settings": "settings",
};

/**
 * Mapping table that associates a render function with each route name.
 */
const ROUTE_RENDERERS: Record<RouteName, (target: HTMLElement) => void> = {
  game: renderGameRoute,
  "game-over": renderGameOverRoute,
  home: mountHomePage,
  settings: mountSettingsPage,
};
