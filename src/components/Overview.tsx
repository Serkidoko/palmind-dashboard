import { ArrowUpRight, Bot, GitBranch, Play, Sparkles, Zap } from 'lucide-react'
import type { WorkflowDraft } from '../data/mockData'

const baseMetrics = [
  { label: 'Runs this month', value: '342', change: '+18.4%', icon: Play, tone: 'mint' },
  { label: 'AI credits', value: '4.8k', change: '68% remaining', icon: Zap, tone: 'amber' },
]

interface OverviewProps {
  agentCount: number
  workflowCount: number
  workflow: WorkflowDraft
  onAction: (message: string) => void
}

export function Overview({ agentCount, workflowCount, workflow, onAction }: OverviewProps) {
  const metrics = [
    { label: 'Active agents', value: String(agentCount), change: '+1 this month', icon: Bot, tone: 'coral' },
    { label: 'Workflows', value: String(workflowCount), change: '3 live', icon: GitBranch, tone: 'sky' },
    ...baseMetrics,
  ]
  const progress = Math.round((workflow.completedSteps / workflow.totalSteps) * 100)

  return (
    <>
      <section className="welcome" aria-labelledby="welcome-title">
        <div>
          <span className="section-kicker">Wednesday, July 22</span>
          <h1 id="welcome-title">Good morning, Đức Anh.</h1>
          <p>Your AI team handled 28 tasks while you were away.</p>
        </div>
        <button className="secondary-button" onClick={() => onAction('Weekly report is ready for preview.')}>
          View weekly report <ArrowUpRight size={16} />
        </button>
      </section>

      <section className="continue-card" aria-labelledby="continue-title">
        <div className="continue-card__visual" aria-hidden="true">
          <div className="orbit orbit--one" />
          <div className="orbit orbit--two" />
          <span className="continue-card__spark"><Sparkles size={22} /></span>
          <span className="node node--one">R</span>
          <span className="node node--two">C</span>
          <span className="node node--three">Q</span>
        </div>
        <div className="continue-card__content">
          <span className="section-kicker section-kicker--light">Continue building</span>
          <h2 id="continue-title">{workflow.name}</h2>
          <p>{workflow.objective}</p>
          <div className="workflow-meta">
            <span><span className="status-dot" /> Draft saved 18 min ago</span>
            <span>{workflow.completedSteps} of {workflow.totalSteps} steps</span>
          </div>
          <div className="workflow-progress" aria-label={`Workflow progress: ${workflow.completedSteps} of ${workflow.totalSteps} steps`}>
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button className="continue-card__button" onClick={() => onAction('Workflow builder opened in preview mode.')}>
          Continue editing <ArrowUpRight size={17} />
        </button>
      </section>

      <section className="metric-grid" aria-label="Workspace metrics">
        {metrics.map(({ label, value, change, icon: Icon, tone }) => (
          <article className="metric-card" key={label}>
            <span className={`metric-card__icon tone-${tone}`}><Icon size={18} /></span>
            <span className="metric-card__label">{label}</span>
            <strong>{value}</strong>
            <small>{change}</small>
          </article>
        ))}
      </section>
    </>
  )
}
