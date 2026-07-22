import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('PALmind dashboard', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('renders the workspace overview and its main regions', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'PALmind dashboard home' })).toBeInTheDocument()
    expect(screen.getByText('Đỗ Đức Anh')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Good morning, Đức Anh.' })).toBeInTheDocument()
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
    expect(localStorage.getItem('palmind-theme')).toBe('dark')
  })

  it('opens the create menu and an agent action menu', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Create new' }))
    expect(screen.getByRole('menuitem', { name: 'New agent' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open menu for Research Scout' }))
    expect(screen.getByRole('menuitem', { name: 'Duplicate agent' })).toBeInTheDocument()
  })

  it('creates a new agent and adds it to the AI team', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Create new' }))
    await user.click(screen.getByRole('menuitem', { name: 'New agent' }))

    expect(screen.getByRole('dialog', { name: 'Create an agent' })).toBeInTheDocument()
    await user.type(screen.getByLabelText('Agent name'), 'Insight Analyst')
    await user.type(screen.getByLabelText('Agent goal'), 'Turn customer feedback into clear product insights.')
    await user.selectOptions(screen.getByLabelText('AI model'), 'Gemini 2.5 Pro')
    await user.click(screen.getByRole('button', { name: 'Create agent' }))

    expect(screen.queryByRole('dialog', { name: 'Create an agent' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Insight Analyst' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Agents 5' })).toBeInTheDocument()
  })

  it('creates a workflow and makes it the current draft', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Create new' }))
    await user.click(screen.getByRole('menuitem', { name: 'New workflow' }))

    expect(screen.getByRole('dialog', { name: 'Create a workflow' })).toBeInTheDocument()
    await user.type(screen.getByLabelText('Workflow name'), 'Voice of Customer Loop')
    await user.type(screen.getByLabelText('Workflow objective'), 'Collect, synthesize, and route customer insights.')
    await user.click(screen.getByRole('button', { name: 'Create workflow' }))

    expect(screen.queryByRole('dialog', { name: 'Create a workflow' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Voice of Customer Loop' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Workflows 8' })).toBeInTheDocument()
  })
})
