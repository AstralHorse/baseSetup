import { RouterProvider, createMemoryRouter, type RouteObject } from 'react-router'
import { render } from '@testing-library/react'

export function renderWithRouter(routes: RouteObject[], initialEntry = '/') {
  const router = createMemoryRouter(routes, {
    initialEntries: [initialEntry],
    hydrationData: {},
  })
  return {
    ...render(<RouterProvider router={router} />),
    router,
  }
}
