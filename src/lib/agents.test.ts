import { describe, expect, it } from 'vitest'
import { filterAgents } from './agents'

const agents = [
  { id: '1', name: 'Research Scout', description: 'Finds market signals', tags: ['Research'] },
  { id: '2', name: 'Content Studio', description: 'Drafts launch copy', tags: ['Writing'] },
]

describe('filterAgents', () => {
  it('matches agent names without regard to casing', () => {
    expect(filterAgents(agents, 'research')).toEqual([agents[0]])
  })

  it('matches descriptions and tags', () => {
    expect(filterAgents(agents, 'writing')).toEqual([agents[1]])
  })

  it('returns every agent for a blank query', () => {
    expect(filterAgents(agents, '   ')).toEqual(agents)
  })
})
