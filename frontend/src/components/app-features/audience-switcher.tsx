"use client";

import { useState } from "react";
import { APP_FEATURES, type Audience } from "@/content/app-features";
import { AudienceCard } from "./audience-card";
import { AudienceToggle } from "./audience-toggle";
import { FeatureList } from "./feature-list";

/** Client island: the audience toggle and the content it swaps. */
export function AudienceSwitcher() {
  const [audience, setAudience] = useState<Audience>("clients");

  return (
    <>
      <AudienceToggle value={audience} onChange={setAudience} />
      <div className="mt-8">
        <AudienceCard audience={audience} />
      </div>
      <div key={audience} className="melete-swap-in mt-10">
        <FeatureList items={APP_FEATURES[audience]} />
      </div>
    </>
  );
}
