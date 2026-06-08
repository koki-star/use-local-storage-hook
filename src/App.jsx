import { useEffect, useState } from 'react'
import './App.css'
import useLocalStorage from './hooks/useLocalStorage.js'

const STORAGE_KEYS = {
  theme: 'demo-theme',
  name: 'demo-name',
  count: 'demo-count',
}

const STATUS_KEY = 'demo-status-message'

function App() {
  const [isDarkMode, setIsDarkMode] = useLocalStorage(STORAGE_KEYS.theme, false)
  const [name, setName] = useLocalStorage(STORAGE_KEYS.name, '')
  const [count, setCount] = useLocalStorage(STORAGE_KEYS.count, 0)
  const [statusMessage, setStatusMessage] = useState(() => {
    if (typeof window === 'undefined') {
      return 'Fallback default value used'
    }

    const storedStatus = window.sessionStorage.getItem(STATUS_KEY)

    if (storedStatus) {
      window.sessionStorage.removeItem(STATUS_KEY)
      return storedStatus
    }

    const hasSavedValues = Object.values(STORAGE_KEYS).some((key) => {
      return window.localStorage.getItem(key) !== null
    })

    return hasSavedValues
      ? 'Loaded saved value after refresh'
      : 'Fallback default value used'
  })

  useEffect(() => {
    document.body.classList.toggle('dark', isDarkMode)

    return () => {
      document.body.classList.remove('dark')
    }
  }, [isDarkMode])

  function handleThemeToggle() {
    setIsDarkMode((currentMode) => !currentMode)
    setStatusMessage('Saved to localStorage')
  }

  function handleNameChange(event) {
    setName(event.target.value)
    setStatusMessage('Saved to localStorage')
  }

  function handleCounterChange(changeAmount) {
    setCount((currentCount) => currentCount + changeAmount)
    setStatusMessage('Saved to localStorage')
  }

  function clearSavedValues() {
    Object.values(STORAGE_KEYS).forEach((key) => {
      window.localStorage.removeItem(key)
    })

    window.sessionStorage.setItem(STATUS_KEY, 'Fallback default value used')
    window.location.reload()
  }

  return (
    <main className={`app-shell ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="glow glow-left" aria-hidden="true" />
      <div className="glow glow-right" aria-hidden="true" />

      <section className="app-card">
        <div className="hero">
          <h1>useLocalStorage</h1>
          <p className="hero-copy">
            This hook works like React state, then keeps the value in browser
            localStorage so it still exists after refresh.
          </p>
        </div>

        <div className="status-banner">
          <span className="status-label">Storage status</span>
          <strong>{statusMessage}</strong>
        </div>

        <div className="layout-grid">
          <section className="panel control-panel">
            <div className="panel-heading">
              <h2>Live Demo Controls</h2>
              <p>Use these controls for the normal and edge-case checks.</p>
            </div>

            <div className="demo-block">
              <div className="demo-copy">
                <h3>Theme toggle</h3>
                <p>Refresh after toggling to confirm the theme stays saved.</p>
              </div>
              <button type="button" className="action-button" onClick={handleThemeToggle}>
                {isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              </button>
            </div>

            <div className="demo-block">
              <div className="demo-copy">
                <h3>Name input</h3>
                <p>Try a normal name, an empty input, or a very long value.</p>
              </div>
              <label className="field-label" htmlFor="saved-name">
                Saved name
              </label>
              <input
                id="saved-name"
                className="text-input"
                type="text"
                value={name}
                onChange={handleNameChange}
                placeholder="Type a name and refresh"
              />
            </div>

            <div className="demo-block">
              <div className="demo-copy">
                <h3>Counter</h3>
                <p>Increase or decrease the value and refresh to verify it stays.</p>
              </div>
              <div className="counter-row">
                <button
                  type="button"
                  className="small-button"
                  onClick={() => handleCounterChange(-1)}
                >
                  -1
                </button>
                <strong className="counter-value">{count}</strong>
                <button
                  type="button"
                  className="small-button"
                  onClick={() => handleCounterChange(1)}
                >
                  +1
                </button>
              </div>
            </div>

            <div className="demo-block clear-block">
              <div className="demo-copy">
                <h3>Clear saved values</h3>
                <p>Use this before refresh to show the default fallback behavior.</p>
              </div>
              <button type="button" className="ghost-button" onClick={clearSavedValues}>
                Clear localStorage and reload
              </button>
            </div>
          </section>

          <section className="panel results-panel">
            <div className="panel-heading">
              <h2>Visible Test Output</h2>
              <p>These values should match what loads after each refresh.</p>
            </div>

            <div className="result-card">
              <span>Current theme</span>
              <strong>{isDarkMode ? 'Dark mode active' : 'Light mode active'}</strong>
            </div>

            <div className="result-card">
              <span>Saved name</span>
              <strong>{name || 'Empty name saved without crashing'}</strong>
            </div>

            <div className="result-card">
              <span>Saved counter</span>
              <strong>{count}</strong>
            </div>

            <div className="result-card checklist">
              <span>Suggested demo order</span>
              <ul>
                <li>Theme toggle</li>
                <li>Name input</li>
                <li>Counter</li>
                <li>Empty name</li>
                <li>Long name</li>
                <li>Clear localStorage fallback</li>
              </ul>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default App
