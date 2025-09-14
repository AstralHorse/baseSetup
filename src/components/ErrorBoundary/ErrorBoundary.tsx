import { type ErrorInfo, type FC, type ReactNode } from 'react'
import { ErrorBoundary as ReactErrorBoundary, type FallbackProps } from 'react-error-boundary'

const ErrorFallback: FC<FallbackProps> = ({ error, resetErrorBoundary }) => {
  const isDevelopment = import.meta.env.DEV

  return (
    <div role="alert" className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-sm border">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-4">
            We're sorry, but something unexpected happened. Please try again.
          </p>
          
          {isDevelopment && (
            <details className="text-left mb-4 p-3 bg-gray-50 rounded border">
              <summary className="cursor-pointer font-medium text-sm text-gray-700">
                Error details (Development only)
              </summary>
              <pre className="mt-2 text-xs text-red-600 overflow-auto">
                {error.message}
                {error.stack && `\n\n${error.stack}`}
              </pre>
            </details>
          )}
          
          <button 
            onClick={resetErrorBoundary}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  )
}

interface ErrorBoundaryProps {
  children: ReactNode
}

export const ErrorBoundary: FC<ErrorBoundaryProps> = ({ children }) => {
  const handleError = (error: Error, info: ErrorInfo) => {
    // Log error to console in development
    if (import.meta.env.DEV) {
      console.error('Error caught by error boundary:', error, info)
    }
    
    // In production, you might want to send this to an error reporting service
    // Example: errorReportingService.log(error, info)
  }

  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // Optionally reset application state here
        window.location.reload()
      }}
      onError={handleError}
    >
      {children}
    </ReactErrorBoundary>
  )
}
