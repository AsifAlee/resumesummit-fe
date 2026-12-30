import { Link } from "react-router";

import { cn } from "@/lib/utils";

/**
 * The ResumeSummit logo: the resume-and-mountain mark plus the wordmark.
 * public/logo.png is public/resume_summit_logo.png cropped to the artwork,
 * with a transparent background.
 */
export function Logo({ href = "/", className, ...props }) {
  return (
    <Link
      to={href}
      {...props}
      className={cn("flex items-center rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
    >
      <img src="/logo.png" alt="ResumeSummit home" width={822} height={160} className="h-9 w-auto sm:h-10" />
    </Link>
  );
}
