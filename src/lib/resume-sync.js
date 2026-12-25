import { api, ApiError } from "./api";
import { storage, STORAGE_KEYS } from "./storage";

const SAVE_DELAY = 800;
const MAX_RETRY_DELAY = 60_000;

const content = (r) => JSON.stringify({ name: r.name, data: r.data, design: r.design });

/** Store a list, leaving nothing behind when it's empty. */
function writeList(key, list) {
  if (list.length) storage.set(key, list);
  else storage.remove(key);
}

/** Server problems and lost connections are worth trying again; the rest aren't. */
const canRetry = (err) => !(err instanceof ApiError) || err.status === 0 || err.status >= 500;

/**
 * Keeps one user's resumes in step with the server.
 *
 * Every change is first written to a list of unsaved resumes in the browser,
 * then sent, and only taken off the list once the server has confirmed it. So
 * closing the tab or losing the connection doesn't lose work: whatever is on
 * the list is sent the next time this user opens the app here. Resumes from
 * before there was a database are on that same list, which is how they get
 * moved to the account.
 *
 * Callbacks:
 *   onStatus("saving" | "saved" | "error")
 *   onConflict(resume)  the server has a newer version; answer with resolve()
 *   onRejected(err)     the server won't accept a resume as it is
 *   onSignedOut()       the session has ended
 */
export class ResumeSync {
  constructor({ userId, token, onStatus, onConflict, onRejected, onSignedOut }) {
    this.token = token;
    this.unsavedKey = STORAGE_KEYS.resumes(userId);
    this.deletedKey = STORAGE_KEYS.deleted(userId);
    this.callbacks = { onStatus, onConflict, onRejected, onSignedOut };

    this.revs = new Map(); // id -> the server's revision this copy is based on
    this.unsaved = new Map(); // id -> resume waiting to be sent
    this.deleted = new Set(storage.get(this.deletedKey, []));
    this.lastSent = new Map(); // id -> content of the last attempt
    this.conflicts = new Map(); // id -> the server's version
    this.rejected = new Set();
    this.forced = new Set();

    this.sending = false;
    this.failures = 0;
    this.timer = null;
    this.closed = false;
    this.signedOut = false;
  }

