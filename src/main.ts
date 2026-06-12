// Imports the application's global styles and the router entry point
import "./styles/main.scss";
import { startRouter } from "./app/router";

/**
 * Initializes the application
 */
function initApp(): void {
  const appRoot = document.getElementById("app");
  if (!appRoot) {
    return;
  }

  startRouter(appRoot);
}

initApp();
