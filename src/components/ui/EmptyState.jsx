function EmptyState({ title = 'No data available', message = 'No records are available for this view yet.' }) {
  return (
    <div className="text-center py-5">
      <h3 className="h5">{title}</h3>
      <p className="text-muted-analytics">{message}</p>
    </div>
  )
}

export default EmptyState
