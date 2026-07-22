import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('AURA dashboard', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('renders the workspace overview and its main regions', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Good morning, Alex.' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Your AI team' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Recent activity' })).toBeInTheDocument()
  })

  it('filters agents from the global search field', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByRole('searchbox', { name: 'Search workspace' }), 'research')

    expect(screen.getByText('Research Scout')).toBeInTheDocument()
    expect(screen.queryByText('Content Studio')).not.toBeInTheDocument()
  })

  it('switches theme and stores the preference', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(localStorage.getItem('aura-theme')).toBe('dark')
  })

  it('opens the create menu and an agent action menu', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Create new' }))
    expect(screen.getByRole('menuitem', { name: 'New agent' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open menu for Research Scout' }))
    expect(screen.getByRole('menuitem', { name: 'Duplicate agent' })).toBeInTheDocument()
  })
})
