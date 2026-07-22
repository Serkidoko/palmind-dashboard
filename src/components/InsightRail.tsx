import { ArrowRight, CheckCircle2, Clock3, CreditCard, Zap } from 'lucide-react'
import { activities, weeklyUsage } from '../data/mockData'

interface InsightRailProps {
  onAction: (message: string) => void
}

export function InsightRail({ onAction }: InsightRailProps) {
  return (
    <aside className="insight-rail" aria-label="Workspace insights">
      <section className="panel activity-panel" aria-labelledby="activity-title">
        <div className="panel__header panel__header--compact">
          <div><span className="section-kicker">Live updates</span><h2 id="activity-title">Recent activity</h2></div>
          <button className="icon-button icon-button--small" aria-label="View activity history" onClick={() => onAction('Activity history opened.')}>
            <Clock3 size={17} />
          </button>
        </div>
        <ol className="activity-list">
          {activities.map(({ id, title, detail, time, icon: Icon, tone }) => (
            <li key={id}>
              <span className={`activity-list__icon tone-${tone}`}><Icon size={16} /></span>
              <span className="activity-list__copy"><strong>{title}</strong><small>{detail}</small></span>
              <time>{time}</time>
            </li>
          ))}
        </ol>
        <button className="text-button activity-panel__link" onClick={() => onAction('Activity history opened.')}>
          See all activity <ArrowRight size={15} />
        </button>
      </section>

      <section className="panel usage-panel" aria-labelledby="usage-title">
        <div className="usage-panel__header">
          <span className="metric-card__icon tone-amber"><Zap size={18} /></span>
          <span><span className="section-kicker">July allowance</span><h2 id="usage-title">AI credits</h2></span>
        </div>
        <div className="usage-panel__number"><strong>4,820</strong><span>of 7,000 left</span></div>
        <div className="credit-track" aria-label="31% of credits used"><span style={{ width: '31%' }} /></div>
        <div className="usage-panel__chart" aria-label="Credit usage over the last seven days">
          {weeklyUsage.map((value, index) => (
            <span key={index} style={{ height: `${value}%` }} aria-hidden="true" />
          ))}
        </div>
        <div className="chart-labels"><span>Thu</span><span>Today</span></div>
        <div className="plan-note"><CheckCircle2 size={16} /><span><strong>Pro plan</strong> · Renews Aug 01</span></div>
        <button className="secondary-button secondary-button--full" onClick={() => onAction('Billing settings opened.')}>
          <CreditCard size={16} /> Manage plan
        </button>
      </section>
    </aside>
  )
}