  /** Fetch the user's resumes, with any unsaved changes from this browser on top. */
  async load() {
    const { data } = await api("/resumes", { token: this.token });
    if (this.closed) return [];

    const resumes = new Map();
    for (const { rev, ...resume } of data) {
      if (this.deleted.has(resume.id)) continue;
      this.revs.set(resume.id, rev);
      resumes.set(resume.id, resume);
    }
    for (const { rev, ...resume } of storage.get(this.unsavedKey, [])) {
      if (this.deleted.has(resume.id)) continue;
      const stored = resumes.get(resume.id);
      if (stored && content(stored) === content(resume)) {
        this.#forget(resume);
        continue;
      }
      if (rev === undefined) this.revs.delete(resume.id);
      else this.revs.set(resume.id, rev);
      this.unsaved.set(resume.id, resume);
      resumes.set(resume.id, resume);
    }

    window.addEventListener("online", this.flush);
    document.addEventListener("visibilitychange", this.#onVisibility);
    this.flush();
    return [...resumes.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  save(resume) {
    this.unsaved.set(resume.id, resume);
    this.rejected.delete(resume.id);
    this.#remember(resume);
    this.#schedule(SAVE_DELAY);
    this.#report();
  }

  remove(id) {
    this.unsaved.delete(id);
    this.conflicts.delete(id);
    this.rejected.delete(id);
    writeList(this.unsavedKey, storage.get(this.unsavedKey, []).filter((r) => r.id !== id));
    this.deleted.add(id);
    writeList(this.deletedKey, [...this.deleted]);
    this.#schedule(0);
    this.#report();
  }

  /**
   * Settle a conflict. Keeping "mine" replaces the server's version. Otherwise
   * this drops the unsaved changes and returns the server's version to show.
   */
  resolve(id, keep) {
    const theirs = this.conflicts.get(id);
    if (!theirs) return undefined;
    this.conflicts.delete(id);
    const mine = this.unsaved.get(id);
    if (keep === "mine") {
      this.forced.add(id);
      this.flush();
      this.#report();
      return undefined;
    }
    const { rev, ...resume } = theirs;
    this.revs.set(id, rev);
    this.unsaved.delete(id);
    if (mine) this.#forget(mine);
    this.#report();
    return resume;
  }

  /** Send what's left and stop. */
  close() {
    this.closed = true;
    clearTimeout(this.timer);
    window.removeEventListener("online", this.flush);
    document.removeEventListener("visibilitychange", this.#onVisibility);
    if (!this.signedOut) this.flush();
  }

  /** Send everything that's waiting, one request at a time. */
  flush = async () => {
    clearTimeout(this.timer);
    this.timer = null;
    if (this.sending) return; // the running loop picks up new changes
    this.sending = true;
    try {
      for (let id; (id = this.#nextDeleted()) !== undefined; ) await this.#sendDelete(id);
      for (let r; (r = this.#nextUnsaved()); ) await this.#sendSave(r);
      this.failures = 0;
    } catch (err) {
      this.#failed(err);
    } finally {
      this.sending = false;
    }
    // A resume deleted while the last save was on its way.
    if (!this.failures && !this.signedOut && this.deleted.size) this.#schedule(0);
    this.#report();
  };

  #onVisibility = () => {
    if (document.visibilityState === "hidden" && this.timer) this.flush();
  };

  #nextDeleted() {
    return this.deleted.values().next().value;
  }

  #nextUnsaved() {
    for (const r of this.unsaved.values()) {
      if (!this.conflicts.has(r.id) && !this.rejected.has(r.id)) return r;
    }
    return undefined;
  }

  async #sendDelete(id) {
    try {
      await api(`/resumes/${id}`, { method: "DELETE", token: this.token });
    } catch (err) {
      // Already gone, or never saved: that's what we wanted.
      if (!(err instanceof ApiError && err.status === 404)) throw err;
    }
    this.deleted.delete(id);
    writeList(this.deletedKey, [...this.deleted]);
  }

  async #sendSave(resume) {
    const { id } = resume;
    const previous = this.lastSent.get(id);
    this.lastSent.set(id, content(resume));
    try {
      const { data } = await api(`/resumes/${id}`, {
        method: "PUT",
        token: this.token,
        body: { ...resume, rev: this.revs.get(id), force: this.forced.has(id) || undefined },
      });
      this.forced.delete(id);
      this.#saved(resume, data.rev);
    } catch (err) {
      const theirs = err instanceof ApiError && err.status === 409 ? err.body?.data : null;
      if (theirs) {
        // Our own save can come back as a conflict when its reply got lost.
        if (content(theirs) === content(resume)) this.#saved(resume, theirs.rev);
        else if (content(theirs) === previous) this.revs.set(id, theirs.rev);
        else if (this.unsaved.has(id)) {
          this.conflicts.set(id, theirs);
          if (!this.closed) this.callbacks.onConflict(resume);
        }
        return;
      }
      if (canRetry(err) || err.status === 401) throw err;
      this.rejected.add(id);
      if (!this.closed) this.callbacks.onRejected(err);
    }
  }

  #saved(resume, rev) {
    this.revs.set(resume.id, rev);
    const latest = this.unsaved.get(resume.id);
    if (latest === resume) {
      this.unsaved.delete(resume.id);
      this.#forget(resume);
    } else if (latest) {
      this.#remember(latest); // edited since: keep it, based on the new revision
    }
  }

  #failed(err) {
    this.failures += 1;
    if (err instanceof ApiError && err.status === 401) {
      this.signedOut = true;
      if (!this.closed) this.callbacks.onSignedOut();
      return;
    }
    if (!this.closed) this.#schedule(Math.min(MAX_RETRY_DELAY, 2500 * 2 ** this.failures));
  }

  #schedule(delay) {
    if (this.closed) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(this.flush, delay);
  }

  #report() {
    if (this.closed) return;
    const stuck = this.failures > 0 || this.conflicts.size > 0 || this.rejected.size > 0;
    const waiting = this.unsaved.size > 0 || this.deleted.size > 0;
    this.callbacks.onStatus(waiting ? (stuck ? "error" : "saving") : "saved");
  }

  /** Put a resume on the browser's list of unsaved ones. */
  #remember(resume) {
    const others = storage.get(this.unsavedKey, []).filter((r) => r.id !== resume.id);
    storage.set(this.unsavedKey, [{ ...resume, rev: this.revs.get(resume.id) }, ...others]);
  }

  /** Take it off again, unless another tab has put a different version there. */
  #forget(resume) {
    const all = storage.get(this.unsavedKey, []);
    writeList(this.unsavedKey, all.filter((r) => r.id !== resume.id || content(r) !== content(resume)));
  }
}
