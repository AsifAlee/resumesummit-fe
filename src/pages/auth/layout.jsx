import { Outlet } from "react-router";

import { AuthScene } from "@/components/auth/auth-scene";
import { GuestOnly } from "@/components/auth/guards";

/** Sign-in and sign-up, for people who aren't signed in yet. */
export default function AuthLayout() {
  return (
    <GuestOnly>
      <AuthScreen>
        <Outlet />
      </AuthScreen>
    </GuestOnly>
  );
}

/**
 * The form on the left and the summit scene on the right; the scene sits above
 * the form on small screens.
 */
export function AuthScreen({ children }) {
  return (
    <div className="flex min-h-dvh flex-col-reverse bg-paper lg:flex-row">
      <main className="flex w-full flex-1 flex-col px-6 pt-7 pb-6 sm:px-20 sm:py-12 lg:w-[560px] lg:flex-none">
        {children}
      </main>
      <AuthScene className="h-[190px] shrink-0 sm:h-[300px] lg:sticky lg:top-0 lg:h-dvh lg:flex-1" />
    </div>
  );
}
