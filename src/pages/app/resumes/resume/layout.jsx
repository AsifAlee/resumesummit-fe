import { Outlet, useParams } from "react-router";

import { ResumeShell } from "./resume-shell";

export default function ResumeLayout() {
  const { id } = useParams();
  return (
    <ResumeShell id={id}>
      <Outlet />
    </ResumeShell>
  );
}
