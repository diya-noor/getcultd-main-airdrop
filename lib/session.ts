import { SessionOptions } from "iron-session";

const ACCESS_TOKEN_EXPIRATION_MS = 1000 * 60 * 60; // 1 hour

export interface SessionData {
  access?: string;
  refresh?: string;
  isLoggedIn: boolean;
  issuedAt?: number;
  expiresAt?: number;
  user?: { id?: string; username?: string } | null;
}

export const defaultSession: SessionData = {
  isLoggedIn: false,
  user: null,
};

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET!,
  cookieName: "cultd_session",
  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  },
};

export async function refreshToken(refreshToken: string) {
  const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "https://api.staging.getcultd.com";
  try {
    const refreshRes = await fetch(`${API_URL}/api/auth/refresh`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    });

    if (!refreshRes.ok) {
      throw new Error("Failed to refresh token");
    }

    const refreshData = await refreshRes.json();
    return refreshData.data;
  } catch (error) {
    console.error("Token refresh failed:", error);
    throw error;
  }
}

export async function fetchWithAuth(
  input: RequestInfo | URL,
  init: RequestInit = {},
) {
  const { getIronSession } = await import("iron-session");
  const { cookies } = await import("next/headers");
  const session = (await getIronSession<SessionData>(
    await cookies(),
    sessionOptions,
  )) as unknown as import("iron-session").IronSession<SessionData>;

  const doFetch = async (access?: string) => {
    const headers = new Headers(init.headers || {});
    if (access) headers.set("Authorization", `Bearer ${access}`);
    return fetch(input, { ...init, headers });
  };

  let res = await doFetch(session.access);
  if (res.status !== 401) return res;

  if (!session.refresh) return res;
  try {
    const refreshed = await refreshToken(session.refresh);
    session.access = refreshed.access;
    if (refreshed.refresh) session.refresh = refreshed.refresh;
    session.issuedAt = Date.now();
    session.expiresAt = Date.now() + ACCESS_TOKEN_EXPIRATION_MS;
    await session.save();
    res = await doFetch(session.access);
    return res;
  } catch {
    await session.destroy();
    return res;
  }
}
