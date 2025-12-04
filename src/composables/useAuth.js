import { ref } from 'vue';
import api from '../plugins/axios';

const user = ref(null);
const token = ref(localStorage.getItem("token") || null);

export function useAuth() {

  const login = async (email, password) => {
    const res = await api.post("/login", { email, password });

    token.value = res.data.token;
    user.value = res.data.user;

    localStorage.setItem("token", token.value);
    localStorage.setItem("userRole", user.value.role); // <-- IMPORTANT
  };

  const logout = async () => {
    await api.post("/logout");
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");

    token.value = null;
    user.value = null;
  };

  const getMe = async () => {
    const res = await api.get("/me");
    user.value = res.data;
  };

  return { user, token, login, logout, getMe };
}
