export const tokenStorageKey = "itube_token";

export interface AuthSession {
  sub: string;
  email: string;
  handle: string;
}

export const getStoredToken = () => {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(tokenStorageKey);
};

export const setStoredToken = (token: string) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(tokenStorageKey, token);
};

export const decodeToken = (token: string | null): AuthSession | null => {
  if (!token) {
    return null;
  }

  const parts = token.split(".");

  if (parts.length < 2) {
    return null;
  }

  try {
    const payload = JSON.parse(atob(parts[1])) as Partial<AuthSession>;

    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.handle !== "string"
    ) {
      return null;
    }

    return {
      sub: payload.sub,
      email: payload.email,
      handle: payload.handle
    };
  } catch {
    return null;
  }
};
