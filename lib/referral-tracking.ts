export function getDeviceInfo(): string {
  if (typeof window === "undefined") return "unknown";

  const userAgent = navigator.userAgent;

  // Mobile detection
  if (/Android/i.test(userAgent)) return "Android";
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "iOS";
  if (/Windows Phone/i.test(userAgent)) return "Windows Phone";

  // Desktop detection
  if (/Windows/i.test(userAgent)) return "Windows";
  if (/Macintosh|Mac OS X/i.test(userAgent)) return "macOS";
  if (/Linux/i.test(userAgent)) return "Linux";

  return "unknown";
}

export function getBrowserInfo(): string {
  if (typeof window === "undefined") return "unknown";

  const userAgent = navigator.userAgent;

  if (userAgent.includes("Chrome") && !userAgent.includes("Edg"))
    return "Chrome";
  if (userAgent.includes("Firefox")) return "Firefox";
  if (userAgent.includes("Safari") && !userAgent.includes("Chrome"))
    return "Safari";
  if (userAgent.includes("Edg")) return "Edge";
  if (userAgent.includes("Opera")) return "Opera";

  return "unknown";
}

export function generateFingerprint(): string {
  if (typeof window === "undefined") return "unknown";

  try {
    const components = [
      navigator.userAgent || "",
      navigator.language || "",
      screen.width + "x" + screen.height,
      new Date().getTimezoneOffset().toString(),
      navigator.platform || "",
      navigator.cookieEnabled.toString(),
      !!window.localStorage,
      !!window.sessionStorage,
      navigator.hardwareConcurrency || 0,
    ];

    // Try canvas fingerprinting but handle failures gracefully
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.textBaseline = "top";
        ctx.font = "14px Arial";
        ctx.fillText("fp", 2, 2);
        components.push(canvas.toDataURL());
      }
    } catch {
      // Canvas fingerprinting blocked or failed - that's fine
    }

    const fingerprint = components.join("|");

    // Better hash function (djb2)
    let hash = 5381;
    for (let i = 0; i < fingerprint.length; i++) {
      hash = (hash << 5) + hash + fingerprint.charCodeAt(i);
    }

    return Math.abs(hash >>> 0).toString(36);
  } catch {
    // Fallback to timestamp-based identifier
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  }
}

export async function recordReferralVisit(referralCode: string): Promise<void> {
  try {
    // Store referral code for later use during signup
    const { storeReferralCode } = await import("./referral-storage");
    storeReferralCode(referralCode);

    const payload = {
      referralCode,
      device: getDeviceInfo(),
      browser: getBrowserInfo(),
      fingerprint: generateFingerprint(),
      url: window.location.href,
    };

    await fetch("/api/referrals/record-visit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("Failed to record referral visit:", error);
  }
}
