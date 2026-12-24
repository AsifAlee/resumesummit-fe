import * as React from "react";

/**
 * Saves form values a moment after the user stops typing ("We save as you
 * type"). Pending changes are flushed when the form unmounts, so moving to
 * another section never loses the last keystrokes.
 */
export function useAutosave(
  form,
  save,
  delay = 300
) {
  const saveRef = React.useRef(save);
  React.useEffect(() => {
    saveRef.current = save;
  });

  React.useEffect(() => {
    let timer = null;
    let pending = null;

    const flush = () => {
      if (timer) clearTimeout(timer);
      timer = null;
      if (pending) saveRef.current(pending);
      pending = null;
    };

    const sub = form.watch((values) => {
      pending = structuredClone(values);
      if (timer) clearTimeout(timer);
      timer = setTimeout(flush, delay);
    });

    return () => {
      sub.unsubscribe();
      flush();
    };
  }, [form, delay]);
}
