import {
  Bot,
  ChevronDown,
  GitBranch,
  LayoutDashboard,
  Library,
  PanelLeftClose,
  PanelLeftOpen,
  Settings2,
  Sparkles,
  X,
} from 'lucide-react'

const primaryNav = [
  { label: 'Home', icon: LayoutDashboard },
  { label: 'Agents', icon: Bot },
  { label: 'Workflows', icon: GitBranch },
  { label: 'Assets', icon: Library },
]

interface SidebarProps {
  activeNav: string
  collapsed: boolean
  mobileOpen: boolean
  agentCount: number
  workflowCount: number
  onNavChange: (label: string) => void
  onToggle: () => void
  onCloseMobile: () => void
}

export function Sidebar({
  activeNav,
  collapsed,
  mobileOpen,
  agentCount,
  workflowCount,
  onNavChange,
  onToggle,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      <button
        className={`sidebar-backdrop ${mobileOpen ? 'is-visible' : ''}`}
        aria-label="Close navigation"
        aria-hidden="true"
        onClick={onCloseMobile}
        tabIndex={-1}
      />
      <aside className={`sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'is-open' : ''}`}>
        <div className="sidebar__top">
          <a className="brand" href="#main-content" aria-label="PALmind dashboard home">
            <span className="brand__mark" aria-hidden="true">
              <Sparkles size={18} strokeWidth={2.4} />
            </span>
            <span className="brand__name">PALmind</span>
          </a>
          <button className="icon-button sidebar__mobile-close" onClick={onCloseMobile} aria-label="Close navigation">
            <X size={20} />
          </button>
        </div>

        <button className="workspace-switcher" aria-label="Switch workspace">
          <span className="workspace-switcher__logo">NS</span>
          <span className="workspace-switcher__copy">
            <strong>Northstar Studio</strong>
            <small>Creative workspace</small>
          </span>
          <ChevronDown className="workspace-switcher__chevron" size={16} />
        </button>

        <nav className="sidebar__nav" aria-label="Primary navigation">
          <span className="sidebar__eyebrow">Workspace</span>
          {primaryNav.map(({ label, icon: Icon }) => {
            const count = label === 'Agents' ? agentCount : label === 'Workflows' ? workflowCount : undefined
            return (
              <button
                key={label}
                className={`nav-item ${activeNav === label ? 'is-active' : ''}`}
                onClick={() => onNavChange(label)}
                aria-current={activeNav === label ? 'page' : undefined}
                title={collapsed ? label : undefined}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span className="nav-item__label">{label}</span>
                {count !== undefined ? <span className="nav-item__count">{count}</span> : null}
              </button>
            )
          })}
        </nav>

        <div className="sidebar__footer">
          <button className="nav-item" onClick={() => onNavChange('Settings')} title={collapsed ? 'Settings' : undefined}>
            <Settings2 size={19} strokeWidth={1.8} />
            <span className="nav-item__label">Settings</span>
          </button>
          <button className="account-card" aria-label="Open account menu">
            <span className="avatar">ĐA</span>
            <span className="account-card__copy">
              <strong>Đỗ Đức Anh</strong>
              <small>duc.anh@palmind.ai</small>
            </span>
            <ChevronDown className="account-card__chevron" size={15} />
          </button>
          <button
            className="sidebar__collapse"
            onClick={onToggle}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            <span>{collapsed ? 'Expand' : 'Collapse sidebar'}</span>
          </button>
        </div>
      </aside>
    </>
  )
}
