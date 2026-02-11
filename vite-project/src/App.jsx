import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState('list')
  const [todos, setTodos] = useState([
    {
      id: 't1',
      name: 'Aarav Singh',
      email: 'aarav@example.com',
      contact: '+91 98765 43210',
      address: 'B-14, Green Park, Delhi',
      note: 'Set today’s priority',
      done: false
    },
    {
      id: 't2',
      name: 'Diya Sharma',
      email: 'diya@example.com',
      contact: '+91 99887 66554',
      address: '304, Lake View, Pune',
      note: 'Plan tomorrow’s top 3',
      done: false
    }
  ])

  const [form, setForm] = useState({
    name: '',
    email: '',
    contact: '',
    address: '',
    note: ''
  })
  const [error, setError] = useState('')

  const completedCount = useMemo(
    () => todos.filter((t) => t.done).length,
    [todos]
  )

  const addTodo = (evt) => {
    evt.preventDefault()
    const { name, email, contact, address, note } = form
    if (!name.trim() || !email.trim() || !contact.trim() || !address.trim()) {
      setError('Name, email, contact, and address are required.')
      return
    }

    const newTodo = {
      id: Date.now().toString(36),
      name: name.trim(),
      email: email.trim(),
      contact: contact.trim(),
      address: address.trim(),
      note: note.trim(),
      done: false
    }

    setTodos((prev) => [newTodo, ...prev])
    setForm({ name: '', email: '', contact: '', address: '', note: '' })
    setError('')
    setPage('list') // return to list view after submit
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    )
  }

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id))
  }

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  return (
    <div className="layout">
      <header className="hero">
        <div>
          <p className="eyebrow">JBM group</p>
          <h1>Todo application</h1>
          <p className="lede">
            Form page collects name, email, contact, address; after submit you return to this list.
          </p>
        </div>
        <div className="hero-actions">
          {page === 'list' ? (
            <button className="primary" onClick={() => setPage('form')}>
              Add a task
            </button>
          ) : (
            <button className="ghost" onClick={() => setPage('list')}>
              Back to list
            </button>
          )}
        </div>
      </header>

      {page === 'list' ? (
        <section className="card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">Today</p>
              <h2>Your tasks</h2>
            </div>
            <div className="pill">
              {completedCount}/{todos.length} done
            </div>
          </div>

          {todos.length === 0 ? (
            <p className="empty">No tasks yet. Click “Add a task” to begin.</p>
          ) : (
            <ul className="todo-list">
              {todos.map((item) => (
                <li key={item.id} className={item.done ? 'done' : ''}>
                  <label>
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleTodo(item.id)}
                    />
                    <div className="todo-text">
                      <span className="title">
                        {item.name} {item.note ? `• ${item.note}` : ''}
                      </span>
                      <span className="meta">
                        {item.email} · {item.contact} · {item.address}
                      </span>
                    </div>
                  </label>
                  <button
                    className="icon-btn"
                    aria-label="Delete task"
                    onClick={() => removeTodo(item.id)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <section className="card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">New task</p>
              <h2>Enter details</h2>
            </div>
          </div>

          <form className="todo-form" onSubmit={addTodo}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange('name')}
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange('email')}
            />

            <label htmlFor="contact">Contact</label>
            <input
              id="contact"
              type="text"
              placeholder="+91 98765 43210"
              value={form.contact}
              onChange={handleChange('contact')}
            />

            <label htmlFor="address">Address</label>
            <input
              id="address"
              type="text"
              placeholder="House / Street / City"
              value={form.address}
              onChange={handleChange('address')}
            />

            <label htmlFor="note">Task / Note (optional)</label>
            <input
              id="note"
              type="text"
              placeholder="What should be done?"
              value={form.note}
              onChange={handleChange('note')}
            />

            {error && <p className="error">{error}</p>}
            <div className="form-actions">
              <button type="button" className="ghost" onClick={() => setPage('list')}>
                Cancel
              </button>
              <button type="submit" className="primary">
                Save task
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  )
}

export default App
