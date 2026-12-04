type EntryHeaderProps = {
  // Small accent label above the title, for example a category or education level.
  label: string
  title: string
  organization: string
  organizationUrl?: string
  // Path to the organization's logo. Without one, a tile with `initials` shows instead.
  logo?: string
  initials?: string
  // Joined with " · ". Empty values are skipped.
  details: (string | undefined)[]
}

// The top of a work or education card: logo, label, title, linked organization and details.
export function EntryHeader({
  label,
  title,
  organization,
  organizationUrl,
  logo,
  initials,
  details,
}: EntryHeaderProps) {
  return (
    <div className="flex items-start gap-4">
      {logo ? (
        <img
          src={logo}
          alt={`${organization} logo`}
          width={56}
          height={56}
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-md bg-white object-contain"
        />
      ) : (
        <span
          aria-hidden
          data-testid="logo-placeholder"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white/5 text-sm font-bold tracking-wide text-muted"
        >
          {initials ?? organization.charAt(0)}
        </span>
      )}
      <div className="min-w-0">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">{label}</p>
        <h3 className="mt-1 text-2xl font-bold text-white">{title}</h3>
        <p className="mt-1 text-lg">
          {organizationUrl ? (
            <a
              href={organizationUrl}
              target="_blank"
              rel="noreferrer"
              className="underline-link text-accent"
            >
              {organization}
            </a>
          ) : (
            <span className="text-accent">{organization}</span>
          )}
        </p>
        <p className="mt-1 text-sm text-muted">{details.filter(Boolean).join(' · ')}</p>
      </div>
    </div>
  )
}
