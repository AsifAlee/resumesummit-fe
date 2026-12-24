import * as React from "react";

import { useAuth } from "@/context/auth-context";
import { newId } from "@/lib/format";
import { emptyResumeData } from "@/lib/sample";
import { storage, STORAGE_KEYS } from "@/lib/storage";

const ResumesContext = React.createContext(null);

const DEFAULT_DESIGN = {
  template: "folio",
  accent: "pine",
  textSize: "medium",
};

export function ResumesProvider({ children }) {
  const { user } = useAuth();
  const [resumes, setResumes] = React.useState([]);
  const [ready, setReady] = React.useState(false);
  const [saveState, setSaveState] = React.useState("idle");
  const saveTimer = React.useRef(null);

  // Load this user's resumes.
  React.useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- syncing from localStorage */
    if (!user) {
      setResumes([]);
      setReady(false);
      return;
    }
    setResumes(storage.get(STORAGE_KEYS.resumes(user.id), []));
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [user]);

  // Write changes through, and flash the "Saved" indicator.
  const commit = React.useCallback(
    (updater) => {
      setResumes((prev) => {
        const next = updater(prev);
        if (user) storage.set(STORAGE_KEYS.resumes(user.id), next);
        return next;
      });
      setSaveState("saving");
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => setSaveState("saved"), 450);
    },
    [user]
  );

  const touch = (r, patch) => ({
    ...r,
    ...patch,
    updatedAt: new Date().toISOString(),
  });

  const getResume = React.useCallback(
    (id) => resumes.find((r) => r.id === id),
    [resumes]
  );

  const createResume = React.useCallback(() => {
    const now = new Date().toISOString();
    const data = emptyResumeData();
    if (user) {
      data.personal.fullName = user.name;
      data.personal.email = user.email;
    }
    const resume = {
      id: newId("res"),
      name: "Untitled resume",
      createdAt: now,
      updatedAt: now,
      data,
      design: { ...DEFAULT_DESIGN },
    };
    commit((prev) => [resume, ...prev]);
    return resume;
  }, [commit, user]);

  const duplicateResume = React.useCallback(
    (id, name) => {
      const source = resumes.find((r) => r.id === id);
      if (!source) return undefined;
      const now = new Date().toISOString();
      const copy = {
        ...structuredClone(source),
        id: newId("res"),
        name: name ?? `${source.name} (copy)`,
        createdAt: now,
        updatedAt: now,
      };
      commit((prev) => [copy, ...prev]);
      return copy;
    },
    [commit, resumes]
  );

  const deleteResume = React.useCallback(
    (id) => commit((prev) => prev.filter((r) => r.id !== id)),
    [commit]
  );

  const renameResume = React.useCallback(
    (id, name) =>
      commit((prev) => prev.map((r) => (r.id === id ? touch(r, { name }) : r))),
    [commit]
  );

  const updateData = React.useCallback(
    (id, patch) =>
      commit((prev) =>
        prev.map((r) => {
          if (r.id !== id) return r;
          const data = { ...r.data, ...patch };
          // Name an untitled resume after the job title once there is one.
          const name =
            r.name === "Untitled resume" && data.personal.title ? data.personal.title : r.name;
          return touch(r, { data, name });
        })
      ),
    [commit]
  );

  const updateDesign = React.useCallback(
    (id, patch) =>
      commit((prev) =>
        prev.map((r) => (r.id === id ? touch(r, { design: { ...r.design, ...patch } }) : r))
      ),
    [commit]
  );

  const value = React.useMemo(
    () => ({
      resumes,
      ready,
      saveState,
      getResume,
      createResume,
      duplicateResume,
      deleteResume,
      renameResume,
      updateData,
      updateDesign,
    }),
    [resumes, ready, saveState, getResume, createResume, duplicateResume, deleteResume, renameResume, updateData, updateDesign]
  );

  return <ResumesContext.Provider value={value}>{children}</ResumesContext.Provider>;
}

export function useResumes() {
  const ctx = React.useContext(ResumesContext);
  if (!ctx) throw new Error("useResumes must be used inside <ResumesProvider>");
  return ctx;
}
