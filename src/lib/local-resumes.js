import { storage, STORAGE_KEYS } from "./storage";

/**
 * Keeps a guest's resumes in this browser only. It has the same methods as
 * ResumeSync, so the rest of the app doesn't need to know which one it's using.
 *
 * Callbacks:
 *   onStatus("saved" | "error")
 *   onRejected(err)  the browser's storage is full or blocked
 */
export class LocalResumes {
  constructor({ userId, onStatus, onRejected }) {
    this.key = STORAGE_KEYS.resumes(userId);
    this.callbacks = { onStatus, onRejected };
    this.closed = false;
  }

  async load() {
    this.callbacks.onStatus("saved");
    return storage.get(this.key, []).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  save(resume) {
    this.#write([resume, ...this.#others(resume.id)]);
  }

  remove(id) {
    this.#write(this.#others(id));
  }

  /** There is no other version to conflict with. */
  resolve() {
    return undefined;
  }

  close() {
    this.closed = true;
  }

  /** Read again each time, so changes made in another tab are kept. */
  #others(id) {
    return storage.get(this.key, []).filter((r) => r.id !== id);
  }

  #write(list) {
    const ok = storage.set(this.key, list);
    this.callbacks.onStatus(ok ? "saved" : "error");
    if (!ok) {
      this.callbacks.onRejected(
        new Error("This browser’s storage is full or blocked. Create an account to save your resume online.")
      );
    }
  }
}
