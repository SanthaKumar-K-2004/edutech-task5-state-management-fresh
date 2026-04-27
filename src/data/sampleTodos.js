const SAMPLE_TASKS = [
  {
    title: 'Read React Hooks documentation',
    completed: true,
    priority: 'medium',
    tag: 'learning',
  },
  {
    title: 'Create reusable Todo item component',
    completed: false,
    priority: 'high',
    tag: 'frontend',
  },
  {
    title: 'Sync todos with localStorage',
    completed: true,
    priority: 'high',
    tag: 'state',
  },
  {
    title: 'Implement active/completed filters',
    completed: false,
    priority: 'medium',
    tag: 'logic',
  },
  {
    title: 'Add search support for todos',
    completed: false,
    priority: 'medium',
    tag: 'ux',
  },
  {
    title: 'Handle keyboard shortcut for quick input',
    completed: true,
    priority: 'low',
    tag: 'accessibility',
  },
  {
    title: 'Write README summary for submission',
    completed: false,
    priority: 'high',
    tag: 'documentation',
  },
  {
    title: 'Take UI screenshots for GitHub submission',
    completed: false,
    priority: 'low',
    tag: 'submission',
  },
]

export function createSampleTodos() {
  return SAMPLE_TASKS.map((task, index) => ({
    id: crypto.randomUUID(),
    title: task.title,
    completed: task.completed,
    priority: task.priority,
    tag: task.tag,
    createdAt: new Date(Date.now() - index * 60_000).toISOString(),
  }))
}

export function mergeSampleTodos(existingTodos) {
  const existingTitles = new Set(
    existingTodos.map((todo) => todo.title.trim().toLowerCase()),
  )

  const newSampleTodos = createSampleTodos().filter(
    (todo) => !existingTitles.has(todo.title.trim().toLowerCase()),
  )

  return [...newSampleTodos, ...existingTodos]
}
