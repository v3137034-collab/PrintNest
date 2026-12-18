
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { api } from "@printnest/shared-ui/services/api";

const AuthContext = createContext(null);

const ACCESS_KEY = "printnest_access";
const REFRESH_KEY = "printnest_refresh";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [accessToken, setAccessToken] = useState(
    () => sessionStorage.getItem(ACCESS_KEY)
  );

  const [loading, setLoading] = useState(true);

  const clearSession = () => {
    sessionStorage.removeItem(ACCESS_KEY);
    sessionStorage.removeItem(REFRESH_KEY);

    setAccessToken(null);
    setUser(null);
  };

  const fetchProfile = async (token) => {
    return api.get("/api/accounts/profile/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };

  useEffect(() => {
    const handleTokenRefresh = (event) => {
      if (event.detail?.authType === "customer") {
        setAccessToken(event.detail.accessToken);
      }
    };

    window.addEventListener(
      "printnest-token-refreshed",
      handleTokenRefresh
    );

    return () => {
      window.removeEventListener(
        "printnest-token-refreshed",
        handleTokenRefresh
      );
    };
  }, []);

  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      if (!accessToken) {
        setLoading(false);
        return;
      }

      try {
        const profile = await fetchProfile(accessToken);

        if (active) {
          setUser(profile);
        }
      } catch {
        if (active) {
          clearSession();
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    const tokens = await api.post("/api/accounts/login/", {
      username: email.trim().toLowerCase(),
      password,
    });

    sessionStorage.setItem(ACCESS_KEY, tokens.access);
    sessionStorage.setItem(REFRESH_KEY, tokens.refresh);

    setAccessToken(tokens.access);

    try {
      const profile = await fetchProfile(tokens.access);
      setUser(profile);
      return profile;
    } catch (error) {
      clearSession();
      throw error;
    }
  };

  const register = async (formData) => {
    return api.post("/api/accounts/register/", formData);
  };

  const logout = async () => {
    const refresh = sessionStorage.getItem(REFRESH_KEY);

    try {
      if (refresh && accessToken) {
        await api.post(
          "/api/accounts/logout/",
          { refresh },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
      }
    } finally {
      clearSession();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        isAuthenticated: Boolean(user && accessToken),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
