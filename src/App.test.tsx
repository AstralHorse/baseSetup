import { describe, it, expect, beforeEach } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithRouter } from './test/test-setup'

describe('App Router', () => {
  beforeEach(() => {
    // Clear any lingering router state
    window.history.pushState({}, '', '/')
  })

  it('renders dashboard page by default', async () => {
    renderWithRouter('/')
    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
  })

  it('renders not found page for invalid routes', async () => {
    renderWithRouter('/invalid-route')
    expect(await screen.findByText('404 - Page Not Found')).toBeInTheDocument()
  })

  it('renders profile page', async () => {
    renderWithRouter('/profile')
    expect(await screen.findByText('Profile')).toBeInTheDocument()
  })

  it('renders settings page', async () => {
    renderWithRouter('/settings')
    expect(await screen.findByText('Settings')).toBeInTheDocument()
  })

  it('renders reports page', async () => {
    renderWithRouter('/reports')
    expect(await screen.findByText('Reports')).toBeInTheDocument()
  })
})
