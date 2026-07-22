import type { LucideIcon } from 'lucide-react'
import { Bot, GitBranch, Play, Sparkles } from 'lucide-react'

export interface Agent {
  id: string
  name: string
  description: string
  tags: string[]
  status: 'Active' | 'Draft'
  initials: string
  tone: 'coral' | 'amber' | 'mint' | 'sky'
  runs: number
}

export interface WorkflowDraft {
  name: string
  objective: string
  completedSteps: number
  totalSteps: number
}

export const initialWorkflow: WorkflowDraft = {
  name: 'Campaign Content Engine',
  objective: 'Research, shape, and quality-check a complete launch campaign with your AI team.',
  completedSteps: 5,
  totalSteps: 7,
}

export interface ActivityItem {
  id: string
  title: string
  detail: string
  time: string
  icon: LucideIcon
  tone: string
}

export const agents: Agent[] = [
  {
    id: 'research-scout',
    name: 'Research Scout',
    description: 'Maps emerging signals, competitors, and useful source material.',
    tags: ['Research', 'Web'],
    status: 'Active',
    initials: 'RS',
    tone: 'coral',
    runs: 128,
  },
  {
    id: 'content-studio',
    name: 'Content Studio',
    description: 'Turns a strategic brief into clear, on-brand launch copy.',
    tags: ['Writing', 'Brand'],
    status: 'Active',
    initials: 'CS',
    tone: 'amber',
    runs: 94,
  },
  {
    id: 'quality-editor',
    name: 'Quality Editor',
    description: 'Reviews every deliverable for voice, clarity, and accuracy.',
    tags: ['Review', 'Quality'],
    status: 'Draft',
    initials: 'QE',
    tone: 'mint',
    runs: 36,
  },
  {
    id: 'client-concierge',
    name: 'Client Concierge',
    description: 'Prepares thoughtful answers from your approved knowledge base.',
    tags: ['Support', 'Knowledge'],
    status: 'Active',
    initials: 'CC',
    tone: 'sky',
    runs: 71,
  },
]

export const activities: ActivityItem[] = [
  {
    id: 'activity-1',
    title: 'Launch Brief completed',
    detail: 'Content Studio · 8 steps',
    time: '12m',
    icon: Sparkles,
    tone: 'coral',
  },
  {
    id: 'activity-2',
    title: 'Research Scout updated',
    detail: '2 new knowledge sources',
    time: '1h',
    icon: Bot,
    tone: 'sky',
  },
  {
    id: 'activity-3',
    title: 'Strategy workflow ran',
    detail: 'Completed in 2m 18s',
    time: '3h',
    icon: Play,
    tone: 'mint',
  },
  {
    id: 'activity-4',
    title: 'Review step added',
    detail: 'Campaign Content Engine',
    time: '1d',
    icon: GitBranch,
    tone: 'amber',
  },
]

export const weeklyUsage = [34, 52, 43, 68, 57, 88, 72]
