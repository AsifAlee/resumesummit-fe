/**
 * Small fetch wrapper for the Express backend.
 * Every backend response is JSON shaped like { success, message?, ...data }.
 */
const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5002").trim().replace(/\/+$/, "");

/** Every backend route is under /api, so add it when VITE_API_URL leaves it out. */
export const API_URL = BASE_URL.endsWith("/api") ? BASE_URL : `${BASE_URL}/api`;

export class ApiError extends Error {
  /** HTTP status, or 0 when the server couldn't be reached. */
  status;
  /** The rest of the server's reply, when there was one. */
  body;
  constructor(message, status, body) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

export async function api(
  path,
  options = {}
) {
  const headers = { Accept: "application/json" };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: options.method ?? (options.body !== undefined ? "POST" : "GET"),
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError("We can’t reach the server. Check your connection and try again.", 0);
  }

  const json = (await res.json().catch(() => null));
  if (!res.ok || !json) {
    throw new ApiError(json?.message ?? "Something went wrong. Try again.", res.status, json);
  }
  return json;
}

/** A message fit for a toast: the server's own words when we have them. */
export function errorMessage(err, fallback = "Something went wrong. Try again.") {
  return err instanceof ApiError ? err.message : fallback;
}
