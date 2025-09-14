import { RouterProvider, createMemoryRouter } from 'react-router'
import { render } from '@testing-library/react'
import { routes } from '../router'

export function renderWithRouter(path = '/') {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
  })
  return render(<RouterProvider router={router} />)
}
