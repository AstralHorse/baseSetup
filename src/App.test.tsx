import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithRouter } from '@/test/test-utils'
import { routes } from '@/router'

describe('App Router', () => {
  it('renders dashboard page by default', async () => {
    renderWithRouter(routes)
    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
  })

  it('renders not found page for invalid routes', async () => {
    renderWithRouter(routes, '/invalid-route')
    expect(await screen.findByText('404 - Page Not Found')).toBeInTheDocument()
  })

  it('renders profile page', async () => {
    renderWithRouter(routes, '/profile')
    expect(await screen.findByText('Profile')).toBeInTheDocument()
  })

  it('renders settings page', async () => {
    renderWithRouter(routes, '/settings')
    expect(await screen.findByText('Settings')).toBeInTheDocument()
  })

  it('renders reports page', async () => {
    renderWithRouter(routes, '/reports')
    expect(await screen.findByText('Reports')).toBeInTheDocument()
  })
})
