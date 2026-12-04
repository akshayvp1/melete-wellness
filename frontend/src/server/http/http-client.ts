import "server-only";

/** Thrown for any non-2xx response, so callers can branch on `status`. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export interface RequestOptions {
  query?: Record<string, string | number | undefined>;
  /** Seconds to cache the response on the server (Next.js data cache). */
  revalidate?: number;
}

export interface IHttpClient {
  get<T>(path: string, options?: RequestOptions): Promise<T>;
}

interface FetchHttpClientOptions {
  baseUrl: string;
  headers?: Record<string, string>;
  timeoutMs?: number;
}

/** fetch-based client with base URL, default headers, timeout and caching. */
export class FetchHttpClient implements IHttpClient {
  constructor(private readonly options: FetchHttpClientOptions) {}

  async get<T>(path: string, { query, revalidate }: RequestOptions = {}): Promise<T> {
    const url = new URL(`${this.options.baseUrl}${path}`);
    for (const [key, value] of Object.entries(query ?? {})) {
      if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
    }

    const res = await fetch(url, {
      headers: { Accept: "application/json", ...this.options.headers },
      signal: AbortSignal.timeout(this.options.timeoutMs ?? 15_000),
      next: { revalidate: revalidate ?? 300 },
    });

    const body = await res.json().catch(() => null);
    if (!res.ok) {
      const message = body?.message || `Request failed with ${res.status}`;
      throw new HttpError(res.status, message);
    }
    return body as T;
  }
}
