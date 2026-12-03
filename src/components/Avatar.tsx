import { site } from '../content/site'

// Shows the photo from site.avatarUrl, or an outline figure until a photo is added.
export function Avatar() {
  if (site.avatarUrl) {
    return (
      <img
        src={site.avatarUrl}
        alt={site.name}
        className="size-44 rounded-full border-2 border-accent object-cover"
      />
    )
  }

  return (
    <svg
      viewBox="0 0 120 140"
      className="h-48 w-40"
      fill="none"
      strokeWidth={4}
      strokeLinecap="round"
      role="img"
      aria-label={`${site.name} avatar placeholder`}
    >
      <defs>
        <linearGradient
          id="avatar-gradient"
          gradientUnits="userSpaceOnUse"
          x1="20"
          y1="10"
          x2="100"
          y2="135"
        >
          <stop offset="0" stopColor="var(--color-network)" />
          <stop offset="1" stopColor="var(--color-accent)" />
        </linearGradient>
      </defs>
      <g stroke="url(#avatar-gradient)">
        <ellipse cx="60" cy="44" rx="25" ry="31" />
        <path d="M20 132v-10c0-17 13-28 28-32M100 132v-10c0-17-13-28-28-32M20 132h80" />
      </g>
    </svg>
  )
}
