
const ACCESS_TOKEN_KEY = "printnest_access";
const REFRESH_TOKEN_KEY = "printnest_refresh";

export const saveTokens = (access, refresh) => {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, access);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, refresh);
};

export const saveAccessToken = (access) => {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, access);
};

export const getToken = () => {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
};

export const getRefreshToken = () => {
  return sessionStorage.getItem(REFRESH_TOKEN_KEY);
};

export const removeToken = () => {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
};
