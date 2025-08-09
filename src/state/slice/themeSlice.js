export const useThemeSlice = (set) => ({
  isDarkMode: false,
  toggleDarkMode: () => {
    set((state) => ({
      isDarkMode: !state.isDarkMode,
    }));
  },
});
