"use server";

import { defaultSession, SessionData, sessionOptions } from "@/lib/session";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getSession(
  client: boolean = false,
): Promise<SessionData | Pick<SessionData, "isLoggedIn" | "user">> {
  const session = await getIronSession<SessionData>(
    await cookies(),
    sessionOptions,
  );

  if (!session.isLoggedIn) {
    session.isLoggedIn = defaultSession.isLoggedIn;
  }

  if (client) {
    const { isLoggedIn, user } = session;
    return { isLoggedIn, user } as Pick<SessionData, "isLoggedIn" | "user">;
  }
  return session;
}

export async function saveSession(access: string, refresh: string) {
  try {
    const session = (await getSession(
      false,
    )) as unknown as import("iron-session").IronSession<SessionData>;

    if (!access || !refresh) {
      console.log("Access or refresh token is missing");
      return;
    }

    session.access = access;
    session.refresh = refresh;
    session.isLoggedIn = true;

    await session.save();
    redirect("/");
  } catch (error) {
    console.log(error);
  }
  redirect("/");
}

export async function updateSession(access: string, refresh?: string) {
  const session = (await getSession(
    false,
  )) as unknown as import("iron-session").IronSession<SessionData>;

  if (!access) {
    console.log("Access token is missing");
    return;
  }

  session.access = access;
  if (refresh) {
    session.refresh = refresh;
  }
  session.isLoggedIn = true;

  await session.save();
}

export async function logout() {
  try {
    console.log("Logging out");
    const session = (await getSession(
      false,
    )) as unknown as import("iron-session").IronSession<SessionData>;

    await session.destroy();
  } catch (error) {
    console.error("Logout error:", error);
    // Continue to redirect even if session destroy fails
  }
}

export async function connectWallet(
  walletAddress: string | undefined,
  solanaWalletAddress: string | undefined,
) {
  try {
    // Validate input parameters
    if (!walletAddress && !solanaWalletAddress) {
      throw new Error("At least one wallet address must be provided");
    }

    // Get and validate session
    const session = (await getSession(
      false,
    )) as unknown as import("iron-session").IronSession<SessionData>;

    if (!session.isLoggedIn || !session.access) {
      throw new Error("User is not logged in or session has expired");
    }

    // Validate environment
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    if (!API_URL) {
      throw new Error("API_URL is not defined");
    }

    // Validate wallet addresses format (basic validation)
    if (walletAddress && !walletAddress.startsWith("0x")) {
      throw new Error("Invalid EVM wallet address format");
    }

    // Make API request with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    console.log("payload", {
      accessToken: session.access,
      walletAddress: walletAddress || "",
      solanaWalletAddress: solanaWalletAddress || "",
    });

    const res = await fetch(`${API_URL}/api/connect/twitter/connect-wallet/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        accessToken: session.access,
        walletAddress: walletAddress || "",
        solanaWalletAddress: solanaWalletAddress || "",
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const data = await res.json();

    if (!res.ok) {
      console.error("Failed to connect wallet:", data);
      const errorMessage =
        data.error || data.message || "Failed to connect wallet";
      throw new Error(errorMessage);
    }

    console.log("response success", data);

    return data;
  } catch (error) {
    // Re-throw error with more context
    if (error instanceof Error) {
      if (error.name === "AbortError") {
        throw new Error(
          "Wallet connection request timed out. Please try again.",
        );
      }
      throw error;
    }
    throw new Error("An unexpected error occurred while connecting wallet");
  }
}
