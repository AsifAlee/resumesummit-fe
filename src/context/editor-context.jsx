import * as React from "react";

/**
 * Which field the user is in, so the resume preview can put the yellow
 * marker on the matching line ("The focused field is matched by a marker
 * highlight on the resume sheet").
 *
 * Keys look like: "personal.fullName", "summary", "experience.<jobId>.title",
 * "experience.<jobId>.description.<bulletIndex>", "skills", "languages".
 */
const EditorContext = React.createContext(null);

export function EditorProvider({
  children,
  initialFocused = null,
}) {
  const [focused, setFocused] = React.useState(initialFocused);
  const value = React.useMemo(() => ({ focused, setFocused }), [focused]);
  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>;
}

export function useEditor() {
  const ctx = React.useContext(EditorContext);
  // The sheet is also rendered outside the editor (thumbnails), where nothing is focused.
  return ctx ?? { focused: null, setFocused: () => {} };
}

/** Props that report focus for a given key; spread onto an input. */
export function useFocusReporter() {
  const { setFocused } = useEditor();
  return React.useCallback(
    (key) => ({
      onFocus: () => setFocused(key),
      onBlur: () => setFocused(null),
    }),
    [setFocused]
  );
}
