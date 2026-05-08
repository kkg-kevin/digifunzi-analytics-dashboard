function ChartContainer({ title, subtitle, children }) {
  return (
    <div className="chart-container p-3 h-100">
      <div className="mb-3">
        <h3 className="h6 mb-1">{title}</h3>
        {subtitle && <p className="small text-muted-analytics mb-0">{subtitle}</p>}
      </div>
      <div className="chart-frame">{children}</div>
    </div>
  )
}

export default ChartContainer
