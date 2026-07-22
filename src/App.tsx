import { useMemo, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { AgentSection } from './components/AgentSection'
import { InsightRail } from './components/InsightRail'
import { Overview } from './components/Overview'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { agents } from './data/mockData'
import { useTheme } from './hooks/useTheme'
import { filterAgents } from './lib/agents'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [activeNav, setActiveNav] = useState('Home')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [openAgentMenu, setOpenAgentMenu] = useState<string | null>(null)
  const [toast, setToast] = useState('')

  const visibleAgents = useMemo(() => filterAgents(agents, query), [query])

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  const handleNavChange = (label: string) => {
    setActiveNav(label)
    setMobileOpen(false)
    if (label !== 'Home') showToast(`${label} is available in the full product.`)
  }

  const handleCreate = (kind: string) => {
    setCreateOpen(false)
    showToast(`New ${kind} canvas opened in preview mode.`)
  }

  return (
    <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        activeNav={activeNav}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onNavChange={handleNavChange}
        onToggle={() => setSidebarCollapsed((value) => !value)}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="app-frame">
        <TopBar
          query={query}
          theme={theme}
          createOpen={createOpen}
          onQueryChange={setQuery}
          onToggleTheme={toggleTheme}
          onToggleCreate={() => setCreateOpen((value) => !value)}
          onOpenMobile={() => setMobileOpen(true)}
          onCreate={handleCreate}
        />
        <main id="main-content" className="dashboard">
          <Overview onAction={showToast} />
          <div className="content-grid">
            <AgentSection
              agents={visibleAgents}
              openMenuId={openAgentMenu}
              query={query}
              onToggleMenu={(id) => setOpenAgentMenu((current) => (current === id ? null : id))}
              onAction={showToast}
            />
            <InsightRail onAction={showToast} />
          </div>
        </main>
      </div>
      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <CheckCircle2 size={18} /> {toast}
      </div>
    </div>
  )
}
