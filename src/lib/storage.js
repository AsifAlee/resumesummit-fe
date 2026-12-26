/**
 * Tiny localStorage wrapper, for the session and for resume changes that
 * haven't reached the server yet (see resume-sync.js).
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
  /** Returns whether the value was stored. */
  set(key, value) {
    if (typeof window === "undefined") return false;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      /* storage full or blocked */
      return false;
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
  /** Resumes with changes the server doesn't have yet, or all of a guest's resumes. */
  resumes: (userId) => `resumesummit.resumes.${userId}`,
  /** Ids of resumes deleted here but not on the server yet. */
  deleted: (userId) => `resumesummit.deleted.${userId}`,
};
