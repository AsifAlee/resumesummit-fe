export function SectionHeader({
  title,
  description,
  action,
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1.5">
        <h1 className="page-title text-ink">
          {title}
        </h1>
        <p className="text-base text-muted-ink">{description}</p>
      </div>
      {action ? <div className="shrink-0 pt-2">{action}</div> : null}
    </div>
  );
}
