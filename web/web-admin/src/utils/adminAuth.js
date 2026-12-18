
const TOKEN_KEY = "printnest_admin_token";
const REFRESH_KEY = "printnest_admin_refresh";

export const saveAdminToken = (access, refresh) => {
  localStorage.setItem(TOKEN_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
};

export const getAdminToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const getAdminRefreshToken = () => {
  return localStorage.getItem(REFRESH_KEY);
};

export const removeAdminToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
};
