import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { StrictMode } from "react";

import { Providers } from "@/components/providers";

/** Everything around the router. The browser and the build render the same tree. */
export function App({ children }) {
  return (
    <StrictMode>
      <Providers>{children}</Providers>
      <Analytics />
      <SpeedInsights />
    </StrictMode>
  );
}
