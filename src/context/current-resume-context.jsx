import * as React from "react";

import { useResumes } from "@/context/resumes-context";

const CurrentResumeContext = React.createContext(null);

/** The resume being edited under /resumes/[id]/…, with updaters bound to it. */
export function CurrentResumeProvider({
  resume,
  children,
}) {
  const { updateData, updateDesign } = useResumes();
  const id = resume.id;
  const value = React.useMemo(
    () => ({
      resume,
      updateData: (patch) => updateData(id, patch),
      updateDesign: (patch) => updateDesign(id, patch),
    }),
    [resume, id, updateData, updateDesign]
  );
  return <CurrentResumeContext.Provider value={value}>{children}</CurrentResumeContext.Provider>;
}

export function useCurrentResume() {
  const ctx = React.useContext(CurrentResumeContext);
  if (!ctx) throw new Error("useCurrentResume must be used inside <CurrentResumeProvider>");
  return ctx;
}
