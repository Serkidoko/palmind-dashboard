import { ArrowRight, SearchX } from 'lucide-react'
import type { Agent } from '../data/mockData'
import { AgentCard } from './AgentCard'

interface AgentSectionProps {
  agents: Agent[]
  openMenuId: string | null
  query: string
  onToggleMenu: (id: string) => void
  onAction: (message: string) => void
}

export function AgentSection({ agents, openMenuId, query, onToggleMenu, onAction }: AgentSectionProps) {
  return (
    <section className="panel agent-section" aria-labelledby="agents-title">
      <div className="panel__header">
        <div><span className="section-kicker">Built for your work</span><h2 id="agents-title">Your AI team</h2></div>
        <button className="text-button" onClick={() => onAction('All agents view selected.')}>View all <ArrowRight size={16} /></button>
      </div>
      {agents.length ? (
        <div className="agent-grid">
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              menuOpen={openMenuId === agent.id}
              onToggleMenu={() => onToggleMenu(agent.id)}
              onAction={onAction}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state" role="status">
          <SearchX size={24} />
          <strong>No agents found</strong>
          <span>Try a different search than “{query}”.</span>
        </div>
      )}
    </section>
  )
}
