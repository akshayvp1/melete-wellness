import { appleAppSiteAssociation, jsonFile } from "@/server/app-links";

/** iOS Universal Links verification file. Built once at deploy time. */
export const dynamic = "force-static";

export function GET() {
  return jsonFile(appleAppSiteAssociation());
}
