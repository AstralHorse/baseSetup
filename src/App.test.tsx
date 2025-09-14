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
    expect(await screen.findByText('Welcome to your loyalty program dashboard')).toBeInTheDocument()
  })

  it('renders not found page for invalid routes', async () => {
    renderWithRouter('/invalid-route')
    expect(await screen.findByText('Page Not Found')).toBeInTheDocument()
  })

  it('renders profile page', async () => {
    renderWithRouter('/profile')
    expect(
      await screen.findByText('Manage your account settings and preferences')
    ).toBeInTheDocument()
  })

  it('renders settings page', async () => {
    renderWithRouter('/settings')
    expect(
      await screen.findByText('Manage your account preferences and notifications')
    ).toBeInTheDocument()
  })

  it('renders reports page', async () => {
    renderWithRouter('/reports')
    expect(
      await screen.findByText('View your loyalty program activity and history')
    ).toBeInTheDocument()
  })
})
