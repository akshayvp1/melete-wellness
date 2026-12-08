import "server-only";
import { ANDROID_PACKAGE } from "@/config/site";
import { getAppLinksConfig } from "./config/env";

/**
 * Domain-verification files for app links. When the Melete app is installed,
 * iOS and Android open shared profile links (https://www.meletewellness.com/user/counsellors/:id)
 * straight in the app; otherwise the link opens this website.
 */

/** Profile pages, the only links the app should open. */
const PROFILE_PATH = "/user/counsellors/*";
/** Old ?id= share links redirect on the website, so the app should not take them. */
const LEGACY_PROFILE_PATH = "/user/counsellors/profile";

/** iOS: /.well-known/apple-app-site-association (null when not configured). */
export function appleAppSiteAssociation() {
  const { iosAppIds } = getAppLinksConfig();
  if (iosAppIds.length === 0) return null;

  return {
    applinks: {
      details: [
        {
          appIDs: iosAppIds,
          components: [
            { "/": LEGACY_PROFILE_PATH, exclude: true, comment: "Legacy share link" },
            { "/": PROFILE_PATH, comment: "Expert profile" },
          ],
        },
      ],
    },
  };
}

/** Android: /.well-known/assetlinks.json (null when not configured). */
export function androidAssetLinks() {
  const { androidFingerprints } = getAppLinksConfig();
  if (androidFingerprints.length === 0) return null;

  return [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: ANDROID_PACKAGE,
        sha256_cert_fingerprints: androidFingerprints,
      },
    },
  ];
}

/** JSON response as the iOS and Android verifiers expect it (no redirects, JSON type). */
export function jsonFile(body: unknown): Response {
  if (body === null) return new Response("Not found", { status: 404 });
  return Response.json(body, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
