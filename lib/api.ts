export async function getCampaigns(
  page?: number,
  pageSize?: number,
  status?: "running" | "ended" | "upcoming",
) {
  const params = new URLSearchParams();
  if (page) {
    params.append("page", page.toString());
  }
  if (pageSize) {
    params.append("pageSize", pageSize.toString());
  }
  if (status) {
    params.append("status", status);
  }
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  if (!API_URL) {
    throw new Error("API_URL is not defined");
  }

  const response = await fetch(
    `${API_URL}/api/v2/campaign/all-campaigns?` + params.toString(),
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  const data = await response.json();

  return data;
}

export async function getXAuthURL() {
  try {
    const APP_URL = process.env.NEXT_PUBLIC_APP_URL;
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    if (!APP_URL) {
      throw new Error("APP_URL is not defined");
    }

    if (!API_URL) {
      throw new Error("API_URL is not defined");
    }
    const res = await fetch(
      `${API_URL}/api/connect/twitter/init-twitter-for-campaign-user`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          state: {},
          callbackURL: `${APP_URL}/auth/x`,
        }),
      },
    );
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || data.message);
    }

    return data;
  } catch (error) {
    console.log(error);
  }
}

export async function connectTwitter(
  code: string,
  state: string,
  referralCode?: string,
) {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    if (!API_URL) {
      throw new Error("API_URL is not defined");
    }

    const payload: {
      code: string;
      state: string;
      accessToken: string;
      referralCode?: string;
    } = {
      code,
      state,
      accessToken: "",
    };

    if (referralCode) {
      payload.referralCode = referralCode;
    }

    const res = await fetch(`${API_URL}/api/connect/twitter/connect-twitter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || data.message);
    }

    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
