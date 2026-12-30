const KEY = "resumesummit.draftName";

/**
 * The name typed into the home page's demo, for the sign-up form. It's kept in
 * the tab's session storage because opening sign-up loads a new document.
 */
export function saveDraftName(name) {
  try {
    if (name) sessionStorage.setItem(KEY, name);
    else sessionStorage.removeItem(KEY);
  } catch {
    // Storage is blocked: the form just starts empty.
  }
}

export function readDraftName() {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
