export const useDisplayPasswordSlice = (set) => ({
  isPasswordVisible: false,
  isConfirmPasswordVisible: false,

  togglePassword: () => {
    set((state) => ({
      isPasswordVisible: !state.isPasswordVisible,
    }));
  },

  togglePasswordConfirm: () => {
    set((state) => ({
      isConfirmPasswordVisible: !state.isConfirmPasswordVisible,
    }));
  },
});
