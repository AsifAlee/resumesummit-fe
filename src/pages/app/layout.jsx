import { Outlet } from "react-router";

import { RequireAuth } from "@/components/auth/guards";

/** Signed-in screens: everything under here is per-user. */
export default function AppLayout() {
  return (
    <RequireAuth>
      <Outlet />
    </RequireAuth>
  );
}
