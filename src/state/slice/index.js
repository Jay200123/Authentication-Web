/**
 * @file index.js
 * This file exports all the slices custom stateHook and export them making them reusable to other components.
 *
 */
import { useThemeSlice } from "./themeSlice";
import { useDisplayPasswordSlice } from "./displayPasswordSlice";

export { useThemeSlice, useDisplayPasswordSlice };
