export interface SearchableAgent {
  id: string
  name: string
  description: string
  tags: string[]
}

export function filterAgents<T extends SearchableAgent>(agents: T[], query: string): T[] {
  const normalizedQuery = query.trim().toLocaleLowerCase()

  if (!normalizedQuery) return agents

  return agents.filter((agent) =>
    [agent.name, agent.description, ...agent.tags].some((value) =>
      value.toLocaleLowerCase().includes(normalizedQuery),
    ),
  )
}
