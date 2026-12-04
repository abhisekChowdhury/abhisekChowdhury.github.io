import type { MediaItem } from '../content/schema'

// Thumbnails linking to posts or articles. Renders nothing when there are none.
export function MediaGallery({ items }: { items: MediaItem[] }) {
  if (items.length === 0) return null

  return (
    <div className="mt-6">
      <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Media</h4>
      <ul className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group block overflow-hidden rounded-md border border-white/10"
            >
              {/* object-top keeps faces in frame when a square or tall photo is cropped. */}
              <img
                src={item.image}
                alt={item.alt}
                width={394}
                height={221}
                loading="lazy"
                className="aspect-video w-full object-cover object-top transition-opacity group-hover:opacity-80"
              />
              <span className="block p-3 text-sm text-muted group-hover:text-white">
                {item.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
