const PRODUCTION_API_URL = "https://api.realityloops.in";

/**
 * Fetches JSON from NEXT_PUBLIC_API with automatic fallback to the production API
 * when local backend is offline. Uses console.warn and returns null on network
 * failures so public views degrade gracefully without triggering Next.js error overlays.
 */
export async function fetchApiJson<T = unknown>(
  path: string,
  init?: RequestInit
): Promise<T | null> {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const primaryBase = (process.env.NEXT_PUBLIC_API || PRODUCTION_API_URL).replace(/\/+$/, "");

  const tryFetch = async (base: string): Promise<Response> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    try {
      return await fetch(`${base}${normalizedPath}`, {
        ...init,
        signal: init?.signal ?? controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  try {
    let response: Response;
    try {
      response = await tryFetch(primaryBase);
    } catch {
      if (primaryBase !== PRODUCTION_API_URL) {
        console.warn(`Local backend offline for ${normalizedPath}. Falling back to production API.`);
        response = await tryFetch(PRODUCTION_API_URL);
      } else {
        console.warn(`Backend unavailable for ${normalizedPath}.`);
        return null;
      }
    }

    if (!response.ok) {
      console.warn(`API request to ${normalizedPath} returned HTTP ${response.status}.`);
      return null;
    }

    return (await response.json()) as T;
  } catch {
    console.warn(`Unable to reach backend for ${normalizedPath}.`);
    return null;
  }
}
