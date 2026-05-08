function LoadingSkeleton() {
  return (
    <div className="section-container p-4">
      <div className="skeleton-line w-25 mb-4" />
      <div className="row g-3">
        {[1, 2, 3, 4].map((item) => (
          <div className="col-md-3" key={item}>
            <div className="kpi-card p-3">
              <div className="skeleton-line w-50 mb-3" />
              <div className="skeleton-line w-75" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LoadingSkeleton
