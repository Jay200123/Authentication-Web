import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createJSONStorage } from "zustand/middleware";
import { useThemeSlice, useDisplayPasswordSlice } from "@slice";
import { useAuthStore } from "@store";

/**  Zustand store for managing application state
 * This store can be used to manage global state across the application
 * It uses Zustand's persist middleware to store state in localStorage
 * This allows the state to persist across page reloads
 */
export const useStore = create()(
  persist(
    (...a) => ({
      /**
       * Set up custom Slice StateHooks here...
       * ex. useSliceStore(...a)
       * This is where you can define your state slices
       * The (...a) syntax is a rest parameter
       * that allows you to pass any number of arguments like set, get, and state to the store for custom hooks.
       */
      ...useThemeSlice(...a),
      ...useDisplayPasswordSlice(...a),

      /**
       * Set up custom Store Hooks here...
       * ex. useAuthStore(...a)
       */
      ...useAuthStore(...a),
    }),
    /**
     * Persist configuration
     * This configuration uses Zustand's persist middleware
     * to store the state in localStorage.
     * name: "storage" is the key under which the state will be stored.
     * The state will be serialized to JSON format
     * using createJSONStorage.
     */
    {
      name: "storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
