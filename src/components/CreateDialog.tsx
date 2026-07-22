import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Bot, GitBranch, Sparkles, X } from 'lucide-react'
import './CreateDialog.css'

export type CreateKind = 'agent' | 'workflow'

export interface AgentFormValues {
  name: string
  goal: string
  model: string
}

export interface WorkflowFormValues {
  name: string
  objective: string
}

interface CreateDialogProps {
  kind: CreateKind
  onClose: () => void
  onCreateAgent: (values: AgentFormValues) => void
  onCreateWorkflow: (values: WorkflowFormValues) => void
}

export function CreateDialog({ kind, onClose, onCreateAgent, onCreateWorkflow }: CreateDialogProps) {
  const titleId = useId()
  const nameId = useId()
  const descriptionId = useId()
  const modelId = useId()
  const dialogRef = useRef<HTMLElement>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [model, setModel] = useState('GPT-4.1')
  const isAgent = kind === 'agent'
  const canSubmit = name.trim().length > 0 && description.trim().length > 0

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return

      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input, textarea, select') ?? [],
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanDescription = description.trim()
    if (!cleanName || !cleanDescription) return

    if (isAgent) onCreateAgent({ name: cleanName, goal: cleanDescription, model })
    else onCreateWorkflow({ name: cleanName, objective: cleanDescription })
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="create-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className="create-dialog__header">
          <span className={`create-dialog__icon ${isAgent ? '' : 'create-dialog__icon--workflow'}`} aria-hidden="true">
            {isAgent ? <Bot size={22} /> : <GitBranch size={22} />}
          </span>
          <div>
            <span className="section-kicker">Start something new</span>
            <h2 id={titleId}>{isAgent ? 'Create an agent' : 'Create a workflow'}</h2>
          </div>
          <button className="icon-button icon-button--small" type="button" onClick={onClose} aria-label="Close create dialog">
            <X size={19} />
          </button>
        </header>

        <form className="create-form" onSubmit={handleSubmit}>
          <div className="create-form__intro">
            <Sparkles size={17} aria-hidden="true" />
            <p>{isAgent
              ? 'Give your teammate one clear goal. You can fine-tune its tools and knowledge later.'
              : 'Define the outcome first. PALmind will prepare a flexible starting canvas.'}</p>
          </div>

          <div className="form-field">
            <label htmlFor={nameId}>{isAgent ? 'Agent name' : 'Workflow name'}</label>
            <input
              id={nameId}
              autoFocus
              required
              maxLength={48}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={isAgent ? 'e.g. Insight Analyst' : 'e.g. Voice of Customer Loop'}
            />
            <small>{name.length}/48</small>
          </div>

          <div className="form-field">
            <label htmlFor={descriptionId}>{isAgent ? 'Agent goal' : 'Workflow objective'}</label>
            <textarea
              id={descriptionId}
              required
              rows={4}
              maxLength={180}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder={isAgent ? 'What should this agent help you accomplish?' : 'What outcome should this workflow deliver?'}
            />
            <small>{description.length}/180</small>
          </div>

          {isAgent ? (
            <div className="form-field">
              <label htmlFor={modelId}>AI model</label>
              <select id={modelId} value={model} onChange={(event) => setModel(event.target.value)}>
                <option>GPT-4.1</option>
                <option>Claude 4 Sonnet</option>
                <option>Gemini 2.5 Pro</option>
              </select>
              <small>Choose the model that best fits this teammate.</small>
            </div>
          ) : (
            <div className="workflow-starter" aria-label="Workflow starter">
              <span className="form-label">Starter structure</span>
              <div className="workflow-starter__steps" aria-hidden="true">
                <span>Input</span><i /><span>Process</span><i /><span>Review</span>
              </div>
              <small>A simple three-stage canvas, ready for your agents.</small>
            </div>
          )}

          <footer className="create-dialog__footer">
            <button className="secondary-button" type="button" onClick={onClose}>Cancel</button>
            <button className="primary-button" type="submit" disabled={!canSubmit}>
              {isAgent ? <Bot size={17} /> : <GitBranch size={17} />}
              {isAgent ? 'Create agent' : 'Create workflow'}
            </button>
          </footer>
        </form>
      </section>
    </div>
  )
}
