import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { mergeSampleTodos } from './data/sampleTodos'

const STORAGE_KEY = 'task5-react-todos'

function FocusHint({ visible }) {
  useEffect(() => {
    if (!visible) {
      return undefined
    }

    const onKeyDown = (event) => {
      if (event.key === '/') {
        event.preventDefault()
        const input = document.getElementById('todo-input')
        input?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [visible])

  return (
    <p className="focus-hint">
      Tip: Press <kbd>/</kbd> to quickly focus the task input.
    </p>
  )
}

function App() {
  const [todos, setTodos] = useState(() => {
    const rawTodos = localStorage.getItem(STORAGE_KEY)
    if (!rawTodos) {
      return []
    }

    try {
      const parsedTodos = JSON.parse(rawTodos)
      return Array.isArray(parsedTodos) ? parsedTodos : []
    } catch {
      localStorage.removeItem(STORAGE_KEY)
      return []
    }
  })
  const [task, setTask] = useState('')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [showHint, setShowHint] = useState(true)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const filteredTodos = useMemo(() => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed)
    }

    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed)
    }

    return todos
  }, [filter, todos])

  const visibleTodos = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) {
      return filteredTodos
    }

    return filteredTodos.filter((todo) =>
      todo.title.toLowerCase().includes(query),
    )
  }, [filteredTodos, search])

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos],
  )

  useEffect(() => {
    const pending = todos.length - completedCount
    document.title = `Task 5 | ${pending} pending`
  }, [completedCount, todos.length])

  const addTodo = (event) => {
    event.preventDefault()
    const cleanTask = task.trim()
    if (!cleanTask) {
      return
    }

    const newTodo = {
      id: crypto.randomUUID(),
      title: cleanTask,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setTodos((currentTodos) => [newTodo, ...currentTodos])
    setTask('')
    setShowHint(false)
  }

  const toggleTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const removeTodo = (id) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed))
  }

  const loadSampleData = () => {
    setTodos((currentTodos) => mergeSampleTodos(currentTodos))
    setFilter('all')
    setSearch('')
    setShowHint(false)
  }

  const resetAll = () => {
    setTodos([])
    setTask('')
    setFilter('all')
    setSearch('')
    setShowHint(true)
  }

  const pendingCount = todos.length - completedCount

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Edutech Solution - Task 5</p>
        <h1>State Management and Component Lifecycle</h1>
        <p className="subtitle">
          Todo app built with React Hooks using dynamic state flow and lifecycle
          side effects.
        </p>
      </header>

      <section className="panel">
        <form className="todo-form" onSubmit={addTodo}>
          <input
            id="todo-input"
            type="text"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Add a new task"
            aria-label="New todo task"
          />
          <button type="submit">Add Task</button>
        </form>
        {showHint && <FocusHint visible={showHint} />}

        <div className="data-actions">
          <button type="button" onClick={loadSampleData}>
            Add Mock Data
          </button>
          <button type="button" className="reset-btn" onClick={resetAll}>
            Reset All
          </button>
        </div>

        <div className="search-wrap">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks"
            aria-label="Search todos"
          />
        </div>

        <div className="toolbar">
          <div className="filters">
            {['all', 'active', 'completed'].map((option) => (
              <button
                key={option}
                type="button"
                className={filter === option ? 'active' : ''}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="clear-btn"
            onClick={clearCompleted}
            disabled={!completedCount}
          >
            Clear Completed
          </button>
        </div>

        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.title}</span>
              </label>
              <button type="button" onClick={() => removeTodo(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>

        {!visibleTodos.length && (
          <p className="empty">No tasks in this view. Add one above.</p>
        )}

        <footer className="status-bar">
          <p>Total: {todos.length}</p>
          <p>Pending: {pendingCount}</p>
          <p>Completed: {completedCount}</p>
        </footer>
      </section>
    </main>
  )
}

export default App
