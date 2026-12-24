import { cn } from "@/lib/utils";

/**
 * The mountains from the logo. "back" is the distant range that goes behind the
 * page; "front" is the ridge that stands before it and runs into solid pine.
 */
export function Ridge({ layer = "front", className }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 360"
      className={cn("pointer-events-none absolute right-0 bottom-0 h-auto w-full min-w-[960px]", className)}
    >
      {layer === "back" ? (
        <>
          <path fill="#a3cfe8" d="M0 214 118 150 196 188 338 74 452 170 540 128 668 214 792 116 900 186 1010 96 1130 170 1262 60 1370 140 1440 104V360H0Z" />
          <path fill="#7db6d6" d="M0 286 92 236 190 270 318 178 430 262 560 206 700 290 846 210 960 270 1100 190 1236 250 1352 168 1440 226V360H0Z" />
        </>
      ) : (
        <>
          <Peak top={[1318, 150]} left={1130} right={1500} />
          <Peak top={[856, 182]} left={690} right={1000} />
          <Peak top={[1112, 72]} left={840} right={1370} />
          <Peak top={[236, 226]} left={40} right={440} />
          <path fill="#00573f" d="M0 318C180 282 330 300 520 316 760 336 930 322 1110 306 1240 294 1350 298 1440 312V361H0Z" />
        </>
      )}
    </svg>
  );
}

/** One peak: a lit left face, a shaded right face and a snow cap on both. */
function Peak({ top: [x, y], left, right }) {
  const base = 360;
  const h = base - y;
  // A point `t` of the way down an edge.
  const onLeft = (t) => `${x - (x - left) * t} ${y + h * t}`;
  const onRight = (t) => `${x + (right - x) * t} ${y + h * t}`;
  const w = (right - left) / 10;
  return (
    <>
      <path fill="#23876c" d={`M${x} ${y} ${left} ${base}H${right}Z`} />
      <path
        fill="#0b6a50"
        d={`M${x} ${y} ${right} ${base}H${x + w * 0.4}L${x - w * 0.5} ${y + h * 0.72} ${x + w * 0.3} ${y + h * 0.5} ${x - w * 0.25} ${y + h * 0.3}Z`}
      />
      <path
        fill="#e4f3fb"
        d={`M${x} ${y} ${onLeft(0.3)} ${x - w * 0.8} ${y + h * 0.24} ${x - w * 0.55} ${y + h * 0.36} ${x - w * 0.25} ${y + h * 0.3}Z`}
      />
      <path
        fill="#9ccbe6"
        d={`M${x} ${y} ${onRight(0.27)} ${x + w * 0.7} ${y + h * 0.22} ${x + w * 0.35} ${y + h * 0.36} ${x - w * 0.25} ${y + h * 0.3}Z`}
      />
    </>
  );
}

/**
 * A resume page standing behind the ridge. `children` is the page. Its foot sits
 * behind the hill; when the scene is too short for that, its top stays in view.
 */
export function SummitScene({ className, pageClassName, ridgeClassName, children }) {
  return (
    <div className={cn("relative overflow-hidden bg-sky", className)}>
      <Ridge layer="back" className={ridgeClassName} />
      <div className={cn("absolute inset-x-0 top-[9%] bottom-0 mx-auto flex w-[74%] max-w-[560px] flex-col justify-end-safe", pageClassName)}>
        <div className="shrink-0">{children}</div>
      </div>
      <Ridge layer="front" className={ridgeClassName} />
    </div>
  );
}

/**
 * Progress as a mountain range: one peak per section, climbing to the last.
 * A peak turns pine once its section is filled in; the flag marks the current one.
 */
export function ProgressRange({ steps, current, className }) {
  const width = 240;
  const height = 84;
  const n = steps.length;
  const gap = width / (n + 0.6);
  const peaks = steps.map((s, i) => ({
    ...s,
    x: gap * (i + 0.8),
    y: 58 - (38 * i) / Math.max(1, n - 1) - (i % 2 ? 5 : 0),
  }));
  const flag = peaks.find((p) => p.key === current);
  return (
    <svg aria-hidden viewBox={`0 0 ${width} ${height}`} className={cn("block h-auto w-full", className)}>
      {peaks.map((p) => (
        <g key={p.key} className={cn("transition-colors duration-500", p.complete ? "text-pine" : "text-mint")}>
          <path
            fill="currentColor"
            stroke="var(--surface-paper)"
            strokeWidth="1.5"
            strokeLinejoin="round"
            d={`M${p.x} ${p.y} ${p.x - gap * 0.95} ${height + 2}H${p.x + gap * 0.95}Z`}
          />
        </g>
      ))}
      {flag && (
        <g>
          <path stroke="var(--text-ink)" strokeWidth="1.5" d={`M${flag.x} ${flag.y + 1}V${flag.y - 15}`} />
          <path fill="var(--surface-sign)" d={`M${flag.x + 0.75} ${flag.y - 15}h9l4 4-4 4h-9Z`} />
        </g>
      )}
    </svg>
  );
}
