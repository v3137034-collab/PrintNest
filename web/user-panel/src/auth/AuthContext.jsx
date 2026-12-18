
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { api } from "@printnest/shared-ui/services/api";

import {
  getToken,
  getRefreshToken,
  saveTokens,
  removeToken,
} from "../utils/jwt";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [accessToken, setAccessToken] = useState(
    () => getToken()
  );

  const [loading, setLoading] = useState(true);

  const clearSession = () => {
    removeToken();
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

  // Listen for automatic token refresh.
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

  // Restore customer session.
  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      const access = getToken();
      const refresh = getRefreshToken();

      if (!access || !refresh) {
        clearSession();
        setLoading(false);
        return;
      }

      try {
        const profile = await fetchProfile(access);

        if (active) {
          setUser(profile);
          setAccessToken(getToken());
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

  // Customer login.
  const login = async (email, password) => {
    const tokens = await api.post("/api/accounts/login/", {
      username: email.trim().toLowerCase(),
      password,
    });

    saveTokens(tokens.access, tokens.refresh);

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

  // Customer logout.
  const logout = async () => {
    const access = getToken();
    const refresh = getRefreshToken();

    try {
      if (access && refresh) {
        await api.post(
          "/api/accounts/logout/",
          { refresh },
          {
            headers: {
              Authorization: `Bearer ${access}`,
            },
          }
        );
      }
    } finally {
      clearSession();
    }
  };

  // Update customer profile.
  const updateProfile = async (profileData) => {
    const access = getToken();

    const updatedUser = await api.patch(
      "/api/accounts/profile/",
      profileData,
      {
        headers: {
          Authorization: `Bearer ${access}`,
        },
      }
    );

    setUser(updatedUser);

    return updatedUser;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        isAuthenticated: Boolean(user && accessToken),
        login,
        logout,
        updateProfile,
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
