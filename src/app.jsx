import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { StrictMode } from "react";

import { Providers } from "@/components/providers";

/** Leaves out anything after the #: a password reset link has its token there. */
const withoutHash = (event) => ({ ...event, url: event.url.split("#")[0] });

/** Everything around the router. The browser and the build render the same tree. */
export function App({ children }) {
  return (
    <StrictMode>
      <Providers>{children}</Providers>
      <Analytics beforeSend={withoutHash} />
      <SpeedInsights beforeSend={withoutHash} />
    </StrictMode>
  );
}
