interface SectionTitleProps {
  children: string
  id?: string
}

export function SectionTitle({ children, id }: SectionTitleProps) {
  return (
    <h2 id={id} className="section-title">
      <span>{children}</span>
    </h2>
  )
}
