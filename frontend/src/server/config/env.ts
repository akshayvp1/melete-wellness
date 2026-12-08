import "server-only";

/** Server-only configuration. Read once, validated, never sent to the browser. */

function clean(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']|["']$/g, "").trim();
}

/** Accepts the value as Postman's {{base_url}}, with or without /api/external. */
function normaliseBaseUrl(raw: string): string {
  if (!raw) return "";
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol
    .replace(/\/+$/, "")
    .replace(/\/api\/external$/i, "")
    .replace(/\/api$/i, "");
}

export interface CounsellorApiConfig {
  /** e.g. https://backend.meletewellness.com/api/external */
  baseUrl: string;
  authKey: string;
}

export function getCounsellorApiConfig(): CounsellorApiConfig {
  const base = normaliseBaseUrl(clean(process.env.COUNSELLOR_API_BASE_URL));
  const authKey = clean(process.env.COUNSELLOR_API_AUTH_KEY);

  if (!base || !authKey) {
    throw new Error(
      "Counsellor API is not configured: set COUNSELLOR_API_BASE_URL and COUNSELLOR_API_AUTH_KEY."
    );
  }

  return { baseUrl: `${base}/api/external`, authKey };
}

/** Splits a comma- or newline-separated env value into a clean list. */
function list(value: string | undefined): string[] {
  return clean(value)
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export interface AppLinksConfig {
  /** iOS app IDs in the form TEAMID.bundle.id, e.g. ABCDE12345.com.melete */
  iosAppIds: string[];
  /** SHA-256 signing-certificate fingerprints of the Android app (AA:BB:…) */
  androidFingerprints: string[];
}

/** Settings for iOS Universal Links and Android App Links (not secret). */
export function getAppLinksConfig(): AppLinksConfig {
  return {
    iosAppIds: list(process.env.IOS_APP_IDS),
    androidFingerprints: list(process.env.ANDROID_SHA256_CERT_FINGERPRINTS).map((f) =>
      f.toUpperCase()
    ),
  };
}
