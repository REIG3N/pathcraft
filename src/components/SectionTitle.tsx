interface SectionTitleProps {
  title: string
  id?: string
}

function SectionTitle({ title, id }: SectionTitleProps) {
  return (
    <h2 id={id} className="text-lg font-medium">
      {title}
    </h2>
  )
}

export default SectionTitle
