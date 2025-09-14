import { type ErrorInfo } from 'react'
import { ErrorBoundary as ReactErrorBoundary, type FallbackProps } from 'react-error-boundary'

function ErrorFallback({ error, resetErrorBoundary }: Readonly<FallbackProps>) {
  return (
    <div role="alert" className="error-boundary">
      <h2>Something went wrong</h2>
      <details className="error-details">
        <summary>Error details</summary>
        <pre>{error.message}</pre>
      </details>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  )
}

export function ErrorBoundary({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // Optional: reset the state of your app here
      }}
      onError={(error: Error, info: ErrorInfo) => {
        // Optional: log the error to an error reporting service
        console.error('Error caught by error boundary:', error, info)
      }}
    >
      {children}
    </ReactErrorBoundary>
  )
}
