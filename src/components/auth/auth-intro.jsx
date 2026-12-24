import { Link } from "react-router";

import { Logo } from "@/components/brand/logo";

/** Shared frame for the auth screens: logo top, content centred, footer link at the bottom. */
export function AuthFrame({
  title,
  subtitle,
  footer,
  children,
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col justify-between gap-5 sm:gap-10">
      <Logo href="/" className="hidden lg:flex" />
      <div className="flex w-full max-w-[440px] flex-col gap-5 sm:gap-8">
        <div className="flex flex-col gap-3">
          <h1 className="section-title text-ink">
            {title}
          </h1>
          <p className="text-base text-muted-ink max-sm:hidden">{subtitle}</p>
        </div>
        {children}
      </div>
      <p className="flex flex-wrap items-center gap-1.5 text-base max-lg:justify-center max-sm:text-sm">
        <span className="text-muted-ink">{footer.text}</span>
        <Link to={footer.href} className="font-medium text-pine hover:underline">
          {footer.linkText}
        </Link>
      </p>
    </div>
  );
}
