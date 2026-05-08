function SectionContainer({ id, title, subtitle, actions, children }) {
  return (
    <section id={id} className="section-container p-3 p-lg-4 mb-4">
      {(title || subtitle) && (
        <header className="section-header mb-4">
          {title && <h2 className="h3 mb-1">{title}</h2>}
          {subtitle && <p className="text-muted-analytics mb-0">{subtitle}</p>}
        </header>
      )}
      {actions && <div className="section-action-row">{actions}</div>}
      {children}
    </section>
  )
}

export default SectionContainer
