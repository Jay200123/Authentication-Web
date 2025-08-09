import { api } from "../api/index.js";

export const useAuthStore = (_set) => ({
  auth: {
    user: null,
    token: null,
  },

  register: async (payload) => {
    const res = await api.post("/add/user", payload);

    return res.data;
  },

  login: async (email, password) => {
    const response = await api.post("/login", { email, password });

    _set({
      auth: {
        user: response?.data?.details?.data?.user[0],
        token: response.data?.details?.data?.access_token,
      },
    });

    return response.data?.details?.data?.user[0] || null;
  },

  logout: async () => {
    await api.post("/logout");

    _set({
      auth: {
        user: null,
        token: null,
      },
    });
  },
});
