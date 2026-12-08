import { androidAssetLinks, jsonFile } from "@/server/app-links";

/** Android App Links verification file. Built once at deploy time. */
export const dynamic = "force-static";

export function GET() {
  return jsonFile(androidAssetLinks());
}
