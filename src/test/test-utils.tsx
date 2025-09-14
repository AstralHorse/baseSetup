import { RouterProvider, createMemoryRouter, type RouteObject } from 'react-router'
import { render } from '@testing-library/react'

export function createTestRouter(routes: RouteObject[], initialEntry = '/') {
  return createMemoryRouter(routes, {
    initialEntries: [initialEntry],
  })
}

export function renderWithRouter(routes: RouteObject[], initialEntry = '/') {
  const router = createTestRouter(routes, initialEntry)
  return render(<RouterProvider router={router} />)
}
