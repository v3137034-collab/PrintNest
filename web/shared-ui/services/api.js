
const API_BASE_URL = "http://127.0.0.1:8000";

async function refreshAccessToken(authType) {
  const isAdmin = authType === "admin";

  const storage = isAdmin ? localStorage : sessionStorage;

  const refreshKey = isAdmin
    ? "printnest_admin_refresh"
    : "printnest_refresh";

  const accessKey = isAdmin
    ? "printnest_admin_token"
    : "printnest_access";

  const refresh = storage.getItem(refreshKey);

  if (!refresh) {
    throw new Error("Session expired. Please log in again.");
  }

  const response = await fetch(
    `${API_BASE_URL}/api/accounts/token/refresh/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refresh }),
    }
  );

  const data = await response.json();

  if (!response.ok || !data.access) {
    storage.removeItem(accessKey);
    storage.removeItem(refreshKey);

    throw new Error("Session expired. Please log in again.");
  }

  storage.setItem(accessKey, data.access);

  if (data.refresh) {
    storage.setItem(refreshKey, data.refresh);
  }

  window.dispatchEvent(
    new CustomEvent("printnest-token-refreshed", {
      detail: {
        authType,
        accessToken: data.access,
      },
    })
  );

  return data.access;
}

async function apiRequest(endpoint, options = {}, retry = true) {
  const isFormData =
    typeof FormData !== "undefined" &&
    options.body instanceof FormData;

  const headers = { ...options.headers };

  if (isFormData) {
    delete headers["Content-Type"];
    delete headers["content-type"];
  } else if (
    options.body !== undefined &&
    !headers["Content-Type"]
  ) {
    headers["Content-Type"] = "application/json";
  }

  let authType = null;

  const authorization = headers.Authorization ||
    headers.authorization;

  if (authorization?.startsWith("Bearer ")) {
    const token = authorization.substring(7);

    if (token === localStorage.getItem("printnest_admin_token")) {
      authType = "admin";
    } else if (token === sessionStorage.getItem("printnest_access")) {
      authType = "customer";
    }
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  if (
    response.status === 401 &&
    retry &&
    authType &&
    !endpoint.includes("/token/refresh/")
  ) {
    try {
      const newToken = await refreshAccessToken(authType);

      headers.Authorization = `Bearer ${newToken}`;
      delete headers.authorization;

      return apiRequest(
        endpoint,
        {
          ...options,
          headers,
        },
        false
      );
    } catch (error) {
      throw error;
    }
  }

  const contentType = response.headers.get("content-type") || "";

  const data = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    const message =
      data?.detail ||
      data?.error ||
      (data ? JSON.stringify(data) : "Something went wrong");

    throw new Error(message);
  }

  return data;
}

function prepareBody(body) {
  if (body instanceof FormData) {
    return body;
  }

  return JSON.stringify(body);
}

export const api = {
  get: (endpoint, options = {}) =>
    apiRequest(endpoint, options),

  post: (endpoint, body, options = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: "POST",
      body: prepareBody(body),
    }),

  put: (endpoint, body, options = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: "PUT",
      body: prepareBody(body),
    }),

  patch: (endpoint, body, options = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: "PATCH",
      body: prepareBody(body),
    }),

  delete: (endpoint, options = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: "DELETE",
    }),
};
