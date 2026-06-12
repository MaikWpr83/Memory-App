// Imports the helper function for defining a Vite configuration
// Exports the configuration for the project
// Sets the base path for the application.
// This is required if the app is not running in the root directory,
// but is hosted, for example, under “/projects/Memory/”
import { defineConfig } from "vite";
export default defineConfig({
  base: "/projekte/Memory/",
});
