function KpiCard({ label, value, change, tone = 'primary' }) {
  const valuePercent = getPercent(value)
  const changePercent = change && !change.includes('+') && !change.includes('-') ? getPercent(change) : null
  const progress = valuePercent ?? changePercent
  const hasProgress = Number.isFinite(progress)
  const safeProgress = hasProgress ? Math.min(Math.max(progress, 0), 100) : null
  const trend = getTrend(change)
  const metricContext = getMetricContext(label, hasProgress)

  return (
    <article
      className={`kpi-card kpi-card-${tone}`}
      aria-label={`${label}: ${value}${change ? `, ${change}` : ''}`}
    >
      <div className="kpi-card-header">
        <div className="kpi-title">
          <span className="kpi-dot" aria-hidden="true" />
          <p className="metric-label">{label}</p>
        </div>
        {change && (
          <span className="kpi-change">
            <span>{trend.label}</span>
            <strong>{trend.value}</strong>
          </span>
        )}
      </div>

      <div className="kpi-card-body">
        <h2>{value}</h2>
        <p>{metricContext.summary}</p>
      </div>

      <div className="kpi-card-footer">
        {hasProgress ? (
          <>
            <div className="kpi-progress-meta">
              <span>{metricContext.progressLabel}</span>
              <strong>{safeProgress}%</strong>
            </div>
            <div className="kpi-progress" aria-hidden="true">
              <span style={{ width: `${safeProgress}%` }} />
            </div>
          </>
        ) : (
          <div className="kpi-baseline">
            <span>{metricContext.progressLabel}</span>
            <strong>{trend.value || 'Live'}</strong>
          </div>
        )}
      </div>
    </article>
  )
}

function getPercent(value) {
  const match = String(value).match(/(\d+(?:\.\d+)?)%/)
  return match ? Number(match[1]) : null
}

function getMetricContext(label, hasProgress) {
  const normalizedLabel = label.toLowerCase()

  if (normalizedLabel.includes('total')) {
    return {
      summary: 'Current total',
      progressLabel: 'Compared with last period',
    }
  }

  if (normalizedLabel.includes('active')) {
    return {
      summary: 'Currently active',
      progressLabel: 'Active rate',
    }
  }

  if (normalizedLabel.includes('drop-off')) {
    return {
      summary: 'Learners at risk',
      progressLabel: 'Drop-off rate',
    }
  }

  if (normalizedLabel.includes('retry')) {
    return {
      summary: 'Assignments retried',
      progressLabel: 'Retry rate',
    }
  }

  if (normalizedLabel.includes('completion')) {
    return {
      summary: 'Completion level',
      progressLabel: 'Completion rate',
    }
  }

  if (normalizedLabel.includes('turnaround')) {
    return {
      summary: 'Average response time',
      progressLabel: 'Time saved',
    }
  }

  return {
    summary: hasProgress ? 'Current rate' : 'Current period',
    progressLabel: hasProgress ? 'Current rate' : 'Compared with last period',
  }
}

function getTrend(change) {
  if (!change) return { label: 'Status', value: '' }

  if (change.includes('-')) {
    return { label: 'Down vs last', value: change.replace('-', '') }
  }

  if (change.includes('+')) {
    return { label: 'Up vs last', value: change.replace('+', '') }
  }

  if (change.includes('%')) {
    return { label: 'Current rate', value: change }
  }

  return { label: 'Status', value: change }
}

export default KpiCard
