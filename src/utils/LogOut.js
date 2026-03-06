import zustand from "../Component/Store/zustand";

export const LogOut = () => {
  const { setUser, setToken, token } = zustand.getState();
  if (token) {
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  }
};
