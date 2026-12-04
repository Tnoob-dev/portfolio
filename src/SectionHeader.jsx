function SectionHeader({ id, children }) {
  return (
    <div className="section-header">
      <span className="section-rule" aria-hidden="true" />
      <h2 id={id}>{children}</h2>
      <span className="section-rule" aria-hidden="true" />
    </div>
  )
}

export default SectionHeader
