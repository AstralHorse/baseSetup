import { type ReactElement, type ReactNode } from 'react'
import { render, type RenderOptions } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

// Add any providers here
interface ProvidersProps {
  children: ReactNode
}

function AllProviders({ children }: ProvidersProps) {
  return children
}

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  // Add custom render options here if needed
  initialRoute?: string
}

interface CustomRenderResult extends ReturnType<typeof render> {
  user: ReturnType<typeof userEvent.setup>
}

const customRender = (
  ui: ReactElement,
  options?: CustomRenderOptions
): CustomRenderResult => {
  return {
    ...render(ui, {
      wrapper: AllProviders,
      ...options,
    }),
    user: userEvent.setup(),
  }
}

// Re-export everything
export * from '@testing-library/react'

// Override render method
export { customRender as render }
