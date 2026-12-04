import "server-only";
import { cache } from "react";
import { getCounsellorApiConfig } from "./config/env";
import { FetchHttpClient } from "./http/http-client";
import { CounsellorRepository } from "./repositories/counsellor.repository";
import { CounsellorService, type ICounsellorService } from "./services/counsellor.service";

/**
 * Composition root (dependency injection).
 * Every dependency is wired here and injected through constructors, so each
 * layer depends only on interfaces and can be swapped or mocked in tests:
 *
 *   page → ICounsellorService → ICounsellorRepository → IHttpClient → API
 */
export interface Container {
  counsellorService: ICounsellorService;
}

function createContainer(): Container {
  const config = getCounsellorApiConfig();

  const counsellorApi = new FetchHttpClient({
    baseUrl: config.baseUrl,
    headers: { Authorization: config.authKey },
  });

  const counsellorRepository = new CounsellorRepository(counsellorApi);

  return {
    counsellorService: new CounsellorService(counsellorRepository),
  };
}

/** One container per request (React `cache`), created lazily. */
export const getContainer = cache(createContainer);

/**
 * Runs a service call and returns null instead of throwing (missing config,
 * API down, …). Use for optional page sections that should degrade quietly.
 */
export async function tryService<T>(run: (c: Container) => Promise<T>): Promise<T | null> {
  try {
    return await run(getContainer());
  } catch (error) {
    console.error("[counsellor-api]", error instanceof Error ? error.message : error);
    return null;
  }
}
