import { Bell, Menu, Moon, Plus, Search, Sun } from 'lucide-react'
import type { Theme } from '../hooks/useTheme'
import type { CreateKind } from './CreateDialog'

interface TopBarProps {
  query: string
  theme: Theme
  createOpen: boolean
  onQueryChange: (query: string) => void
  onToggleTheme: () => void
  onToggleCreate: () => void
  onOpenMobile: () => void
  onCreate: (kind: CreateKind) => void
}

export function TopBar({
  query,
  theme,
  createOpen,
  onQueryChange,
  onToggleTheme,
  onToggleCreate,
  onOpenMobile,
  onCreate,
}: TopBarProps) {
  return (
    <header className="topbar">
      <button className="icon-button topbar__menu" onClick={onOpenMobile} aria-label="Open navigation">
        <Menu size={21} />
      </button>
      <div className="search-field">
        <Search size={18} aria-hidden="true" />
        <label className="sr-only" htmlFor="workspace-search">Search workspace</label>
        <input
          id="workspace-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search agents, workflows, assets…"
          aria-label="Search workspace"
        />
        <kbd>⌘ K</kbd>
      </div>
      <div className="topbar__actions">
        <button
          className="icon-button"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
        >
          {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
        </button>
        <button className="icon-button notification-button" aria-label="Notifications">
          <Bell size={19} />
          <span aria-hidden="true" />
        </button>
        <div className="create-menu-wrap">
          <button className="primary-button" onClick={onToggleCreate} aria-label="Create new" aria-expanded={createOpen}>
            <Plus size={18} />
            <span>Create new</span>
          </button>
          {createOpen ? (
            <div className="popover create-popover" role="menu">
              <button role="menuitem" aria-label="New agent" onClick={() => onCreate('agent')}>
                <span className="popover__icon">A</span>
                <span><strong>New agent</strong><small>Build a focused AI teammate</small></span>
              </button>
              <button role="menuitem" aria-label="New workflow" onClick={() => onCreate('workflow')}>
                <span className="popover__icon popover__icon--alt">W</span>
                <span><strong>New workflow</strong><small>Connect agents into a flow</small></span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
