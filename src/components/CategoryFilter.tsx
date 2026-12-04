export const ALL = 'All'

type CategoryFilterProps = {
  // The buttons to show, in order. Include ALL to offer a "show everything" button.
  categories: string[]
  active: string
  onChange: (category: string) => void
  // Read by screen readers, for example "Filter projects by category".
  label: string
  className?: string
}

// A row of toggle buttons for narrowing a list by category.
export function CategoryFilter({
  categories,
  active,
  onChange,
  label,
  className = '',
}: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex flex-wrap justify-center gap-3 ${className}`}
    >
      {categories.map((category) => {
        const isActive = active === category
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category)}
            className={`border-2 px-4 py-2 text-sm transition-colors ${
              isActive
                ? 'border-accent bg-accent text-white'
                : 'border-white/20 text-muted hover:border-accent hover:text-white'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
