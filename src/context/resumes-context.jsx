import * as React from "react";
import { toast } from "sonner";

import { useAuth } from "@/context/auth-context";
import { newId } from "@/lib/format";
import { LocalResumes } from "@/lib/local-resumes";
import { ResumeSync } from "@/lib/resume-sync";
import { emptyResumeData } from "@/lib/sample";

const ResumesContext = React.createContext(null);

const DEFAULT_DESIGN = {
  template: "folio",
  accent: "pine",
  textSize: "medium",
};

export function ResumesProvider({ children }) {
  const { user, token, expireSession } = useAuth();
  const userId = user?.id;
  const isGuest = !!user?.isGuest;
  const [resumes, setResumes] = React.useState([]);
  const [ready, setReady] = React.useState(false);
  const [loadError, setLoadError] = React.useState(null);
  const [attempt, setAttempt] = React.useState(0);
  const [saveState, setSaveState] = React.useState("saved");
  // Counts how often each resume was swapped for the server's version, so open
  // forms know to start again from the new content.
  const [replaced, setReplaced] = React.useState({});
  // Resumes that were also changed somewhere else, waiting for the user's choice.
  const [conflicts, setConflicts] = React.useState([]);
  const latest = React.useRef([]);
  const syncRef = React.useRef(null);

  const show = React.useCallback((next) => {
    latest.current = next;
    setResumes(next);
  }, []);

  // Load this user's resumes, and keep saving changes until they sign out.
  React.useEffect(() => {
    if (!userId || (!token && !isGuest)) return undefined;
    const Store = isGuest ? LocalResumes : ResumeSync;
    const sync = new Store({
      userId,
      token,
      onStatus: setSaveState,
      onRejected: (err) => toast.error("We couldn’t save your resume", { id: "rejected", description: err.message }),
      onSignedOut: () => {
        toast("Please sign in again", { description: "Changes that aren’t saved yet are kept in this browser." });
        expireSession();
      },
      onConflict: (resume) => setConflicts((prev) => [...prev, resume]),
    });
    syncRef.current = sync;

    sync
      .load()
      .then((loaded) => {
        if (sync.closed) return;
        show(loaded);
        setReady(true);
      })
      .catch((err) => {
        if (sync.closed) return;
        if (err.status === 401) expireSession();
        else setLoadError(err);
      });

    return () => {
      sync.close();
      syncRef.current = null;
      show([]);
      setReady(false);
      setLoadError(null);
      setConflicts([]);
    };
  }, [userId, isGuest, token, attempt, expireSession, show]);

  const retryLoad = React.useCallback(() => setAttempt((n) => n + 1), []);

  const conflict = conflicts[0];
  const resolveConflict = React.useCallback(
    (keep) => {
      const newer = conflict && syncRef.current?.resolve(conflict.id, keep);
      if (newer) {
        show(latest.current.map((r) => (r.id === newer.id ? newer : r)));
        setReplaced((prev) => ({ ...prev, [newer.id]: (prev[newer.id] ?? 0) + 1 }));
      }
      setConflicts((prev) => prev.slice(1));
    },
    [conflict, show]
  );

  const add = React.useCallback(
    (resume) => {
      show([resume, ...latest.current]);
      syncRef.current?.save(resume);
    },
    [show]
  );

  const change = React.useCallback(
    (id, update) => {
      const current = latest.current.find((r) => r.id === id);
      if (!current) return;
      const next = { ...current, ...update(current), updatedAt: new Date().toISOString() };
      show(latest.current.map((r) => (r.id === id ? next : r)));
      syncRef.current?.save(next);
    },
    [show]
  );

  const getResume = React.useCallback(
    (id) => resumes.find((r) => r.id === id),
    [resumes]
  );

  const createResume = React.useCallback(() => {
    const now = new Date().toISOString();
    const data = emptyResumeData();
    if (user && !user.isGuest) {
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
    add(resume);
    return resume;
  }, [add, user]);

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
      add(copy);
      return copy;
    },
    [add, resumes]
  );

  const deleteResume = React.useCallback(
    (id) => {
      show(latest.current.filter((r) => r.id !== id));
      syncRef.current?.remove(id);
    },
    [show]
  );

  const renameResume = React.useCallback((id, name) => change(id, () => ({ name })), [change]);

  const updateData = React.useCallback(
    (id, patch) =>
      change(id, (r) => {
        const data = { ...r.data, ...patch };
        // Name an untitled resume after the job title once there is one.
        const name =
          r.name === "Untitled resume" && data.personal.title ? data.personal.title : r.name;
        return { data, name };
      }),
    [change]
  );

  const updateDesign = React.useCallback(
    (id, patch) => change(id, (r) => ({ design: { ...r.design, ...patch } })),
    [change]
  );

  const value = React.useMemo(
    () => ({
      resumes,
      ready,
      loadError,
      retryLoad,
      saveState,
      replaced,
      conflict,
      resolveConflict,
      getResume,
      createResume,
      duplicateResume,
      deleteResume,
      renameResume,
      updateData,
      updateDesign,
    }),
    [resumes, ready, loadError, retryLoad, saveState, replaced, conflict, resolveConflict, getResume, createResume, duplicateResume, deleteResume, renameResume, updateData, updateDesign]
  );

  return <ResumesContext.Provider value={value}>{children}</ResumesContext.Provider>;
}

export function useResumes() {
  const ctx = React.useContext(ResumesContext);
  if (!ctx) throw new Error("useResumes must be used inside <ResumesProvider>");
  return ctx;
}
