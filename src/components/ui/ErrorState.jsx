function ErrorState({ message = 'We could not load this analytics module.' }) {
  return (
    <div className="alert alert-danger" role="alert">
      <strong>Something went wrong.</strong> {message}
    </div>
  )
}

export default ErrorState
