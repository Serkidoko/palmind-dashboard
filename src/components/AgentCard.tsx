import { MoreHorizontal, Play, Radio } from 'lucide-react'
import type { Agent } from '../data/mockData'

interface AgentCardProps {
  agent: Agent
  menuOpen: boolean
  onToggleMenu: () => void
  onAction: (message: string) => void
}

export function AgentCard({ agent, menuOpen, onToggleMenu, onAction }: AgentCardProps) {
  return (
    <article className="agent-card">
      <div className="agent-card__top">
        <span className={`agent-avatar tone-${agent.tone}`}>{agent.initials}</span>
        <div className="agent-card__menu-wrap">
          <button
            className="icon-button icon-button--small"
            aria-label={`Open menu for ${agent.name}`}
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
          >
            <MoreHorizontal size={19} />
          </button>
          {menuOpen ? (
            <div className="popover agent-popover" role="menu">
              <button role="menuitem" onClick={() => onAction(`${agent.name} opened in preview mode.`)}>Open agent</button>
              <button role="menuitem" onClick={() => onAction(`${agent.name} duplicated as a draft.`)}>Duplicate agent</button>
              <button role="menuitem" onClick={() => onAction(`Share options for ${agent.name} opened.`)}>Share</button>
            </div>
          ) : null}
        </div>
      </div>
      <div className="agent-card__copy">
        <div className="agent-card__title-row">
          <h3>{agent.name}</h3>
          <span className={`status-pill status-pill--${agent.status.toLowerCase()}`}>
            {agent.status === 'Active' ? <Radio size={12} /> : null}{agent.status}
          </span>
        </div>
        <p>{agent.description}</p>
      </div>
      <div className="agent-card__tags">
        {agent.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <div className="agent-card__footer">
        <span>{agent.runs} runs</span>
        <button aria-label={`Run ${agent.name}`} onClick={() => onAction(`${agent.name} started a preview run.`)}>
          <Play size={15} fill="currentColor" /> Run
        </button>
      </div>
    </article>
  )
}
