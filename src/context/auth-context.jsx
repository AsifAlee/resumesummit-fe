import * as React from "react";

import { api, ApiError } from "@/lib/api";
import { storage, STORAGE_KEYS } from "@/lib/storage";

const AuthContext = React.createContext(null);

/** Someone using the app without an account. They have no token. */
const GUEST = { id: "guest", name: "Guest", email: "", isGuest: true };

const toUser = (u) => ({ id: String(u.id), name: u.name, email: u.email });

/**
 * Before the backend existed, a user's id was their lowercased email, and
 * resumes were saved under that id. Move them to the real account id once.
 */
function adoptLocalResumes(user) {
  const oldKey = STORAGE_KEYS.resumes(user.email.toLowerCase());
  const newKey = STORAGE_KEYS.resumes(user.id);
  if (oldKey === newKey) return;
  const old = storage.get(oldKey, []);
  if (old.length && storage.get(newKey, []).length === 0) {
    storage.set(newKey, old);
    storage.remove(oldKey);
  }
}

/**
 * Move resumes made as a guest to the account. They go on its list of unsaved
 * resumes, which is sent to the server when the account's resumes load.
 */
function adoptGuestResumes(user) {
  const guestKey = STORAGE_KEYS.resumes(GUEST.id);
  const guestResumes = storage.get(guestKey, []);
  if (!guestResumes.length) return;
  const key = STORAGE_KEYS.resumes(user.id);
  const ids = new Set(guestResumes.map((r) => r.id));
  const others = storage.get(key, []).filter((r) => !ids.has(r.id));
  // Only clear the guest's copy once the account has it.
  if (storage.set(key, [...guestResumes, ...others])) storage.remove(guestKey);
}

export function AuthProvider({ children }) {
  const [user, setUser] = React.useState(null);
  const [token, setToken] = React.useState(null);
  const [ready, setReady] = React.useState(false);

  const persist = React.useCallback((session) => {
    setUser(session?.user ?? null);
    setToken(session?.token ?? null);
    if (session) {
      storage.set(STORAGE_KEYS.user, session.user);
    } else {
      storage.remove(STORAGE_KEYS.user);
    }
    if (session?.token) storage.set(STORAGE_KEYS.token, session.token);
    else storage.remove(STORAGE_KEYS.token);
  }, []);

  // Restore the saved session, then check the token is still good.
  React.useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- syncing from localStorage */
    const savedToken = storage.get(STORAGE_KEYS.token, null);
    const savedUser = storage.get(STORAGE_KEYS.user, null);
    if (savedUser?.isGuest) {
      persist({ user: GUEST, token: null });
      setReady(true);
      return;
    }
    if (!savedToken || !savedUser) {
      // A user saved by the old mock sign-in has no token: treat as signed out.
      persist(null);
      setReady(true);
      return;
    }
    // Show the app straight away with the cached user.
    setUser(savedUser);
    setToken(savedToken);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */

    let cancelled = false;
    api("/auth/me", { token: savedToken })
      .then(({ user: fresh }) => {
        if (!cancelled) persist({ user: toUser(fresh), token: savedToken });
      })
      .catch((err) => {
        // Sign out only when the server rejects the token, not when it's unreachable.
        if (!cancelled && err instanceof ApiError && err.status === 401) persist(null);
      });
    return () => {
      cancelled = true;
    };
  }, [persist]);

  const startSession = React.useCallback(
    (res) => {
      const u = toUser(res.user);
      adoptLocalResumes(u);
      adoptGuestResumes(u);
      persist({ user: u, token: res.token });
      return u;
    },
    [persist]
  );

  const signIn = React.useCallback(
    async ({ email, password }) =>
      startSession(await api("/auth/login", { body: { email, password } })),
    [startSession]
  );

  const signUp = React.useCallback(
    async ({ name, email, password }) =>
      startSession(await api("/auth/register", { body: { name, email, password } })),
    [startSession]
  );

  const continueAsGuest = React.useCallback(() => persist({ user: GUEST, token: null }), [persist]);

  const signInWithGoogle = React.useCallback(async () => {
    throw new ApiError("Google sign-in isn’t available yet. Use your email and password.", 501);
  }, []);

  const signOut = React.useCallback(() => {
    // The JWT is stateless; this call is a courtesy and its result doesn't matter.
    if (token) api("/auth/logout", { method: "POST", token }).catch(() => {});
    persist(null);
  }, [persist, token]);

  /** The server no longer accepts our token: ask for the password again. */
  const expireSession = React.useCallback(() => persist(null), [persist]);

  /** Emails a reset link. The server doesn't say whether the address has an account. */
  const requestPasswordReset = React.useCallback(
    (email) => api("/auth/forgot-password", { body: { email } }),
    []
  );

  /** Sets a new password with the token from the emailed link, and signs in. */
  const resetPassword = React.useCallback(
    async ({ token: resetToken, password }) =>
      startSession(await api("/auth/reset-password", { body: { token: resetToken, password } })),
    [startSession]
  );

  // `token` is the JWT for authenticated API calls (null for a guest); `ready` stays false until
  // the saved session has been read from the browser.
  const value = React.useMemo(
    () => ({ user, token, ready, signIn, signUp, continueAsGuest, signInWithGoogle, signOut, expireSession, requestPasswordReset, resetPassword }),
    [user, token, ready, signIn, signUp, continueAsGuest, signInWithGoogle, signOut, expireSession, requestPasswordReset, resetPassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
