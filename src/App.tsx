import { useMemo, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { AgentSection } from './components/AgentSection'
import { CreateDialog } from './components/CreateDialog'
import type { AgentFormValues, CreateKind, WorkflowFormValues } from './components/CreateDialog'
import { InsightRail } from './components/InsightRail'
import { Overview } from './components/Overview'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { agents, initialWorkflow } from './data/mockData'
import type { Agent } from './data/mockData'
import { useTheme } from './hooks/useTheme'
import { filterAgents } from './lib/agents'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [activeNav, setActiveNav] = useState('Home')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [createKind, setCreateKind] = useState<CreateKind | null>(null)
  const [workspaceAgents, setWorkspaceAgents] = useState(agents)
  const [workflowCount, setWorkflowCount] = useState(7)
  const [currentWorkflow, setCurrentWorkflow] = useState(initialWorkflow)
  const [openAgentMenu, setOpenAgentMenu] = useState<string | null>(null)
  const [toast, setToast] = useState('')

  const visibleAgents = useMemo(() => filterAgents(workspaceAgents, query), [workspaceAgents, query])

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  const handleNavChange = (label: string) => {
    setActiveNav(label)
    setMobileOpen(false)
    if (label !== 'Home') showToast(`${label} is available in the full product.`)
  }

  const handleCreate = (kind: CreateKind) => {
    setCreateOpen(false)
    setCreateKind(kind)
  }

  const getInitials = (name: string) => name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')

  const handleCreateAgent = ({ name, goal, model }: AgentFormValues) => {
    const tones: Agent['tone'][] = ['coral', 'amber', 'mint', 'sky']
    const newAgent: Agent = {
      id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      name,
      description: goal,
      tags: [model, 'Custom'],
      status: 'Draft',
      initials: getInitials(name),
      tone: tones[workspaceAgents.length % tones.length],
      runs: 0,
    }
    setWorkspaceAgents((current) => [...current, newAgent])
    setCreateKind(null)
    setQuery('')
    showToast(`${name} joined your AI team.`)
  }

  const handleCreateWorkflow = ({ name, objective }: WorkflowFormValues) => {
    setCurrentWorkflow({ name, objective, completedSteps: 1, totalSteps: 3 })
    setWorkflowCount((current) => current + 1)
    setCreateKind(null)
    showToast(`${name} is ready to build.`)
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
        agentCount={workspaceAgents.length}
        workflowCount={workflowCount}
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
          <Overview
            agentCount={workspaceAgents.length}
            workflowCount={workflowCount}
            workflow={currentWorkflow}
            onAction={showToast}
          />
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
      {createKind ? (
        <CreateDialog
          kind={createKind}
          onClose={() => setCreateKind(null)}
          onCreateAgent={handleCreateAgent}
          onCreateWorkflow={handleCreateWorkflow}
        />
      ) : null}
      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <CheckCircle2 size={18} /> {toast}
      </div>
    </div>
  )
}
