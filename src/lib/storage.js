/**
 * Tiny localStorage wrapper. Everything is kept in the browser until the
 * Node.js backend exists; swap these calls for API requests then.
 */
export const storage = {
  get(key, fallback) {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(key) ?? migrateLegacyKey(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or blocked: ignore */
    }
  },
  remove(key) {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(key);
  },
};

/**
 * The app used to be called Draftly and stored data under "draftly.*" keys.
 * Move a value from its old key the first time the new key is read.
 */
const KEY_PREFIX = "resumesummit.";
const LEGACY_KEY_PREFIX = "draftly.";

function migrateLegacyKey(key) {
  if (!key.startsWith(KEY_PREFIX)) return null;
  const legacyKey = LEGACY_KEY_PREFIX + key.slice(KEY_PREFIX.length);
  const raw = window.localStorage.getItem(legacyKey);
  if (raw !== null) {
    window.localStorage.setItem(key, raw);
    window.localStorage.removeItem(legacyKey);
  }
  return raw;
}

export const STORAGE_KEYS = {
  user: "resumesummit.user",
  token: "resumesummit.token",
  resumes: (userId) => `resumesummit.resumes.${userId}`,
};
